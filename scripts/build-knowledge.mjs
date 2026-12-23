import { existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { LINKS, PRODUCTS, ROADMAP } from '../src/data.js';
import { chunkDocument } from './knowledge-lib.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const botDir = join(here, '..');
const workspace = join(botDir, '..');
const panelRoot = process.env.CARBONPANEL_ROOT || join(workspace, 'carbonpanel');
const knowledgeFile = join(botDir, 'knowledge.md');
const moduleFile = join(botDir, 'src', 'knowledge-text.js');

if (!existsSync(panelRoot)) {
  console.error(`CARBONPANEL_ROOT not found: ${panelRoot}`);
  console.error('Set CARBONPANEL_ROOT to a carbonpanel checkout, or place carbonpanel next to this repo.');
  process.exit(1);
}

const extraRoots = [
  'README.md',
  'DESIGN.md',
  'docker-compose.yml',
  'config.example.yaml',
  'docs/design-system/README.md',
  'docs/adr/0008-carbon-panel-brand-identity.md',
  'docs/adr/0009-shared-design-system.md',
  'docs/research/carbon-desktop-requirements-and-development-plan.md',
  'docs/research/carbon-mine-registry-and-client-feasibility.md',
  'docs/research/carbon-mine-desktop-launcher-reuse.md',
  'docs/research/staged-update-application.md',
  'docs/research/minecraft-sleep-deep-sleep.md',
  'docs/plans/carbon-mine-modpack-registry.md',
  'docs/plans/carbon-mine-client-isolation.md',
  'docs/runbook-server-operations.md',
  'docs/runbook-sleep-baseline.md',
  'docs/runbook-panel-db-restore.md',
  'docs/deep-sleep-tier-b.md',
];

function walk(dir, acc) {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else if (/\.(md|mdx)$/i.test(name)) acc.push(full);
  }
  return acc;
}

// Curated overview chunks: the one place the umbrella project and the products
// that have little public documentation (Desktop, Registry) are described.
function overviewChunks() {
  const chunks = [];
  for (const [key, product] of Object.entries(PRODUCTS)) {
    const lines = [`${product.name}: ${product.description}`, ''];
    for (const field of product.fields) lines.push(`- ${field.name}: ${field.value}`);
    if (ROADMAP[key]) lines.push('', `Status: ${ROADMAP[key]}`);
    chunks.push({ label: `carbonmine/overview.md — ${product.name}`, text: lines.join('\n') });
  }
  chunks.push({
    label: 'carbonmine/overview.md — Links and support',
    text: [
      `Website: ${LINKS.website}`,
      `Documentation: ${LINKS.docs}`,
      `GitHub (Carbon Panel): ${LINKS.github}`,
      `Issues and bug reports: ${LINKS.issues}`,
      `Community Discord: ${LINKS.discord}`,
      'Support channels: #carbon-panel-support, #carbon-desktop-support, #carbon-mod-registry-support.',
      'Slash commands: /ask, /search, /panel, /desktop, /registry, /carbonmine, /docs, /links, /releases, /roadmap, /status.',
    ].join('\n'),
  });
  return chunks;
}

const docs = walk(join(panelRoot, 'docs/carbon-panel/src/content/docs'), []);
const sources = [
  ...extraRoots.map((path) => ({ file: join(panelRoot, path), rel: path })),
  ...docs.map((file) => ({ file, rel: relative(panelRoot, file).replaceAll('\\', '/') })),
];

// Include the public Desktop README when a checkout is available.
const desktopReadme =
  process.env.CARBON_DESKTOP_README || join(workspace, 'carbon-desktop-public', 'README.md');
if (existsSync(desktopReadme)) sources.push({ file: desktopReadme, rel: 'carbon-desktop/README.md' });
else console.warn(`::warning::Carbon Desktop README not found at ${desktopReadme}; Desktop answers rely on the overview chunk.`);

const chunks = [...overviewChunks()];
const missing = [];
for (const { file, rel } of sources) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    missing.push(rel);
    continue;
  }
  const markdown = /\.(md|mdx)$/i.test(rel);
  chunks.push(...chunkDocument(rel, text, { markdown }));
}
for (const rel of missing) console.warn(`::warning::Knowledge source missing: ${rel}`);

const body = chunks.map((chunk) => `\n\n---\n\n# Source: ${chunk.label}\n\n${chunk.text}\n`).join('');
const header = `# carbonmine knowledge base\n\nThis file is a generated, section-split snapshot of the carbonmine product documentation. It covers carbonmine, carbon-panel, carbon-desktop, and carbon-mod-registry. The Discord worker uses it for /ask retrieval.\n\nGenerated from the repository. Do not edit by hand; run \`npm run build:knowledge\`.\n`;
const content = header + body;

writeFileSync(knowledgeFile, content, 'utf8');
writeFileSync(moduleFile, `export const knowledgeText = ${JSON.stringify(content)};\n`, 'utf8');

console.log(
  `wrote ${knowledgeFile} (${(statSync(knowledgeFile).size / 1024).toFixed(1)} KiB) and ${moduleFile} (${chunks.length} chunks, ${missing.length} missing sources)`,
);
