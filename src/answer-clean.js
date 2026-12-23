import { sanitizeInternal } from './jira.js';

const URL_RE = /https?:\/\/[^\s<>()[\]`"']+/g;
const TRAILING = /[.,;:!?*_]+$/;
const ALWAYS_OK = /^https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|your-host|your-server|example\.com)(?:[:/]|$)/i;

// Keep fenced code blocks; repair unbalanced fences. Inline backticks are kept
// because they carry commands, paths and environment variables.
export function normalizeMarkdown(text) {
  const output = [];
  let inFence = false;
  for (const line of String(text).split('\n')) {
    const fence = line.match(/^\s*`{3,}\s*([a-zA-Z0-9_+-]*)\s*$/);
    if (fence) {
      output.push(`\`\`\`${inFence ? '' : fence[1]}`);
      inFence = !inFence;
      continue;
    }
    output.push(line);
  }
  let value = output.join('\n');
  if (inFence) value += '\n```';
  return value.replace(/\n{3,}/g, '\n\n').trim();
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
