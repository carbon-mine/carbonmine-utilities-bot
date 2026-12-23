// Pure helpers used by build-knowledge.mjs. Kept separate so they can be unit tested.

export const MAX_CHUNK_CHARS = 2400;
export const MIN_CHUNK_CHARS = 40;

const KEY = '(?:MINE|OSS|CLOU|CDESK|SCH|DEP|MOD|AUTH|SEC|INF|PERF|TEST)-\\d+';

// Internal tracker keys must never reach the bot's context.
export function scrubTrackerKeys(text) {
  return String(text)
    .replace(new RegExp('`' + KEY + '`', 'g'), '')
    .replace(new RegExp('\\s*\\(\\s*' + KEY + '\\s*\\)', 'g'), '')
    .replace(new RegExp('\\(\\s*' + KEY + '\\s*[,;]\\s*', 'g'), '(')
    .replace(new RegExp('\\s*\\b' + KEY + '\\b', 'g'), '')
    .replace(/[ \t]+\n/g, '\n');
}

function attr(attrs, name) {
  const match = String(attrs).match(new RegExp(`${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`));
  return match ? (match[1] ?? match[2] ?? '') : '';
}

function transformOutsideFences(text, fn) {
  const lines = text.split('\n');
  const out = [];
  let prose = [];
  let inFence = false;
  const flush = () => {
    if (prose.length) out.push(fn(prose.join('\n')));
    prose = [];
  };
  for (const line of lines) {
    if (/^\s*(`{3,}|~{3,})/.test(line)) {
      if (!inFence) flush();
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) out.push(line);
    else prose.push(line);
  }
  flush();
  return out.join('\n');
}

const HTML_TAGS =
  'div|p|a|img|picture|source|br|hr|table|thead|tbody|tr|td|th|details|summary|span|b|i|strong|em|center|h[1-6]|sub|sup|kbd|ul|ol|li|figure|figcaption|video';

function stripMarkup(prose) {
  let text = prose;
  // FAQ-style <details>: turn the summary into a heading so it becomes its own chunk.
  let question = '';
  text = text
    .split('\n')
    .map((line) => {
      const match = line.match(/^(\s*)<summary>(.*?)<\/summary>\s*$/);
      if (!match) return line;
      const label = match[2].replace(/<[^>]+>/g, '').trim();
      if (match[1].length <= 2) {
        question = label;
        return `\n### ${label}\n`;
      }
      return `\n### ${question ? `${question} — ` : ''}${label}\n`;
    })
    .join('\n');

  text = text
    .replace(/<LinkCard\b([^>]*?)\/?>/g, (_m, attrs) => {
      const title = attr(attrs, 'title');
      const description = attr(attrs, 'description');
      return title ? `- ${title}${description ? `: ${description}` : ''}` : '';
    })
    .replace(/<Card\b([^>]*?)>/g, (_m, attrs) => {
      const title = attr(attrs, 'title');
      return title ? `\n**${title}**\n` : '\n';
    })
    .replace(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href, label) => {
      const clean = label.replace(/<[^>]+>/g, '').trim();
      return clean ? `[${clean}](${href})` : '';
    })
    .replace(/^:::(\w+)(?:\[([^\]]*)\])?\s*$/gm, (_m, kind, title) => `**${title || kind[0].toUpperCase() + kind.slice(1)}:**`)
    .replace(/^:::\s*$/gm, '')
    .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[\s*\]\([^)]*\)/g, '')
    .replace(new RegExp(`<\\/?(?:${HTML_TAGS})(?:\\s[^>]*)?\\/?>`, 'gi'), '')
    .replace(/<\/?[A-Z][A-Za-z]*(?:\s[^>]*)?\/?>/g, '')
    .replace(/\{[A-Za-z_][\w.]*\}/g, 'current')
    .replace(/[ \t]+\n/g, '\n');
  return text;
}

