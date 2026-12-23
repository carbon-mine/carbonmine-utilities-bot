const STATUS_KEYWORDS =
  /\b(status|progress|planned|planning|roadmap|priority|priorities|known|bug|issue|fix|fixed|resolved|release|shipping|working on|in progress|backlog|blocked|support|problem|broken|crash|error)\b/i;

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'can', 'do', 'does', 'for', 'from',
  'has', 'have', 'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'me', 'my', 'no', 'not',
  'of', 'on', 'or', 'our', 'so', 'that', 'the', 'their', 'them', 'then', 'there', 'these',
  'they', 'this', 'to', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'who', 'why',
  'will', 'with', 'you', 'your',
  'current', 'status', 'work', 'working', 'team', 'project', 'carbon', 'panel', 'mine',
  'roadmap', 'planned', 'planning', 'known', 'issue', 'issues', 'bug', 'bugs', 'problem',
  'problems', 'support', 'release', 'releases',
  'any', 'some', 'still', 'yet', 'next', 'fixed', 'shipped', 'available', 'added', 'supported', 'coming',
  'soon', 'anything', 'something', 'right', 'now', 'recently', 'latest', 'new', 'newest', 'about', 'been',
  'planned', 'going', 'being', 'could', 'would', 'should', 'might', 'does', 'did',
]);

export function jiraConfigured(env) {
  return Boolean(env.JIRA_URL && env.JIRA_USERNAME && env.JIRA_API_TOKEN);
}

function authHeader(env) {
  return `Basic ${btoa(`${env.JIRA_USERNAME}:${env.JIRA_API_TOKEN}`)}`;
}

function projectJql(env) {
  const projects = (env.JIRA_PROJECTS || 'OSS,CLOU,CDESK')
    .split(',')
    .map((project) => project.trim())
    .filter(Boolean);
  return `project in (${projects.map((project) => `"${project}"`).join(', ')})`;
}

const TRACKER_KEY = /\b(?:OSS|CLOU|CDESK|MINE|SCH|DEP|MOD|AUTH|SEC|INF|PERF|TEST)-\d+\b/g;

export function stripUrls(text) {
  return String(text ?? '').replace(/https?:\/\/\S+/g, '');
}

// Removes tracker names, tracker URLs and tracker keys only. Ordinary links and
// technical tokens such as SHA-256 or MPL-2.0 are left alone.
export function sanitizeInternal(text) {
  return String(text ?? '')
    .replace(/https?:\/\/\S*(?:atlassian|jira)\S*/gi, '')
    .replace(TRACKER_KEY, '')
    .replace(/\b(Jira|Atlassian)\b/gi, 'the team')
    .replace(/\bissue tracker\b/gi, 'the team')
    .replace(/\bticket\b/gi, 'item')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function cleanText(value) {
  return stripUrls(sanitizeInternal(String(value ?? '')))
    .replace(/^(\[[^\]]+\]\s*)+/, '')
    .trim();
}
function keywords(question) {
  return [...new Set(question.toLowerCase().match(/[a-z0-9][a-z0-9-]{2,}/g) ?? [])]
    .filter((term) => !STOPWORDS.has(term))
    .slice(0, 6);
}

const SYNONYMS = {
  qualification: ['qualify', 'qualified', 'qualifying'],
  deployment: ['deploy', 'deployed', 'deploying'],
  testing: ['test', 'tested'],
  documentation: ['document', 'docs'],
  configuration: ['config', 'configure'],
  installation: ['install', 'installed'],
  migration: ['migrate', 'migrated'],
  authentication: ['auth', 'authenticate'],
  authorization: ['auth', 'authorize'],
  performance: ['perf'],
  reliability: ['reliable'],
};

function termGroup(term) {
  const variants = [term, ...(SYNONYMS[term] ?? [])];
  return `(${variants.map((variant) => `text ~ "${variant}"`).join(' OR ')})`;
}

function bases(env) {
  const values = [];
  if (env.JIRA_CLOUD_ID) values.push(`https://api.atlassian.com/ex/jira/${env.JIRA_CLOUD_ID}`);
  if (env.JIRA_URL) values.push(env.JIRA_URL.replace(/\/$/, ''));
  return values;
}

