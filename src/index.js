import nacl from 'tweetnacl';
import { authorized, matchesSecret, tokenNameForRoute } from './auth.js';
import { readinessReport } from './readiness.js';
import { DiscordGatewayDO, getGatewayStub } from './discord-gateway-do.js';
import { ReleaseAnnouncementsDO } from './release-announcements-do.js';
import { LINKS, PRODUCTS, ROADMAP } from './data.js';
import { configuredReleaseRepos, fetchPublishedReleases, safeGithubReleaseUrl } from './releases.js';
import { jiraContext, jiraStatusSummary, sanitizeInternal } from './jira.js';
import { createSearch, extractSnippet, parseKnowledge } from './knowledge.js';
import { knowledgeText } from './knowledge-text.js';
import { askLine } from './reply-context.js';
import { registerCommands } from './commands.js';
import {
  askEmbed,
  generalMessages,
  mentionFooter,
  projectHistoryMessages,
  questionRoute,
  requiresLiveData,
  sanitizeGeneralAnswer,
  wordleAnswer,
} from './ask.js';
import {
  DEFAULT_DAILY_NEURONS,
  DEFAULT_MODEL,
  MODEL_RATES,
  estimateNeurons,
  hoursUntilReset,
  neuronsFromTokens,
} from './usage.js';
import { UsageDO } from './usage-do.js';
import { gatewaySearchRoute, searchAnswer } from './search.js';

export { DiscordGatewayDO, UsageDO, ReleaseAnnouncementsDO };

const knowledge = parseKnowledge(knowledgeText);
const search = createSearch(knowledge);
const releaseCache = new Map();

