import { createSearch, extractSnippet, parseKnowledge } from './knowledge.js';

const GUIDE = 'docs/carbon-panel/src/content/docs/';
const DESKTOP_QUESTION = /\b(?:desktop|launcher)\b/i;
const REGISTRY_QUESTION = /\bregistry\b/i;
const PANEL_QUESTION = /\b(?:panel|docker|compose|proxmox)\b/i;
export const PRODUCT_MENTION =
  /\b(?:carbonmine|carbon\s*mine|carbon[-\s]*(?:panel|desktop|mod[-\s]*registry)|registry|desktop|launcher|panel)\b/i;
export const MIN_RELEVANCE = 4;

// Topic -> the published guide that answers it. Boosts are moderate (2.5x) so a
// clearly better match elsewhere can still win.
const TOPIC_BOOSTS = [
  { when: /\b(?:proxmox|lxc)\b/i, prefixes: [`${GUIDE}getting-started/proxmox.mdx`] },
  {
    when: /\b(?:docker|compose|deploy(?:ment)?|install(?:ation)?|set\s*up|quick\s*start|getting\s*started)\b/i,
    panelOnly: true,
    generic: true,
    prefixes: [
      `${GUIDE}getting-started/docker-compose.mdx`,
      `${GUIDE}getting-started/prebuilt-binaries.mdx`,
      'README.md — Quick start',
    ],
  },
  {
    when: /\b(?:prebuilt|binar(?:y|ies)|without\s+docker|bare\s*metal|systemd|from\s+source|build)\b/i,
    prefixes: [`${GUIDE}getting-started/prebuilt-binaries.mdx`, `${GUIDE}getting-started/build-from-source.mdx`],
  },
  {
    when: /\b(?:back\s*ups?|backups?|restore|s3|snapshots?)\b/i,
    prefixes: [`${GUIDE}guides/backups.mdx`, 'docs/runbook-panel-db-restore.md'],
  },
  {
    when: /\b(?:oidc|openid|login|sso|sign[-\s]?in|auth|discord|google|keycloak|authelia|authentik|okta)\b/i,
    prefixes: [`${GUIDE}guides/oidc/`],
  },
  {
    when: /\b(?:stag(?:ed|e|ing)|updates?|upgrad(?:e|es|ing))\b/i,
    prefixes: [`${GUIDE}guides/staged-updates.mdx`, `${GUIDE}faq.mdx`],
  },
  { when: /\b(?:sleep|freeze|frozen|wake|idle|pause|hibernat\w*)\b/i, prefixes: [`${GUIDE}guides/sleep-and-wake.mdx`] },
  { when: /\b(?:mcp|ai\s+assistant)\b/i, prefixes: [`${GUIDE}guides/mcp-server.mdx`] },
  { when: /\b(?:modpacks?|mrpack|packwiz|curseforge|modrinth)\b/i, panelOnly: true, prefixes: [`${GUIDE}guides/modpack-studio.mdx`] },
  { when: /\bdatapacks?\b/i, prefixes: [`${GUIDE}guides/server-datapacks.mdx`] },
  { when: /\b(?:proxy|hostname|velocity|bedrock|udp|ports?)\b/i, prefixes: [`${GUIDE}guides/proxy-routing.mdx`] },
  {
    when: /\b(?:config(?:uration)?|environment|variables?|env)\b/i,
    prefixes: [`${GUIDE}configuration.mdx`, 'config.example.yaml'],
  },
  {
    when: /\b(?:errors?|crash(?:es|ed|ing)?|fail(?:s|ed|ing)?|broken|not\s+working|troubleshoot\w*|problems?)\b/i,
    prefixes: [`${GUIDE}troubleshooting.md`, `${GUIDE}faq.mdx`],
  },
  { when: /\bapi\b/i, prefixes: [`${GUIDE}api.mdx`] },
  {
    when: /\b(?:what\s+is|what's|how\s+does|overview|about|introduc\w+|explain)\b/i,
    panelOnly: true,
    generic: true,
    prefixes: [`${GUIDE}introduction.md`, 'carbonmine/overview.md'],
  },
];

const INTERNAL_SOURCE = /^(?:DESIGN\.md|docs\/(?:design-system|adr|research|plans|runbook|deep-sleep))/;

export function fileKey(source) {
  // Each curated overview entry describes a different product, so treat them independently.
  if (source.startsWith('carbonmine/overview.md')) return source;
  return source.split(' — ')[0];
}

// Returns { multiplier(source), preferred[] } for one question.
export function retrievalPlan(question) {
  const desktop = DESKTOP_QUESTION.test(question);
  const registry = REGISTRY_QUESTION.test(question);
  const umbrella = /\b(?:carbonmine|carbon\s*mine)\b/i.test(question);
  const panel = PANEL_QUESTION.test(question);
  const otherProduct = (desktop || registry) && !panel;
  const preferred = [];
  const matched = [];
  const specific = TOPIC_BOOSTS.some((topic) => !topic.generic && topic.when.test(question));
  for (const topic of TOPIC_BOOSTS) {
    if (!topic.when.test(question)) continue;
    if (topic.panelOnly && otherProduct) continue;
    if (topic.generic && specific) continue;
    matched.push(...topic.prefixes);
    preferred.push(...topic.prefixes.filter((prefix) => !prefix.endsWith('getting-started/')));
  }

  const multiplier = (source) => {
    let factor = 1;
    if (source.startsWith(GUIDE) || source.startsWith('carbonmine/overview.md')) factor *= 1.2;
    else if (INTERNAL_SOURCE.test(source)) factor *= 0.8;
    if (matched.some((prefix) => source.startsWith(prefix))) factor *= 2.5;
    const desktopSource = /^carbon-desktop\/|carbon-desktop|desktop-launcher|overview\.md — Carbon Desktop/.test(source);
    const registrySource = /registry|overview\.md — Carbon Mod Registry/i.test(source);
    if (desktop && desktopSource) factor *= 4;
    if (registry && registrySource) factor *= 4;
    if (umbrella && /overview\.md — carbonmine/.test(source)) factor *= 4;
    // Panel guides are noise when the question is about another product.
    if (otherProduct && source.startsWith(GUIDE)) factor *= 0.6;
    return factor;
  };
  return { multiplier, preferred };
}

function lastUserQuestion(history) {
  for (let index = history.length - 1; index >= 0; index -= 1) {
    const message = history[index];
    if (message?.role === 'user' && typeof message.content === 'string' && message.content.trim()) {
      return message.content.trim().slice(0, 500);
    }
  }
  return '';
}

// A short follow-up ("what about redis?") is retrieved together with the
// question it follows so it still finds the right guide.
export function retrievalText(question, history = []) {
  const previous = lastUserQuestion(history);
  if (previous && question.length < 60 && !PRODUCT_MENTION.test(question)) return `${previous} ${question}`;
  return question;
}

export function buildContext(ranked, question, preferred = [], maxChunks = 8, maxChars = 12000) {
  if (!ranked.length) return [];

  const chosen = [];
  const used = new Set();

  // Preferred documents first: several sections from the top one, one from each other.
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

  // Then one strong section from each other document, then fill.
  for (const result of ranked) {
    if (chosen.length >= maxChunks) break;
    if (used.has(result.source) || fileKey(result.source) === topFile) continue;
    chosen.push(result);
    used.add(result.source);
  }
  for (const result of ranked) {
    if (chosen.length >= maxChunks) break;
    if (used.has(result.source)) continue;
    chosen.push(result);
    used.add(result.source);
  }

  const output = [];
  let chars = 0;
  for (const result of chosen) {
    if (output.some((existing) => existing.text === result.text)) continue;
    const snippet = extractSnippet(result.text, question, 2400);
    if (output.length > 0 && chars + snippet.length > maxChars) continue;
    output.push({ ...result, snippet });
    chars += snippet.length;
  }
  return output;
}

export function createRetriever(knowledgeText) {
  const search = createSearch(parseKnowledge(knowledgeText));
  return function retrieve(question, history = []) {
    const query = retrievalText(question, history);
    const plan = retrievalPlan(query);
    const raw = search(query, 120);
    const ranked = raw
      .map((result) => ({ ...result, score: result.score * plan.multiplier(result.source) }))
      .sort((left, right) => right.score - left.score);
    return {
      query,
      topRelevance: raw[0]?.score ?? 0,
      results: buildContext(ranked, query, plan.preferred),
    };
  };
}
