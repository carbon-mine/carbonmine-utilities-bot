import assert from 'node:assert/strict';
import test from 'node:test';

import { chunkDocument, cleanDoc, scrubTrackerKeys, splitLarge } from '../scripts/knowledge-lib.mjs';

test('scrubTrackerKeys removes internal tracker keys but preserves technical tokens', () => {
  const input = 'S3 uploads (MINE-138). Uses SHA-256, SHA-512, MPL-2.0, and `OSS-287`.';
  const out = scrubTrackerKeys(input);
  assert.doesNotMatch(out, /MINE-138|OSS-287/);
  assert.match(out, /SHA-256/);
  assert.match(out, /SHA-512/);
  assert.match(out, /MPL-2\.0/);
});

test('cleanDoc strips frontmatter, comments, imports, and JSX while keeping content and title', () => {
  const raw = [
    '---',
    'title: Backups',
    'description: World backups and S3 storage.',
    '---',
    '{/* SPDX-License-Identifier: MPL-2.0 */}',
    "import { Aside } from '@astrojs/starlight/components';",
    '',
    '<Aside type="note">',
    'Keep your world safe.',
    '</Aside>',
    '',
    '![screenshot](https://example.com/img.png)',
    '',
    '```bash',
    'docker compose up -d',
    '```',
  ].join('\n');
  const cleaned = cleanDoc(raw);
  assert.match(cleaned, /^# Backups/);
  assert.match(cleaned, /World backups and S3 storage\./);
  assert.match(cleaned, /Keep your world safe\./);
  assert.match(cleaned, /```bash\ndocker compose up -d\n```/);
  assert.doesNotMatch(cleaned, /SPDX|import |<Aside|screenshot|example\.com\/img/);
});

test('chunkDocument splits FAQ <details><summary> blocks into separate chunks', () => {
  const faq = [
    '---',
    'title: FAQ',
    '---',
    '<details>',
    '  <summary>How do I update Carbon Panel?</summary>',
    '',
    'Run docker compose pull && docker compose up -d in your installation folder.',
    '</details>',
    '',
    '<details>',
    '  <summary>How do I back up my worlds?</summary>',
    '',
    'Enable scheduled backups in the server settings and pick an S3 bucket or local path.',
    '</details>',
  ].join('\n');
  const chunks = chunkDocument('docs/carbon-panel/src/content/docs/faq.mdx', faq);
  assert.equal(chunks.length, 2);
  assert.match(chunks[0].label, /How do I update Carbon Panel\?/);
  assert.match(chunks[1].label, /How do I back up my worlds\?/);
});

test('splitLarge splits oversized sections under max size without dropping content', () => {
  const blocks = Array.from({ length: 20 }, (_, i) => `section_${i}: ${'x'.repeat(200)}`).join('\n\n');
  const parts = splitLarge(blocks, 1000);
  assert.ok(parts.length > 1);
  for (const part of parts) assert.ok(part.length <= 1000);
  assert.ok(parts[0].includes('section_0'));
  assert.ok(parts.at(-1).includes('section_19'));
});