async function searchOnce(env, base, path, jql, maxResults) {
  const url = new URL(`${base}${path}`);
  url.searchParams.set('jql', jql);
  url.searchParams.set('maxResults', String(maxResults));
  url.searchParams.set('fields', 'summary,status,issuetype,priority,updated');

  const response = await fetch(url, {
    headers: {
      Authorization: authHeader(env),
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    const detail = await response.text();
    return { ok: false, status: response.status, detail: detail.slice(0, 200) };
  }

  const data = await response.json();
  return { ok: true, issues: data.issues ?? [] };
}

export async function jiraSearch(env, jql, maxResults = 8) {
  for (const base of bases(env)) {
    for (const path of ['/rest/api/3/search/jql', '/rest/api/3/search']) {
      try {
        const result = await searchOnce(env, base, path, jql, maxResults);
        if (result.ok) {
          return result.issues.map((issue) => ({
            summary: cleanText(issue.fields?.summary),
            status: cleanText(issue.fields?.status?.name),
            type: cleanText(issue.fields?.issuetype?.name),
            priority: cleanText(issue.fields?.priority?.name),
            updated: issue.fields?.updated ?? null,
          })).filter((issue) => issue.summary);
        }
        if (result.status !== 401 && result.status !== 403 && result.status !== 404) {
          console.warn(`Jira search failed ${result.status}: ${result.detail}`);
          return [];
        }
      } catch (error) {
        console.warn(`Jira search error: ${String(error)}`);
      }
    }
  }
  return [];
}

function formatIssue(issue, index) {
  const updated = issue.updated ? String(issue.updated).slice(0, 10) : '';
  const details = [
    issue.status,
    issue.type,
    issue.priority ? `priority ${issue.priority}` : null,
    updated ? `updated ${updated}` : null,
  ]
    .filter(Boolean)
    .join(', ');
  return `[${index + 1}] ${issue.summary}${details ? ` — ${details}` : ''}`;
}

const STATUS_FOOTER =
  'Use this only for the product areas it names, and say when it does not cover the question. Never name the source, tracker, system, or any item numbers. Refer to work by product area.';

export async function jiraContext(env, question) {
  if (!jiraConfigured(env) || !STATUS_KEYWORDS.test(question)) return null;

  const terms = keywords(question);
  if (!terms.length) {
    // A generic status question ("what is planned?") gets the overall picture.
    const overview = await jiraStatusSummary(env);
    if (!overview?.length) return null;
    return `CURRENT INTERNAL STATUS (overall open work, most recently updated first):\n${overview.slice(0, 8).map(formatIssue).join('\n')}\n\n${STATUS_FOOTER}`;
  }

  const termGroups = terms
    .slice(0, 4)
    .map((term) => termGroup(term.replace(/["\\]/g, '')));
  const summaryGroups = terms
    .slice(0, 4)
    .map((term) => `summary ~ "${term.replace(/["\\]/g, '')}"`);
  const includeDone = /\b(fixed|resolved|done|released|completed)\b/i.test(question);
  const stateClause = includeDone ? '' : ' AND statusCategory != Done';

  // Prefer matches on every term (summary, then full text), then any term.
  let issues = await jiraSearch(
    env,
    `${projectJql(env)} AND (${summaryGroups.join(' AND ')})${stateClause} ORDER BY updated DESC`,
    6,
  );
  if (!issues.length) {
    issues = await jiraSearch(
      env,
      `${projectJql(env)} AND (${termGroups.join(' AND ')})${stateClause} ORDER BY updated DESC`,
      6,
    );
  }
  if (!issues.length) {
    issues = await jiraSearch(
      env,
      `${projectJql(env)} AND (${summaryGroups.join(' OR ')})${stateClause} ORDER BY updated DESC`,
      6,
    );
  }
  if (!issues.length) {
    issues = await jiraSearch(
      env,
      `${projectJql(env)} AND (${termGroups.join(' OR ')})${stateClause} ORDER BY updated DESC`,
      6,
    );
  }
  if (!issues.length) return null;

  return `CURRENT INTERNAL STATUS (closest matches for this question):\n${issues.map(formatIssue).join('\n')}\n\n${STATUS_FOOTER}`;
}

export async function jiraStatusSummary(env) {
  if (!jiraConfigured(env)) return null;
  const jql = `${projectJql(env)} AND statusCategory != Done ORDER BY priority DESC, updated DESC`;
  return jiraSearch(env, jql, 12);
}
