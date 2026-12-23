import { sanitizeInternal } from './jira.js';

const URL_RE = /https?:\/\/[^\s<>()[\]`"']+/g;
const TRAILING = /[.,;:!?*_]+$/;
const ALWAYS_OK = /^https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|your-host|your-server|example\.com)(?:[:/]|$)/i;
const KNOWN_LANGS = ['bash', 'sh', 'shell', 'zsh', 'yaml', 'yml', 'json', 'toml', 'ini', 'env', 'diff', 'sql', 'js', 'javascript', 'ts', 'typescript', 'go', 'rust', 'py', 'python', 'txt', 'text', 'md', 'markdown', 'console', 'powershell'];

// Split glued opening fences like "```yamlKEY=val" or "```bash curl ..." onto
// their own lines, and break mid-line opening/closing fences apart.
function splitInlineFences(raw) {
  let text = String(raw ?? '').replace(/\r\n?/g, '\n');

  // Opening fence followed immediately by a known language and code (no newline),
  // e.g. "```yamlCARBONPANEL_AUTH_OIDC_SCOPES=..." or "```bash curl -fsSLO ...".
  const langPattern = KNOWN_LANGS.join('|');
  text = text.replace(
    new RegExp('`{3,}(' + langPattern + ')(?=[A-Z0-9_\\-./$])', 'gi'),
    (_m, lang) => `\`\`\`${lang.toLowerCase()}\n`,
  );
  text = text.replace(
    new RegExp('`{3,}(' + langPattern + ')[ \\t]+(\\S)', 'gi'),
    (_m, lang, next) => `\`\`\`${lang.toLowerCase()}\n${next}`,
  );

  // Move any ``` fence that shares a line with preceding text onto a new line.
  text = text.replace(/([^\n`])[ \t]*(`{3,})/g, '$1\n$2');
  // Move non-language text after a bare closing/opening ``` onto a new line.
  text = text.replace(
    new RegExp('(^|\\n)(`{3,})(?!\\s*(?:' + langPattern + ')?\\s*(?:\\n|$))[ \\t]*(\\S)', 'gi'),
    '$1$2\n$3',
  );
  return text;
}

// Keep fenced code blocks cleanly delimited and inline backticks intact.
export function normalizeMarkdown(text) {
  const prepared = splitInlineFences(text);
  const output = [];
  let inFence = false;
  let fenceLang = '';

  for (const line of prepared.split('\n')) {
    // Handle a standalone or leading double-backtick closing typo while inside a fence,
    // e.g. "`` 3. **Access Carbon Panel:**" -> close fence, then emit the prose line.
    if (inFence) {
      const doubleClose = line.match(/^\s*``(?:\s+(.*))?$/);
      if (doubleClose) {
        output.push('```');
        inFence = false;
        fenceLang = '';
        if (doubleClose[1]?.trim()) {
          output.push('');
          output.push(doubleClose[1].trim());
        }
        continue;
      }
    }

    const fence = line.match(/^\s*`{3,}\s*([a-zA-Z0-9_+-]*)\s*$/);
    if (fence) {
      if (!inFence) {
        fenceLang = fence[1] ?? '';
        if (output.length && output[output.length - 1].trim() !== '') output.push('');
        output.push(`\`\`\`${fenceLang}`);
        inFence = true;
      } else {
        output.push('```');
        inFence = false;
        fenceLang = '';
      }
      continue;
    }

    // Outside a fence, strip a stray unmatched single backtick glued right after a URL
    // (e.g. "http://<guest-ip>:8080`.").
    if (!inFence) {
      const cleaned = line.replace(/(https?:\/\/\S+?)`(?=[.,;:!?)]?(?:\s|$))/g, (match, url) => {
        const ticks = (line.match(/`/g) ?? []).length;
        return ticks % 2 === 1 ? url : match;
      });
      // Ensure a blank line after a closing fence when prose starts immediately.
      if (output.length && output[output.length - 1] === '```' && cleaned.trim() !== '') {
        output.push('');
      }
      output.push(cleaned);
    } else {
      output.push(line);
    }
  }

  if (inFence) output.push('```');
  return output.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

// A URL survives only if the reference material (or the fixed project links)
// actually contains it. Everything else is a model invention.
export function filterUnknownUrls(text, allowedText) {
  const haystack = String(allowedText ?? '').toLowerCase();
  const allowed = (url) => {
    const clean = url.replace(TRAILING, '').replace(/\/$/, '').toLowerCase();
    if (/atlassian\.|\bjira\b/.test(clean)) return false;
    if (ALWAYS_OK.test(clean)) return true;
    return haystack.includes(clean);
  };
  return String(text)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (match, label, url) => (allowed(url) ? match : label))
    .replace(URL_RE, (url) => (allowed(url) ? url : ''))
    .replace(/[ \t]{2,}/g, ' ');
}

export function repairLinks(text) {
  return String(text)
    .replace(/\[([^\]]+)\]\(\s*\)/g, '$1')
    .replace(/\[([^\]]+)\]\((?!https?:\/\/|mailto:|#)[^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*$/gm, '$1')
    .replace(/[ \t]+\n/g, '\n');
}

export function cleanAnswer(text, allowedText = '') {
  return normalizeMarkdown(repairLinks(filterUnknownUrls(sanitizeInternal(text), allowedText)));
}

// Split a formatted markdown answer into chunks that stay within `limit`
// characters without leaving an open code fence across messages.
export function splitDiscordMessage(text, limit = 3900) {
  const value = String(text ?? '').trim();
  if (!value) return [];
  if (value.length <= limit) return [value];

  const lines = value.split('\n');
  const chunks = [];
  let current = [];
  let currentLen = 0;
  let inFence = false;
  let fenceLang = '';

  const flush = () => {
    if (!current.length) return;
    let body = current.join('\n').trimEnd();
    if (inFence) body += '\n```';
    if (body.trim()) chunks.push(body.trim());
    current = [];
    currentLen = 0;
    if (inFence) {
      const reopen = `\`\`\`${fenceLang}`;
      current.push(reopen);
      currentLen = reopen.length + 1;
    }
  };

  for (const line of lines) {
    const lineCost = line.length + 1;
    // Leave room for closing ``` when splitting inside a fence.
    const reserve = inFence ? 4 : 0;
    if (current.length > 0 && currentLen + lineCost + reserve > limit) {
      // If we can backtrack to a blank line outside a fence after 40% of the chunk, do it.
      if (!inFence) {
        let breakAt = -1;
        let seenChars = 0;
        for (let i = 0; i < current.length; i += 1) {
          seenChars += current[i].length + 1;
          if (current[i].trim() === '' && seenChars >= limit * 0.4) breakAt = i;
        }
        if (breakAt > 0) {
          const head = current.slice(0, breakAt).join('\n').trim();
          const tail = current.slice(breakAt + 1);
          if (head) chunks.push(head);
          current = tail;
          currentLen = tail.reduce((sum, l) => sum + l.length + 1, 0);
        } else {
          flush();
        }
      } else {
        flush();
      }
    }

    const fence = line.match(/^\s*`{3,}\s*([a-zA-Z0-9_+-]*)\s*$/);
    if (fence) {
      if (!inFence) {
        inFence = true;
        fenceLang = fence[1] ?? '';
      } else {
        inFence = false;
        fenceLang = '';
      }
    }

    current.push(line);
    currentLen += lineCost;
  }

  flush();
  return chunks.slice(0, 4);
}
