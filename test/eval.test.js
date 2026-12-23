import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { questionRoute } from '../src/ask.js';
import { cleanAnswer } from '../src/answer-clean.js';
import { docsUrl, parseKnowledge } from '../src/knowledge.js';
import { createRetriever, MIN_RELEVANCE, PRODUCT_MENTION } from '../src/retrieval.js';
import { gatewaySearchRoute } from '../src/search.js';

const knowledgeText = readFileSync(new URL('../knowledge.md', import.meta.url), 'utf8');
const chunks = parseKnowledge(knowledgeText);
const retrieve = createRetriever(knowledgeText);

const FOLLOW_UP_HISTORY = [
  { role: 'user', content: 'How do I install Carbon Panel?' },
  { role: 'assistant', content: 'Run docker compose up -d.' },
];

const CASES = [
  ['What is Carbon Desktop?', 'overview.md — Carbon Desktop'],
  ['How do I install Carbon Desktop?', 'Carbon Desktop'],
  ['What is Carbon Mod Registry?', 'overview.md — Carbon Mod Registry'],
  ['How do I publish a modpack to the registry?', 'registry'],
  ['What is carbonmine?', 'overview.md — carbonmine'],
  ['How does Carbon Panel work?', 'introduction'],
  ['What is DiscoPanel?', 'README.md'],
  ['How do I configure the MCP server?', 'mcp-server'],
  ['How do I set up Discord OIDC?', 'oidc/discord'],
  ['How do I set up Authentik?', 'oidc/authentik'],
  ['How do I install with prebuilt binaries?', 'prebuilt-binaries'],
  ['What ports does it use?', 'proxy-routing'],
  ['How do I update my server?', 'staged-updates'],
  ['How do I install Carbon Panel on Proxmox?', 'proxmox.mdx'],
  ['How do I back up my world to S3?', 'backups.mdx'],
  ['How do I back up?', 'backups.mdx'],
  ['backing up worlds', 'backups.mdx'],
  ['How does proxy routing work?', 'proxy-routing'],
  ['How do I add datapacks to my server?', 'datapacks'],
  ['Can I run this without Docker?', 'prebuilt-binaries'],
  ['What environment variables are available?', 'configuration'],
  ['What is the difference between staged updates and auto updates?', 'staged-updates'],
  ['How do I enable deep sleep?', 'sleep-and-wake'],
  ['Why does my server crash on startup?', 'troubleshooting'],
  ['How do I sign in with Google?', 'oidc/google'],
  ['What changed in the latest changelog?', 'changelog'],
  ['How do I set up modpack studio?', 'modpack-studio'],
  ['What is the license?', 'README.md'],
  ['What about Redis?', 'docker-compose', FOLLOW_UP_HISTORY],
  ['Where is the config file?', 'config', FOLLOW_UP_HISTORY],
];

test('knowledge.md is clean, bounded, and covers all carbonmine products', () => {
  assert.ok(chunks.length > 200);
  assert.equal(chunks.filter((chunk) => chunk.text.length > 2500).length, 0);
  assert.equal(chunks.filter((chunk) => chunk.text.startsWith('---')).length, 0);
  assert.equal(/^import\s+/m.test(knowledgeText), false);
  assert.equal(/community-scripts/i.test(knowledgeText), false);
  assert.equal(/\b(?:MINE|OSS|CLOU|CDESK|SCH|DEP|MOD|AUTH|SEC|INF|PERF|TEST)-\d+\b/.test(knowledgeText), false);
  assert.ok(chunks.some((chunk) => chunk.source.includes('Carbon Desktop')));
  assert.ok(chunks.some((chunk) => chunk.source.includes('Carbon Mod Registry')));
  assert.ok(chunks.some((chunk) => chunk.source.startsWith('carbonmine/overview.md — carbonmine')));
});

test('golden project questions route to project and retrieve relevant docs in top 4', () => {
  for (const [question, expected, history = []] of CASES) {
    assert.equal(questionRoute(question, history), 'project', `route for: ${question}`);
    const { results, topRelevance, query } = retrieve(question, history);
    const weak = topRelevance < MIN_RELEVANCE && !PRODUCT_MENTION.test(query);
    assert.equal(weak, false, `unexpected weak retrieval for: ${question}`);
    const top4 = results.slice(0, 4).map((result) => result.source);
    assert.ok(
      top4.some((source) => source.toLowerCase().includes(expected.toLowerCase())),
      `expected "${expected}" in top 4 for "${question}", got: ${top4.join(' | ')}`,
    );
  }
});

test('general trivia questions stay on the general route', () => {
  for (const question of [
    'What is the capital of France?',
    'explain the water cycle',
    'who won the world cup in 2022',
    'how do I bake bread',
    'what is quantum chromodynamics',
  ]) {
    assert.equal(questionRoute(question), 'general', question);
  }
});

test('project release/status mentions are not hijacked by Tavily search', () => {
  const opts = { mentioned: true, directMention: true, inGuild: true };
  for (const question of [
    'what is the latest version?',
    'what changed in the latest release?',
    'any known bugs right now?',
    'how do I fix the login error today?',
    'what are the latest features?',
    'is Discord login working currently?',
  ]) {
    assert.equal(gatewaySearchRoute(question, opts), null, question);
  }
  assert.ok(gatewaySearchRoute('What is the latest Node.js release?', opts));
  assert.ok(gatewaySearchRoute('what is the weather today in Sydney?', opts));
});

test('docsUrl maps published guide paths to carbonpanel.dev URLs', () => {
  assert.equal(
    docsUrl('docs/carbon-panel/src/content/docs/guides/backups.mdx — S3'),
    'https://carbonpanel.dev/docs/guides/backups/',
  );
  assert.equal(docsUrl('docs/carbon-panel/src/content/docs/index.mdx'), 'https://carbonpanel.dev/docs/');
  assert.equal(docsUrl('README.md — Quick start'), null);
});

test('cleanAnswer preserves cited docs URLs while dropping fabricated ones', () => {
  const allowed = 'Source: docs/carbon-panel/src/content/docs/guides/backups.mdx\nURL: https://carbonpanel.dev/docs/guides/backups/';
  const out = cleanAnswer(
    'See [Backups](https://carbonpanel.dev/docs/guides/backups/) or [Fake](https://example.invalid/bad). Uses `SHA-256`.',
    allowed,
  );
  assert.match(out, /https:\/\/carbonpanel\.dev\/docs\/guides\/backups\//);
  assert.doesNotMatch(out, /example\.invalid/);
  assert.match(out, /`SHA-256`/);
});
