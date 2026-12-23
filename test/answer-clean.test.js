import assert from 'node:assert/strict';
import test from 'node:test';

import { cleanAnswer, filterUnknownUrls, normalizeMarkdown, repairLinks, splitDiscordMessage } from '../src/answer-clean.js';
import { sanitizeInternal, stripUrls } from '../src/jira.js';

test('sanitizeInternal removes tracker names, tracker URLs, and tracker keys only', () => {
  const input = 'See Jira at https://carbonpanel.atlassian.net/browse/OSS-42 (also MINE-18 and CLOU-7).';
  const cleaned = sanitizeInternal(input);
  assert.doesNotMatch(cleaned, /Jira|Atlassian|OSS-42|MINE-18|CLOU-7|atlassian\.net/i);
  assert.match(cleaned, /the team/);
});

test('sanitizeInternal preserves ordinary URLs and technical tokens', () => {
  const input = 'License MPL-2.0, checksum SHA-256 / SHA-512, UTF-8, TLS-1.3, JDK-21, https://carbonpanel.dev/docs/';
  assert.equal(sanitizeInternal(input), input);
});

test('stripUrls removes URLs for Jira field cleaning and general answers', () => {
  assert.equal(stripUrls('Visit https://example.com/path now'), 'Visit  now');
});

test('normalizeMarkdown preserves inline backticks and repairs unbalanced fences', () => {
  assert.equal(
    normalizeMarkdown('Run `docker compose up -d` on port `8080`.'),
    'Run `docker compose up -d` on port `8080`.',
  );
  assert.equal(
    normalizeMarkdown('Example:\n```bash\necho hi'),
    'Example:\n\n```bash\necho hi\n```',
  );
  assert.equal(
    normalizeMarkdown('Keep ``double ticks`` inline.'),
    'Keep ``double ticks`` inline.',
  );
});

test('filterUnknownUrls keeps URLs from reference text and localhost placeholders only', () => {
  const allowed = 'Docs: https://carbonpanel.dev/docs/ Script: https://raw.githubusercontent.com/athNdev/carbonpanel/main/scripts/proxmox/install-carbon-panel.sh';
  const text = [
    'See [docs](https://carbonpanel.dev/docs/)',
    'and open http://localhost:8080',
    'and avoid [fake](https://evil.example/install.sh)',
    'or https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/carbon-panel.sh',
  ].join(' ');
  const out = filterUnknownUrls(text, allowed);
  assert.match(out, /\[docs\]\(https:\/\/carbonpanel\.dev\/docs\/\)/);
  assert.match(out, /http:\/\/localhost:8080/);
  assert.match(out, /\bfake\b/);
  assert.doesNotMatch(out, /evil\.example|community-scripts/);
});

test('repairLinks cleans empty or broken markdown links', () => {
  assert.equal(repairLinks('[empty]() and [rel](guides/foo.md) and [cut](https://x'), 'empty and rel and cut');
});

test('cleanAnswer keeps valid Proxmox installer and rejects tracker leaks', () => {
  const allowed = 'Install: `curl -fsSLO https://raw.githubusercontent.com/athNdev/carbonpanel/main/scripts/proxmox/install-carbon-panel.sh`';
  const raw = 'Run `curl -fsSLO https://raw.githubusercontent.com/athNdev/carbonpanel/main/scripts/proxmox/install-carbon-panel.sh` (verify SHA-256, tracked in OSS-99 on Jira).';
  const cleaned = cleanAnswer(raw, allowed);
  assert.match(cleaned, /`curl -fsSLO https:\/\/raw\.githubusercontent\.com\/athNdev\/carbonpanel\/main\/scripts\/proxmox\/install-carbon-panel\.sh`/);
  assert.match(cleaned, /SHA-256/);
  assert.doesNotMatch(cleaned, /OSS-99|Jira|community-scripts/i);
});

test('normalizeMarkdown fixes glued fences, double-backtick closes, and stray URL backticks', () => {
  const broken = [
    'Run the script:```bash curl -fsSLO https://example.com/install.sh',
    'sudo bash install.sh',
    '`` 3. **Access Carbon Panel:**',
    'Open http://<guest-ip>:8080`.',
    'Env: ```yamlCARBONPANEL_AUTH_OIDC_SCOPES=openid',
    'CARBONPANEL_AUTH_OIDC_ENABLED=true```',
  ].join('\n');
  const out = normalizeMarkdown(broken);
  assert.match(out, /```bash\ncurl -fsSLO https:\/\/example\.com\/install\.sh/);
  assert.match(out, /sudo bash install\.sh\n```/);
  assert.match(out, /3\. \*\*Access Carbon Panel:\*\*/);
  assert.match(out, /http:\/\/<guest-ip>:8080\./);
  assert.match(out, /```yaml\nCARBONPANEL_AUTH_OIDC_SCOPES=openid/);
  assert.match(out, /CARBONPANEL_AUTH_OIDC_ENABLED=true\n```/);
});

test('splitDiscordMessage closes and reopens code fences across chunks', () => {
  const body = `\`\`\`yaml\n${Array.from({ length: 120 }, (_, i) => `KEY_${i}=value_${i}`).join('\n')}\n\`\`\``;
  const parts = splitDiscordMessage(body, 600);
  assert.ok(parts.length >= 2);
  for (const part of parts) {
    assert.ok(part.length <= 600, `chunk length ${part.length} > 600`);
    const fences = (part.match(/^```/gm) ?? []).length;
    assert.equal(fences % 2, 0, `unbalanced fence in chunk:\n${part}`);
  }
  assert.match(parts[1], /^```yaml\n/);
});