export function cleanDoc(raw) {
  let text = String(raw).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  let title = '';
  let description = '';
  const frontmatter = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (frontmatter) {
    text = text.slice(frontmatter[0].length);
    const pick = (name) =>
      (frontmatter[1].match(new RegExp(`^${name}:\\s*(.+)$`, 'm')) || [])[1]?.trim().replace(/^["']|["']$/g, '') ?? '';
    title = pick('title');
    description = pick('description');
  }
  text = text
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^(?:import|export)\s.+$/gm, '');
  text = transformOutsideFences(text, stripMarkup);
  text = text.replace(/\n{3,}/g, '\n\n').trim();
  text = text.replace(/\n-{3,}\s*$/g, '').trim();
  const head = [title ? `# ${title}` : '', description].filter(Boolean).join('\n\n');
  return scrubTrackerKeys([head, text].filter(Boolean).join('\n\n'));
}

export function splitSections(text) {
  const lines = text.trim().split('\n');
  const sections = [];
  let current = { heading: 'intro', lines: [] };
  let inFence = false;
  for (const line of lines) {
    if (/^\s*(`{3,}|~{3,})/.test(line)) inFence = !inFence;
    if (!inFence && /^#{2,4}\s+/.test(line)) {
      if (current.lines.some((value) => value.trim())) sections.push(current);
      current = { heading: line.replace(/^#+\s+/, '').trim(), lines: [line] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.lines.some((value) => value.trim())) sections.push(current);
  return sections.map((section) => ({ heading: section.heading, text: section.lines.join('\n').trim() }));
}

function blocks(text) {
  const result = [];
  let buffer = [];
  let inFence = false;
  for (const line of text.split('\n')) {
    if (/^\s*(`{3,}|~{3,})/.test(line)) inFence = !inFence;
    if (!inFence && !line.trim()) {
      if (buffer.length) result.push(buffer.join('\n'));
      buffer = [];
    } else {
      buffer.push(line);
    }
  }
  if (buffer.length) result.push(buffer.join('\n'));
  return result;
}

export function splitLarge(text, max = MAX_CHUNK_CHARS) {
  if (text.length <= max) return [text];
  const parts = [];
  let current = '';
  const push = () => {
    if (current.trim()) parts.push(current.trim());
    current = '';
  };
  for (const block of blocks(text)) {
    let pieces = [block];
    if (block.length > max) {
      pieces = [];
      let buffer = '';
      for (const line of block.split('\n')) {
        if (buffer && buffer.length + line.length + 1 > max) {
          pieces.push(buffer);
          buffer = '';
        }
        buffer += `${buffer ? '\n' : ''}${line.slice(0, max)}`;
      }
      if (buffer) pieces.push(buffer);
    }
    for (const piece of pieces) {
      if (current && current.length + piece.length + 2 > max) push();
      current += `${current ? '\n\n' : ''}${piece}`;
    }
  }
  push();
  return parts;
}

function firstKey(text) {
  const match = text.match(/^[A-Za-z_][\w-]*:/m);
  return match ? match[0].slice(0, -1) : '';
}

// Returns [{ label, text }] for one source file.
export function chunkDocument(rel, raw, { markdown = true } = {}) {
  const chunks = [];
  const seen = new Map();
  const add = (heading, text) => {
    if (text.trim().length < MIN_CHUNK_CHARS) return;
    let label = heading === 'intro' ? rel : `${rel} — ${heading}`;
    const count = (seen.get(label) ?? 0) + 1;
    seen.set(label, count);
    if (count > 1) label = `${label} (${count})`;
    chunks.push({ label, text: text.trim() });
  };

  if (!markdown) {
    const text = scrubTrackerKeys(String(raw).replace(/\r\n?/g, '\n')).trim();
    const parts = splitLarge(text);
    parts.forEach((part, index) => {
      const key = firstKey(part);
      add(key || (parts.length > 1 ? `part ${index + 1}` : 'intro'), part);
    });
    return chunks;
  }

  for (const section of splitSections(cleanDoc(raw))) {
    const parts = splitLarge(section.text);
    parts.forEach((part, index) => add(parts.length > 1 ? `${section.heading} (part ${index + 1})` : section.heading, part));
  }
  return chunks;
}