function releaseAnnouncementsStub(env) {
  const namespace = env.RELEASE_ANNOUNCEMENTS;
  if (!namespace) throw new Error('RELEASE_ANNOUNCEMENTS binding is not configured');
  return namespace.get(namespace.idFromName('global'));
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i += 1) {
    bytes[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function verifyRequest(request, body, publicKey) {
  const signature = request.headers.get('X-Signature-Ed25519');
  const timestamp = request.headers.get('X-Signature-Timestamp');
  if (!signature || !timestamp || !publicKey) return false;
  const message = new TextEncoder().encode(timestamp + body);
  return nacl.sign.detached.verify(message, hexToBytes(signature), hexToBytes(publicKey));
}

function productEmbed(key) {
  const product = PRODUCTS[key];
  const embed = {
    title: product.name,
    description: product.description,
    color: product.color,
    fields: [...product.fields],
    footer: { text: product.footer },
  };
  if (product.url) embed.url = product.url;
  if (key === 'carbonmine') {
    embed.fields.push({
      name: 'Links',
      value: `[Website](${LINKS.website}) · [Docs](${LINKS.docs}) · [GitHub](${LINKS.github}) · [Discord](${LINKS.discord})`,
    });
  }
  return embed;
}

function docsEmbed() {
  return {
    title: 'carbonmine documentation',
    description: 'Product and project documentation, source, and community links.',
    color: 0x0f62fe,
    fields: [
      { name: 'Website', value: LINKS.website, inline: true },
      { name: 'Docs', value: LINKS.docs, inline: true },
      { name: 'GitHub', value: LINKS.github, inline: true },
      { name: 'Issues', value: LINKS.issues, inline: true },
      { name: 'Discord', value: LINKS.discord, inline: true },
      { name: 'Support', value: 'Use #carbon-panel-support, #carbon-desktop-support, or #carbon-mod-registry-support.', inline: false },
    ],
    footer: { text: 'carbonmine · build, host, and play' },
  };
}

function roadmapEmbed() {
  return {
    title: 'carbonmine roadmap',
    description: 'Current direction across the carbonmine projects.',
    color: 0x0f62fe,
    fields: Object.entries(ROADMAP).map(([key, value]) => ({
      name: PRODUCTS[key].name,
      value,
      inline: false,
    })),
    footer: { text: 'carbonmine · roadmap' },
  };
}

async function latestRelease(project) {
  const cached = releaseCache.get(project.repo);
  if (cached && Date.now() - cached.at < 5 * 60_000) return cached.release;

  const releases = await fetchPublishedReleases(project);
  const release = releases[0] ?? null;
  releaseCache.set(project.repo, { at: Date.now(), release });
  return release;
}

async function releasesEmbed(env) {
  const embed = {
    title: 'Latest releases',
    description: 'Newest published release for each carbonmine project with a public repository.',
    color: 0x0f62fe,
    fields: [],
    footer: { text: 'carbonmine · releases' },
  };

  for (const project of configuredReleaseRepos(env)) {
    try {
      const release = await latestRelease(project);
      if (!release) {
        embed.fields.push({ name: project.name, value: 'No releases published yet.', inline: false });
        continue;
      }
      const published = `<t:${Math.floor(new Date(release.published_at).getTime() / 1000)}:R>`;
      const summary = release.body ? sanitizeInternal(release.body).slice(0, 500) : 'No release notes.';
      const url = safeGithubReleaseUrl(release.html_url, project.repo);
      const link = url ? `[View release](${url})` : 'Release link unavailable';
      embed.fields.push({
        name: `${project.name} — ${sanitizeInternal(release.tag_name)}`.slice(0, 256),
        value: `${release.name ? `**${sanitizeInternal(release.name)}**\n` : ''}${summary}\n${link} · ${published}`,
        inline: false,
      });
    } catch (error) {
      embed.fields.push({ name: project.name, value: `Could not load releases: ${sanitizeInternal(error.message)}`, inline: false });
    }
  }

  return embed;
}

function fileKey(source) {
  return source.split(' — ')[0];
}

function buildContext(ranked, question, preferred = [], maxChunks = 8, maxChars = 16000) {
  if (!ranked.length) return [];

  const chosen = [];
  const used = new Set();

  // Preferred documents first: two sections from the top preferred file, one from each other.
  for (let index = 0; index < preferred.length; index += 1) {
    if (chosen.length >= maxChunks) break;
    const prefix = preferred[index];
    const matches = ranked.filter((result) => result.source.startsWith(prefix) && !used.has(result.source));
    const limit = index === 0 ? 4 : 1;
    for (const match of matches.slice(0, limit)) {
      if (chosen.length >= maxChunks) break;
      chosen.push(match);
      used.add(match.source);
    }
  }

  // Then the remaining sections of the best-matching document.
  const topFile = fileKey(ranked[0].source);
  const topSections = ranked
    .filter((result) => fileKey(result.source) === topFile && !used.has(result.source))
    .sort((left, right) => left.order - right.order);
  for (const result of topSections) {
    if (chosen.length >= maxChunks) break;
    chosen.push(result);
    used.add(result.source);
  }

  // Then one strong section from each other document.
  for (const result of ranked) {
    if (chosen.length >= maxChunks) break;
    if (used.has(result.source) || fileKey(result.source) === topFile) continue;
    chosen.push(result);
    used.add(result.source);
  }

  // Fill remaining slots if the query is broad.
  for (const result of ranked) {
    if (chosen.length >= maxChunks) break;
    if (used.has(result.source)) continue;
    chosen.push(result);
    used.add(result.source);
  }

  const output = [];
  let chars = 0;
  for (const result of chosen) {
    const snippet = extractSnippet(result.text, question, 3000);
    if (output.length > 0 && chars + snippet.length > maxChars) continue;
    output.push({ ...result, snippet });
    chars += snippet.length;
  }
  return output;
}

async function askLLM(env, question, context, history = []) {
  const historyMessages = projectHistoryMessages(history);

  const systemPrompt =
    'You are Carbon, the carbonmine assistant in a Discord channel. Answer the user message directly. The reference material below is supplied by the system, not by the user; never thank the user for it or describe it as something they shared. Use the conversation history for continuity, but ground factual claims in the reference material. Use the Product overviews block for identity questions ("what is X?"); do not invent a product description from setup guides. The CURRENT INTERNAL STATUS block is authoritative for questions about current status, roadmap, bugs, planned work, or what the team is working on; if it contains related work, use it and do not claim the information is missing. If the reference material does not cover the question, say what is missing and point to the documentation or a support channel. Never mention the source of the internal status block, the tracker, issue keys, or item numbers. Use Discord markdown, cite public source paths inline, and keep it concise. Never invent, shorten, or truncate a URL. Copy a link only when the reference material contains the complete URL; otherwise refer to the source path or the docs URL. Copy commands, URLs, host:port values, and arguments exactly; never leave an empty inline-code span or a bare "Open" step without its target.';

  const messages = [
    {
      role: 'system',
      content: `${systemPrompt}\n\nReference material (provided by the system, not the user):\n${context}`,
    },
    ...historyMessages,
    {
      role: 'user',
      content: question,
    },
  ];

  // Workers AI, charged against a daily neuron budget reserved before the call.
  return runWorkersAI(env, messages);
}

class DailyCapReached extends Error {
  constructor(status) {
    super('daily inference cap reached');
    this.name = 'DailyCapReached';
    this.status = status;
  }
}

function aiModel(env) {
  return env.AI_MODEL || DEFAULT_MODEL;
}

function aiRates(env) {
  const rates = MODEL_RATES[aiModel(env)] ?? MODEL_RATES[DEFAULT_MODEL];
  return {
    inputPerMToken: Number(env.AI_INPUT_NEURONS_PER_MTOKEN) || rates.inputPerMToken,
    outputPerMToken: Number(env.AI_OUTPUT_NEURONS_PER_MTOKEN) || rates.outputPerMToken,
  };
}

function usageStub(env) {
  return env.AI_USAGE.get(env.AI_USAGE.idFromName('global'));
}

function dailyCap(env) {
  const value = Number(env.AI_DAILY_NEURONS);
  return Number.isFinite(value) && value > 0 ? value : DEFAULT_DAILY_NEURONS;
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Workers AI timed out after ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function runWorkersAI(env, messages, options = {}) {
  const model = aiModel(env);
  const maxOutputTokens = options.maxOutputTokens ?? (Number(env.AI_MAX_OUTPUT_TOKENS) || 700);
  const rates = aiRates(env);
  const inputChars = messages.reduce((total, message) => total + message.content.length, 0);
  const cost = estimateNeurons({
    inputChars,
    maxOutputTokens,
    rates,
    charsPerToken: Number(env.AI_CHARS_PER_TOKEN) || 3,
  });

  const usage = usageStub(env);
  const reservation = await usage.reserve(cost, dailyCap(env));
  if (!reservation.allowed) throw new DailyCapReached(reservation);

  let result;
  try {
    result = await withTimeout(
      env.AI.run(model, { messages, max_tokens: maxOutputTokens, temperature: 0.2 }),
      Number(env.AI_TIMEOUT_MS) || 20000,
    );
  } catch (error) {
    // Keep the reservation. A failed call may still have consumed compute, and
    // over-counting is the only safe direction for a hard free-tier cap.
    throw error;
  }

  const answer = result?.response ?? result?.choices?.[0]?.message?.content;
  if (!answer || !String(answer).trim()) {
    console.error(`Workers AI empty result: ${JSON.stringify(result ?? null).slice(0, 500)}`);
    throw new Error('Workers AI returned an empty answer');
  }

  // Best effort: reconcile the pessimistic reservation with the real token counts.
  if (result?.usage) {
    const actual = neuronsFromTokens({
      inputTokens: result.usage.prompt_tokens ?? 0,
      outputTokens: result.usage.completion_tokens ?? 0,
      rates,
    });
    await usage.settle(reservation.day, reservation.reserved, actual).catch(() => {});
  }

  return String(answer).trim();
}

async function editOriginal(interaction, payload) {
  await fetch(
    `https://discord.com/api/v10/webhooks/${interaction.application_id}/${interaction.token}/messages/@original`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
  );
}

async function handleReleases(env, interaction) {
  try {
    const embed = await releasesEmbed(env);
    await editOriginal(interaction, { embeds: [embed], allowed_mentions: { parse: [] } });
  } catch (error) {
    await editOriginal(interaction, {
      content: `Could not load releases: ${sanitizeInternal(error.message)}`,
      allowed_mentions: { parse: [] },
    });
  }
}

async function handleSearch(env, interaction) {
  const query = interaction.data?.options?.find((option) => option.name === 'query')?.value;
  const userId = interaction.member?.user?.id ?? interaction.user?.id;
  try {
    const result = await searchAnswer(env, query, userId);
    await editOriginal(interaction, {
      content: result.answer,
      allowed_mentions: { parse: [] },
      flags: 4,
    });
  } catch {
    await editOriginal(interaction, {
      content: 'Public web search is unavailable right now. Please try again later.',
      allowed_mentions: { parse: [] },
      flags: 4,
    });
  }
}

async function handleAsk(env, interaction) {
  const question = interaction.data?.options?.find((option) => option.name === 'question')?.value;
  if (!question) {
    await editOriginal(interaction, { content: 'Ask a question with `/ask question: ...`.' });
    return;
  }

  const userId = interaction.member?.user?.id ?? interaction.user?.id;
  const user = interaction.member?.user ?? interaction.user ?? {};
  const asker = user.global_name || user.username || '';
  if (userId) {
    const cooldownKey = `cooldown:${userId}`;
    const last = Number(await env.HISTORY.get(cooldownKey));
    if (last && Date.now() - last < 10_000) {
      await editOriginal(interaction, { content: 'Give me a moment — try again in a few seconds.' });
      return;
    }
    await env.HISTORY.put(cooldownKey, String(Date.now()), { expirationTtl: 60 });
  }

  try {
    const result = await answerQuestion(env, question);
    await editOriginal(interaction, {
      content: askLine(asker, question),
      allowed_mentions: { parse: [] },
      embeds: [askEmbed(result, LINKS)],
    });
  } catch (error) {
    const route = questionRoute(question);
    const detail = route === 'project' ? ` (${error.message})` : '';
    const fallback =
      route === 'wordle'
        ? "I could not verify today's Wordle from the New York Times. I won't guess it; please try again shortly."
        : route === 'general'
          ? 'I could not generate a general answer right now. Please try again later.'
          : `Could not answer right now${detail}. Try again later or use the docs: ${LINKS.docs}`;
    await editOriginal(interaction, {
      content: `${askLine(asker, question)}\n\n${fallback}`,
      allowed_mentions: { parse: [] },
    });
  }
}

function productOverview() {
  return Object.values(PRODUCTS)
    .map((product) => `${product.name}: ${product.description}`)
    .join('\n');
}

function normalizeMarkdown(text) {
  const lines = text.split('\n');
  const output = [];
  let inFence = false;

  for (const line of lines) {
    const fence = line.match(/^\s*`{2,}\s*([a-zA-Z0-9_-]*)\s*$/);
    if (fence) {
      output.push(`\`\`\`${fence[1] ?? ''}`);
      inFence = !inFence;
      continue;
    }
    output.push(inFence ? line : line.replace(/`/g, ''));
  }

  let value = output.join('\n');
  if (inFence) value += '\n```';
  return value.replace(/\n{3,}/g, '\n\n').trim();
}

function sanitizeLinks(text) {
  let value = text
    .replace(/\bgit clone\s*\n/g, `git clone ${LINKS.github}.git\n`)
    .replace(/\bgit clone\s*$/gm, `git clone ${LINKS.github}.git`)
    .replace(
      /bash -c "\$\(curl -fsSL\s*(?:\n|$)/g,
      () =>
        'bash -c "$(curl -fsSL https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/carbon-panel.sh)"\n',
    )
    .replace(
      /\bOpen\s+`?\s*(?:and|to)?\s*create your admin account/gi,
      'Open the panel at http://your-host:8080 and create your admin account',
    )
    .replace(
      /\bOpen\s*\n\s*[-•]?\s*Create admin account\.?/gi,
      'Open http://your-host:8080 and create your admin account.',
    )
    .replace(
      /\bOpen\s+(?:\*+|`)?\s*(?:and|to)?\s*create (?:your|the) admin account\.?/gi,
      'Open http://your-host:8080 and create the admin account.',
    )
    .replace(/\[([^\]]+)\]\(\s*\)/g, '$1')
    .replace(/\[([^\]]+)\]\((?!https?:\/\/|mailto:|#)[^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*$/gm, '$1')
    .replace(/\]\(\s*/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .trim();

  return normalizeMarkdown(value);
}

function greetingAnswer(question) {
  const text = question.trim().toLowerCase().replace(/[!.?]+$/, '');
  if (/^(hi|hello|hey|yo|sup|hiya|howdy|good (morning|afternoon|evening))$/.test(text)) {
    return 'Hello! Ask me about Carbon Panel, Carbon Desktop, or Carbon Mod Registry — or use `/help` for the command list.';
  }
  if (/^(thanks|thank you|ty|cheers)$/.test(text)) {
    return "You're welcome! Ask me anything about carbonmine.";
  }
  return null;
}

function preferredSources(question) {
  const q = question.toLowerCase();
  const sources = [];

  if (/\bproxmox\b/.test(q)) {
    sources.push('docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx');
  }
  if (/\b(docker|compose|deploy|deployment|install|installation|setup|quick start|getting started)\b/.test(q)) {
    sources.push('docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx');
    sources.push('docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx');
    sources.push('README.md');
  }
  if (/\b(backup|backups|restore|s3)\b/.test(q)) {
    sources.push('docs/carbon-panel/src/content/docs/guides/backups.mdx');
    sources.push('docs/runbook-panel-db-restore.md');
  }
  if (/\b(oidc|login|sign-in|auth|discord|google|keycloak|authelia)\b/.test(q)) {
    sources.push('docs/carbon-panel/src/content/docs/guides/oidc/');
  }
  if (/\b(staged|stage|update|updates)\b/.test(q)) {
    sources.push('README.md');
    sources.push('docs/research/staged-update-application.md');
  }
  if (/\b(sleep|freeze|wake|idle|pause)\b/.test(q)) {
    sources.push('docs/research/minecraft-sleep-deep-sleep.md');
    sources.push('docs/runbook-sleep-baseline.md');
  }

  return sources;
}

async function answerQuestion(env, question, history = []) {
  const greeting = greetingAnswer(question);
  if (greeting) return { kind: 'general', answer: greeting, sources: [], jira: false };

  const route = questionRoute(question, history);
  if (route === 'wordle') return wordleAnswer();
  if (route === 'general') return answerGeneral(env, question, history);

  const preferred = preferredSources(question);
  const ranked = search(question, 30)
    .map((result) => ({
      ...result,
      score: preferred.some((prefix) => result.source.startsWith(prefix)) ? result.score * 8 : result.score,
    }))
    .sort((left, right) => right.score - left.score);
  const results = buildContext(ranked, question, preferred);
  const jira = await jiraContext(env, question);
  const contextParts = [`Product overviews:\n${productOverview()}`];
  if (jira) contextParts.push(jira);
  if (results.length) {
    contextParts.push(
      results
        .map((result) => `Source: ${result.source}\n${result.snippet}`)
        .join('\n\n---\n\n'),
    );
  }
  const context = contextParts.join('\n\n---\n\n');
  if (!context) {
    return {
      kind: 'project',
      answer: `I could not find that in the carbonmine documentation yet. Try a support channel or the docs: ${LINKS.docs}`,
      sources: [],
      jira: false,
    };
  }

  let answer;
  try {
    answer = sanitizeLinks(sanitizeInternal(await askLLM(env, question, context, history)));
  } catch (error) {
    if (error instanceof DailyCapReached) {
      answer = dailyCapAnswer(error.status);
    } else {
      console.error(`askLLM failed, falling back to docs excerpts: ${String(error)}`);
      answer = docsFallbackAnswer(results);
    }
  }
  return { kind: 'project', answer, sources: results.map((result) => result.source), jira: Boolean(jira) };
}

async function answerGeneral(env, question, history) {
  if (requiresLiveData(question)) {
    return {
      kind: 'general',
      answer: [
        'I can help with general knowledge, but I cannot verify current or live information on this route.',
        'For today\'s Wordle, ask `what is today\'s Wordle solution?` and I will use the official NYT lookup.',
      ].join('\n\n'),
      sources: [],
      jira: false,
    };
  }

  try {
    // This is the same reservation-guarded Workers AI path as project answers,
    // with a smaller prompt and output allowance and no docs or internal status.
    const raw = await runWorkersAI(env, generalMessages(question, history), { maxOutputTokens: 450 });
    const answer = sanitizeGeneralAnswer(raw);
    return {
      kind: 'general',
      answer: answer || 'I could not produce a useful answer. Please try rephrasing the question.',
      sources: [],
      jira: false,
    };
  } catch (error) {
    if (error instanceof DailyCapReached) {
      const used = Number(error.status?.used) || 0;
      const cap = Number(error.status?.cap) || DEFAULT_DAILY_NEURONS;
      const hours = hoursUntilReset();
      return {
        kind: 'general',
        answer: [
          `Today's free Workers AI allowance is used up (${used} of ${cap} neurons), so general answers are paused.`,
          `The cap resets at 00:00 UTC, in about ${hours} hour${hours === 1 ? '' : 's'}.`,
        ].join('\n\n'),
        sources: [],
        jira: false,
      };
    }
    console.error(`General Workers AI answer failed: ${String(error)}`);
    return {
      kind: 'general',
      answer: 'I could not generate a general answer right now. Please try again later.',
      sources: [],
      jira: false,
    };
  }
}

function dailyCapAnswer(status) {
  const used = Number(status?.used) || 0;
  const cap = Number(status?.cap) || DEFAULT_DAILY_NEURONS;
  const hours = hoursUntilReset();
  return [
    `Today's free Workers AI allowance is used up (${used} of ${cap} neurons), so answers are paused.`,
    `The cap resets at 00:00 UTC, in about ${hours} hour${hours === 1 ? '' : 's'}.`,
    `Until then the documentation is at ${LINKS.docs}`,
  ].join('\n\n');
}

// Every model provider is free tier, so an outage should not turn into "I
// cannot answer". Quote the best-matching documentation instead.
function docsFallbackAnswer(results) {
  const excerpts = results.slice(0, 2).map((result) => {
    const body = result.snippet.trim();
    const clipped = body.length > 600 ? `${body.slice(0, 600).trimEnd()}…` : body;
    return `**${result.source}**\n${clipped}`;
  });
  if (!excerpts.length) {
    return `I could not reach the answer model right now. The documentation is at ${LINKS.docs}`;
  }
  return [
    'The answer model is busy right now, so here is the documentation that covers this:',
    ...excerpts,
    `More detail: ${LINKS.docs}`,
  ].join('\n\n');
}

async function handleStatus(env, interaction) {
  try {
    const issues = await jiraStatusSummary(env);
    if (!issues || !issues.length) {
      await editOriginal(interaction, { content: 'Status is not available right now.' });
      return;
    }

    const inProgress = issues.filter((issue) => /progress|review|doing/i.test(issue.status));
    const nextUp = issues.filter((issue) => /to do|backlog|open|new/i.test(issue.status));
    const remaining = issues.filter((issue) => !inProgress.includes(issue) && !nextUp.includes(issue));
    const format = (items) => items.slice(0, 5).map((issue) => `• ${issue.summary}`).join('\n');

    const fields = [];
    if (inProgress.length) fields.push({ name: 'In progress', value: format(inProgress), inline: false });
    if (nextUp.length) fields.push({ name: 'Next up', value: format(nextUp), inline: false });
    if (!fields.length) {
      fields.push({ name: 'Current focus', value: format(remaining.length ? remaining : issues), inline: false });
    }

    await editOriginal(interaction, {
      embeds: [
        {
          title: 'carbonmine status',
          description: 'Current focus across the projects.',
          color: 0x0f62fe,
          fields,
          footer: { text: 'carbonmine · status' },
        },
      ],
    });
  } catch (error) {
    await editOriginal(interaction, { content: 'Status is not available right now.' });
  }
}

function helpEmbed() {
  return {
    title: 'carbonmine assistant',
    description: 'Mention me or reply to one of my messages. Normal answers remember the recent channel conversation; searches do not.',
    color: 0x0f62fe,
    fields: [
      { name: 'Ask', value: '`@Carbon how do staged updates work?`' },
      {
        name: 'Public web search',
        value: '`/search query: ...` or `@Carbon search: ...`. Direct tagged public/live queries may go to Tavily; only the current query is sent, never conversation history.',
      },
      { name: 'Commands', value: '`/ask`, `/search`, `/panel`, `/desktop`, `/registry`, `/status`, `/docs`' },
    ],
    footer: { text: 'carbonmine · build, host, and play' },
  };
}

function splitMessage(text, limit = 1900) {
  const chunks = [];
  let rest = String(text ?? '');
  while (rest.length > limit) {
    let cut = rest.lastIndexOf('\n', limit);
    if (cut < limit * 0.6) cut = rest.lastIndexOf(' ', limit);
    if (cut < limit * 0.6) cut = limit;
    chunks.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) chunks.push(rest);
  return chunks.slice(0, 3);
}

async function getHistory(env, channelId) {
  const raw = await env.HISTORY.get(`history:${channelId}`);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveHistory(env, channelId, history) {
  await env.HISTORY.put(`history:${channelId}`, JSON.stringify(history.slice(-20)), {
    expirationTtl: 60 * 60 * 24 * 7,
  });
}

async function previousQuestion(env, data) {
  try {
    const response = await fetch(
      `https://discord.com/api/v10/channels/${data.channel_id}/messages?limit=5&before=${data.id}`,
      { headers: { Authorization: `Bot ${env.DISCORD_BOT_TOKEN}` } },
    );
    if (!response.ok) return null;

    const messages = await response.json();
    const sameAuthor = messages.find(
      (message) =>
        !message.author?.bot &&
        message.author?.id === data.author?.id &&
        message.content?.trim(),
    );
    const anyAuthor = messages.find(
      (message) => !message.author?.bot && message.content?.trim(),
    );
    return sameAuthor?.content?.trim() ?? anyAuthor?.content?.trim() ?? null;
  } catch {
    return null;
  }
}

async function sendTyping(env, channelId) {
  await fetch(`https://discord.com/api/v10/channels/${channelId}/typing`, {
    method: 'POST',
    headers: { Authorization: `Bot ${env.DISCORD_BOT_TOKEN}` },
  });
}

async function sendDiscordMessage(env, channelId, payload, replyToId, suppressEmbeds = false) {
  await fetch(`https://discord.com/api/v10/channels/${channelId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      allowed_mentions: { parse: [] },
      ...(suppressEmbeds ? { flags: 4 } : {}),
      ...(replyToId ? { message_reference: { message_id: replyToId, fail_if_not_exists: false } } : {}),
    }),
  });
}

async function handleGatewayMessage(env, data, ctx) {
  let typing = true;
  try {
    if (!data || data.author?.bot) return;
    if (!data.guild_id || data.guild_id !== env.GUILD_ID) return;

    const botId = env.DISCORD_APPLICATION_ID;
    const mentioned =
      data.mentions?.some((user) => user.id === botId) ||
      data.content?.includes(`<@${botId}>`) ||
      data.content?.includes(`<@!${botId}>`);
    const replyToBot = data.referenced_message?.author?.id === botId;
    const directMention = mentioned && !data.referenced_message && !data.message_reference;
    console.log('gateway filter', { mentioned, replyToBot });
    if (!mentioned && !replyToBot) return;

    let question = String(data.content ?? '')
      .replace(new RegExp(`<@!?${botId}>`, 'g'), '')
      .trim();

    // Search only the current, directly tagged message. This returns before
    // reply/history lookup, AI cooldowns, Jira, inference, and history writes.
    const searchRoute = gatewaySearchRoute(question, {
      mentioned,
      directMention,
      inGuild: true,
    });
    if (searchRoute) {
      const result = await searchAnswer(env, searchRoute.query, data.author?.id);
      await sendDiscordMessage(env, data.channel_id, { content: result.answer }, data.id, true);
      return;
    }

    if (!question && data.referenced_message && data.referenced_message.author?.id !== botId) {
      question = String(data.referenced_message.content ?? '').trim();
    }
    if (!question) {
      const previous = await previousQuestion(env, data);
      if (previous) question = previous;
    }
    if (!question) question = 'help';

    if (/^help$/i.test(question)) {
      await sendDiscordMessage(env, data.channel_id, { embeds: [helpEmbed()] }, data.id);
      return;
    }

    if (data.author?.id) {
      const cooldownKey = `cooldown:${data.author.id}`;
      const last = Number(await env.HISTORY.get(cooldownKey));
      if (last && Date.now() - last < 10_000) {
        await sendDiscordMessage(
          env,
          data.channel_id,
          { content: 'Give me a moment — try again in a few seconds.' },
          data.id,
        );
        return;
      }
      await env.HISTORY.put(cooldownKey, String(Date.now()), { expirationTtl: 60 });
    }

    ctx.waitUntil((async () => {
      while (typing) {
        await sendTyping(env, data.channel_id).catch(() => {});
        await new Promise((resolve) => setTimeout(resolve, 8000));
      }
    })());

    const history = await getHistory(env, data.channel_id);
    const result = await answerQuestion(env, question, history);
    typing = false;
    const chunks = splitMessage(result.answer);
    if (chunks.length) {
      const footer = `\n\n${mentionFooter(result, LINKS.docs)}`;
      const last = chunks[chunks.length - 1];
      if (last.length + footer.length <= 2000) chunks[chunks.length - 1] = last + footer;
      else chunks.push(footer.trim());
    }
    for (const chunk of chunks) {
      await sendDiscordMessage(env, data.channel_id, { content: chunk }, data.id, true);
    }

    history.push({ role: 'user', content: question });
    history.push({ role: 'assistant', content: result.answer });
    await saveHistory(env, data.channel_id, history);
  } catch (error) {
    typing = false;
    console.error(`Gateway message failed: ${String(error)}`);
    if (data?.channel_id) {
      await sendDiscordMessage(
        env,
        data.channel_id,
        { content: 'I could not answer right now. Try `/ask` or a support channel.' },
        data.id,
      ).catch(() => {});
    }
  }
}

export default {
  async scheduled(event, env, ctx) {
    const endpoint = 'https://discord.carbonpanel.dev';
    const headers = {
      Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`,
      'Content-Type': 'application/json',
    };

    try {
      const app = await fetch('https://discord.com/api/v10/applications/@me', { headers })
        .then((response) => response.json());
      if (app.interactions_endpoint_url !== endpoint) {
        await fetch('https://discord.com/api/v10/applications/@me', {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ interactions_endpoint_url: endpoint }),
        });
      }
    } catch (error) {
      console.error('interactions endpoint monitor failed:', String(error));
    }

    try {
      const poll = releaseAnnouncementsStub(env).poll();
      ctx.waitUntil(poll.then((result) => {
        console.log('release update poll finished', {
          baselined: result.baselinedRepos,
          announced: result.announced.length,
          errors: result.errors,
        });
      }).catch((error) => console.error('release update poll failed:', String(error))));
    } catch (error) {
      console.error('release update scheduling failed:', String(error));
    }
  },

  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // One fail-closed gate for every internal route. Missing tokens, wrong
    // tokens and the literal "Bearer undefined" all get the same 403.
    const routeToken = tokenNameForRoute(url.pathname);
    if (routeToken && !authorized(request, env[routeToken])) {
      return new Response('Forbidden', { status: 403 });
    }

    if (url.pathname === '/internal/releases/status') {
      if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });
      try {
        return json({ ok: true, ...(await releaseAnnouncementsStub(env).status()) });
      } catch (error) {
        return json({ ok: false, error: String(error) }, 500);
      }
    }

    if (url.pathname === '/internal/readiness') {
      if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });
      const report = readinessReport(env);
      return json(report, report.ok ? 200 : 503);
    }

    if (request.method === 'GET') {
      return Response.redirect('https://discord.gg/b2BmBHbMZK', 302);
    }
    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    if (url.pathname === '/webhook') {
      const token = request.headers.get('x-discord-gateway-token');
      const matches = matchesSecret(token, env.GATEWAY_SECRET);
      console.log('webhook', { hasToken: Boolean(token), matches });
      if (!matches) {
        return new Response('Unauthorized', { status: 401 });
      }
      const event = await request.json().catch(() => null);
      if (!event) return new Response('Bad request', { status: 400 });
      if (event.type === 'GATEWAY_MESSAGE_CREATE' && event.data) {
        console.log('gateway message', {
          guild: event.data.guild_id,
          channel: event.data.channel_id,
          author: event.data.author?.id,
          bot: event.data.author?.bot,
          mentions: event.data.mentions?.map((user) => user.id),
        });
        ctx.waitUntil(handleGatewayMessage(env, event.data, ctx));
      }
      return json({ ok: true });
    }

    if (url.pathname === '/connect' && request.method === 'POST') {
      try {
        const gateway = getGatewayStub({ namespace: env.DISCORD_GATEWAY });
        return json(
          await gateway.start({
            botToken: env.DISCORD_BOT_TOKEN,
            webhookUrl: `${url.origin}/webhook`,
            webhookSecret: env.GATEWAY_SECRET,
          }),
        );
      } catch (error) {
        return json({ error: String(error), stack: error?.stack ?? null }, 500);
      }
    }

    if (url.pathname === '/gateway/status' && request.method === 'POST') {
      const gateway = getGatewayStub({ namespace: env.DISCORD_GATEWAY });
      return json(await gateway.status());
    }

    if (url.pathname === '/internal/commands/register') {
      try {
        const result = await registerCommands({
          token: env.DISCORD_BOT_TOKEN,
          applicationId: env.DISCORD_APPLICATION_ID,
          guildId: env.GUILD_ID,
        });
        return json({ ok: true, ...result });
      } catch (error) {
        return json({ ok: false, error: error.message }, 502);
      }
    }

    if (url.pathname === '/internal/usage') {
      const usage = usageStub(env);
      const status = await usage.status(dailyCap(env));
      const search = await usage.searchStatus();
      return json({
        ok: true,
        model: aiModel(env),
        ...status,
        search: { configured: Boolean(env.TAVILY_API_KEY), ...search },
      });
    }

    if (url.pathname === '/internal/search') {
      const payload = await request.json().catch(() => ({}));
      try {
        const result = await searchAnswer(env, payload.query, 'internal-smoke');
        const status = result.ok
          ? 200
          : result.code === 'not-configured'
            ? 503
            : result.code === 'invalid-query'
              ? 400
              : result.code === 'rate-limited'
                ? 429
                : 502;
        return json(result, status);
      } catch {
        return json({ ok: false, code: 'provider-error', error: 'search failed' }, 502);
      }
    }

    if (url.pathname === '/internal/ask') {
      const payload = await request.json().catch(() => ({}));
      const question = String(payload.question ?? '').trim();
      if (!question) {
        return json({ ok: false, error: 'question is required' }, 400);
      }
      const history = Array.isArray(payload.history) ? payload.history : [];
      try {
        const result = await answerQuestion(env, question, history);
        return json({
          ok: true,
          kind: result.kind ?? 'project',
          answer: result.answer,
          sources: result.sources,
          ...(result.kind === 'wordle'
            ? {
                puzzleDate: result.puzzleDate,
                available: result.available,
                source: result.source,
                ...(result.diagnostic ? { diagnostic: result.diagnostic } : {}),
              }
            : {}),
        });
      } catch (error) {
        return json({ ok: false, error: String(error) }, 500);
      }
    }

    const body = await request.text();
    if (!verifyRequest(request, body, env.DISCORD_PUBLIC_KEY)) {
      return new Response('Bad request signature', { status: 401 });
    }

    let interaction;
    try {
      interaction = JSON.parse(body);
    } catch {
      return new Response('Bad request body', { status: 400 });
    }

    if (interaction.type === 1) {
      return json({ type: 1 });
    }

    if (interaction.type !== 2) {
      return json({ type: 4, data: { content: 'Unsupported interaction.' } });
    }

    switch (interaction.data?.name) {
      case 'carbonmine':
        return json({ type: 4, data: { embeds: [productEmbed('carbonmine')] } });
      case 'panel':
        return json({ type: 4, data: { embeds: [productEmbed('carbon-panel')] } });
      case 'desktop':
        return json({ type: 4, data: { embeds: [productEmbed('carbon-desktop')] } });
      case 'registry':
        return json({ type: 4, data: { embeds: [productEmbed('carbon-mod-registry')] } });
      case 'docs':
      case 'links':
        return json({ type: 4, data: { embeds: [docsEmbed()] } });
      case 'roadmap':
        return json({ type: 4, data: { embeds: [roadmapEmbed()] } });
      case 'status':
        ctx.waitUntil(handleStatus(env, interaction));
        return json({ type: 5 });
      case 'releases':
        ctx.waitUntil(handleReleases(env, interaction));
        return json({ type: 5 });
      case 'search':
        ctx.waitUntil(handleSearch(env, interaction));
        return json({ type: 5 });
      case 'ask':
        ctx.waitUntil(handleAsk(env, interaction));
        return json({ type: 5 });
      default:
        return json({ type: 4, data: { content: 'Unknown command.' } });
    }
  },
};
