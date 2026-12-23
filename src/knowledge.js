const STOPWORDS = new Set([
  'a', 'about', 'after', 'all', 'am', 'an', 'and', 'any', 'are', 'as', 'at', 'be', 'been', 'but', 'by',
  'can', 'could', 'did', 'do', 'does', 'for', 'from', 'get', 'got', 'has', 'have', 'help', 'how', 'i', 'if',
  'in', 'into', 'is', 'it', 'its', 'just', 'like', 'me', 'my', 'need', 'no', 'not', 'of', 'on', 'one', 'or',
  'our', 'please', 'so', 'some', 'tell', 'that', 'the', 'their', 'them', 'then', 'there', 'these', 'they',
  'this', 'to', 'up', 'use', 'using', 'want', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'who',
  'why', 'will', 'with', 'would', 'you', 'your', 'between', 'difference', 'way', 'make', 'work', 'works',
]);

// Words that mean the same thing for retrieval purposes.
const CANON = new Map(Object.entries({
  configuration: 'config', configurations: 'config', configure: 'config', configured: 'config', configuring: 'config',
  settings: 'config', setting: 'config',
  installation: 'install', installer: 'install', installed: 'install', installing: 'install', setup: 'install',
  upgrade: 'update', upgrades: 'update', upgraded: 'update', upgrading: 'update', updating: 'update', updated: 'update',
  signin: 'login', logon: 'login', logins: 'login',
  env: 'environment', environments: 'environment',
  authentication: 'auth', authenticate: 'auth', authorization: 'auth',
  hibernation: 'sleep', hibernate: 'sleep', freeze: 'sleep', frozen: 'sleep',
  snapshots: 'snapshot', rollback: 'restore', restoring: 'restore', restored: 'restore',
  container: 'docker', containers: 'docker',
  crashes: 'crash', crashed: 'crash', crashing: 'crash',
}));

function normalizePhrases(text) {
  return text
    .toLowerCase()
    .replace(/\bback(?:ing|ed|s)?[\s-]+ups?\b/g, 'backup')
    .replace(/\b(?:sign|log)[\s-]+(?:in|on)\b/g, 'login')
    .replace(/\bset[\s-]+up\b/g, 'install')
    .replace(/\bwake[\s-]+on[\s-]+(?:join|connect)\b/g, 'wake sleep');
}

export function stem(word) {
  if (CANON.has(word)) return CANON.get(word);
  let value = word;
  if (value.length > 4 && value.endsWith('ies')) value = `${value.slice(0, -3)}y`;
  else if (value.length > 5 && value.endsWith('ing')) value = value.slice(0, -3);
  else if (value.length > 4 && value.endsWith('ed')) value = value.slice(0, -2);
  else if (value.length > 4 && /(?:s|x|z|ch|sh)es$/.test(value)) value = value.slice(0, -2);
  else if (value.length > 3 && value.endsWith('s') && !value.endsWith('ss')) value = value.slice(0, -1);
  return CANON.get(value) ?? value;
}

function wordsOf(text) {
  return normalizePhrases(text).match(/[a-z0-9][a-z0-9_-]*/g) ?? [];
}

// Each word yields itself plus its hyphen/underscore parts, all stemmed.
function termsOfWord(word) {
  const terms = [stem(word)];
  if (/[-_]/.test(word)) {
    for (const part of word.split(/[-_]+/)) if (part.length > 1) terms.push(stem(part));
  }
  return terms.filter((term) => term.length > 1 && !STOPWORDS.has(term));
}

export function tokenize(text) {
  const out = [];
  for (const word of wordsOf(text)) {
    if (STOPWORDS.has(word)) continue;
    out.push(...termsOfWord(word));
  }
  return out;
}

export function parseKnowledge(raw) {
  const parts = raw.split(/\n# Source: /).slice(1);
  return parts
    .map((part) => {
      const newline = part.indexOf('\n');
      const source = newline === -1 ? part.trim() : part.slice(0, newline).trim();
      const text = (newline === -1 ? '' : part.slice(newline + 1))
        .replace(/\n+-{3,}\s*$/, '')
        .trim();
      return { source, text };
    })
    .filter((chunk) => chunk.text.length > 0);
}

export function createSearch(chunks) {
  const docs = chunks.map((chunk, index) => {
    // The source path and heading describe the section, so they count as text,
    // twice, which lets "backups" find backups.mdx even when the body is terse.
    const sourceTokens = tokenize(chunk.source.replace(/[/.]/g, ' '));
    const tokens = [...tokenize(chunk.text), ...sourceTokens, ...sourceTokens];
    const tf = new Map();
    for (const term of tokens) tf.set(term, (tf.get(term) ?? 0) + 1);
    return { ...chunk, tf, length: tokens.length, order: index };
  });

  const df = new Map();
  for (const doc of docs) {
    for (const term of doc.tf.keys()) df.set(term, (df.get(term) ?? 0) + 1);
  }

  const avgLength = docs.reduce((sum, doc) => sum + doc.length, 0) / Math.max(docs.length, 1);
  const k1 = 1.5;
  const b = 0.75;

  return function search(query, limit = 5) {
    const terms = [...new Set(tokenize(query))];
    const scored = docs.map((doc) => {
      let score = 0;
      for (const term of terms) {
        const frequency = doc.tf.get(term) ?? 0;
        if (!frequency) continue;
        const documentsWithTerm = df.get(term) ?? 0;
        const idf = Math.log(1 + (docs.length - documentsWithTerm + 0.5) / (documentsWithTerm + 0.5));
        score += (idf * frequency * (k1 + 1)) / (frequency + k1 * (1 - b + b * (doc.length / avgLength)));
      }
      return { source: doc.source, text: doc.text, score, order: doc.order };
    });

    return scored
      .filter((result) => result.score > 0)
      .sort((left, right) => right.score - left.score)
      .slice(0, limit);
  };
}

// Pick the window containing the most distinct query terms, not just the first hit.
export function extractSnippet(text, query, maxLength = 2200) {
  if (text.length <= maxLength) return text;

  const terms = new Set(tokenize(query));
  const hits = [];
  if (terms.size) {
    for (const match of text.matchAll(/[A-Za-z0-9][A-Za-z0-9_-]*/g)) {
      const found = termsOfWord(match[0].toLowerCase()).find((term) => terms.has(term));
      if (found) hits.push({ index: match.index, term: found });
    }
  }

  if (!hits.length && terms.size) {
    // No whole-word match (e.g. a term glued into a longer token): fall back to substrings.
    const lower = text.toLowerCase();
    for (const term of terms) {
      const index = lower.indexOf(term);
      if (index !== -1) hits.push({ index, term });
    }
  }

  let start = 0;
  if (hits.length) {
    let best = -1;
    for (const hit of hits) {
      const from = Math.max(0, hit.index - Math.floor(maxLength / 3));
      const to = from + maxLength;
      const inside = hits.filter((other) => other.index >= from && other.index < to);
      const score = new Set(inside.map((other) => other.term)).size * 1000 + inside.length;
      if (score > best) {
        best = score;
        start = from;
      }
    }
  }

  const end = Math.min(text.length, start + maxLength);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  return `${prefix}${text.slice(start, end)}${suffix}`;
}

// Published documentation pages live on the website; map a source back to it.
export function docsUrl(source, base = 'https://carbonpanel.dev/docs/') {
  const file = String(source).split(' — ')[0];
  const match = file.match(/^docs\/carbon-panel\/src\/content\/docs\/(.+?)\.(?:mdx|md)$/);
  if (!match) return null;
  let path = match[1].replace(/(?:^|\/)index$/, '');
  if (path) path += '/';
  return `${base}${path}`;
}
