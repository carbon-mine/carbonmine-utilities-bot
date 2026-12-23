import assert from 'node:assert/strict';
import test from 'node:test';

import {
  WORDLE_GAME_URL,
  askEmbed,
  generalMessages,
  isWordleSolutionQuestion,
  mentionFooter,
  questionRoute,
  requiresLiveData,
  sanitizeGeneralAnswer,
  utcPuzzleDate,
  wordleAnswer,
} from '../src/ask.js';

const NOW = new Date('2026-12-03T12:00:00.000Z');
const DATE = '2026-12-03';
const LINKS = { website: 'https://carbonpanel.test', docs: 'https://docs.carbonpanel.test' };

function puzzle(overrides = {}) {
  return {
    id: 1,
    solution: 'abcde',
    print_date: DATE,
    days_since_launch: 1,
    editor: 'Test Editor',
    ...overrides,
  };
}

function jsonResponse(body, status = 200) {
  return new Response(typeof body === 'string' ? body : JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

test('the reported Wordle question uses the direct lookup route', () => {
  assert.equal(isWordleSolutionQuestion("what is today's Wordle solution?"), true);
  assert.equal(questionRoute("what is today's Wordle solution?"), 'wordle');
  assert.equal(isWordleSolutionQuestion('how do you play Wordle?'), false);
  assert.equal(isWordleSolutionQuestion("what was yesterday's Wordle answer?"), false);
});

test('generic overlap words do not select project documentation', () => {
  assert.equal(questionRoute('how do software updates work?'), 'general');
  assert.equal(questionRoute('what is the solution to a quadratic equation?'), 'general');
  assert.equal(questionRoute('explain the water cycle'), 'general');
});

test('explicit Carbon and Minecraft questions stay grounded', () => {
  for (const question of [
    'How do I install Carbon Panel?',
    'How do staged updates work?',
    'Can a Minecraft server use deep sleep?',
    'What is Carbon Desktop?',
  ]) {
    assert.equal(questionRoute(question), 'project', question);
  }
});

test('project follow-ups retain context but a new general topic resets it', () => {
  const history = [
    { role: 'user', content: 'How do I install Carbon Panel?' },
    { role: 'assistant', content: 'Use the documented installer.' },
  ];
  assert.equal(questionRoute('How do I update it?', history), 'project');
  assert.equal(questionRoute('What about backups?', history), 'project');
  assert.equal(questionRoute('what is 2 + 2?', history), 'general');
  assert.equal(questionRoute('How do I update it?', []), 'general');
});

test('general AI messages contain no project reference material or internal status', () => {
  const messages = generalMessages('Explain photosynthesis');
  assert.equal(messages.at(-1).content, 'Explain photosynthesis');
  assert.equal(messages.some((message) => /Reference material|CURRENT INTERNAL STATUS|Source: docs\//.test(message.content)), false);
  assert.match(messages[0].content, /Do not make current or live claims/);
  assert.match(messages[0].content, /Never invent or include URLs/);
});

test('current general requests are identified before model generation', () => {
  assert.equal(requiresLiveData('what is the weather today?'), true);
  assert.equal(requiresLiveData('what is the latest news?'), true);
  assert.equal(requiresLiveData('what is the capital of France?'), false);
  assert.equal(requiresLiveData('explain the current in a simple circuit'), false);
});

test('general sanitization removes tracker leaks, URLs, and Discord mentions', () => {
  const cleaned = sanitizeGeneralAnswer(
    'Jira OSS-42 <@123456789012345678> <@&123456789012345678> @everyone [invented](https://invented.example/path)',
  );
  assert.doesNotMatch(cleaned, /Jira|OSS-42|https?:\/\/|@everyone|<@!?\d|<@&\d/i);
  assert.match(cleaned, /invented/);
});

test('Wordle puzzle dates use an explicit UTC boundary', () => {
  assert.equal(utcPuzzleDate(new Date('2026-12-03T23:59:59.999Z')), DATE);
  assert.equal(utcPuzzleDate(new Date('2026-12-04T00:00:00.000Z')), '2026-12-04');
  assert.throws(() => utcPuzzleDate(new Date('invalid')), RangeError);
});

test('Wordle lookup uses only the fixed official endpoint and formats a spoiler without AI', async () => {
  let requestedUrl;
  let requestOptions;
  let aiCalls = 0;
  const env = { AI: { run: async () => { aiCalls += 1; } } };
  const result = await wordleAnswer({
    now: NOW,
    env,
    fetchImpl: async (url, options) => {
      requestedUrl = url;
      requestOptions = options;
      return jsonResponse(puzzle());
    },
  });

  assert.equal(requestedUrl, `https://www.nytimes.com/svc/wordle/v2/${DATE}.json`);
  assert.equal(requestOptions.redirect, 'manual');
  assert.equal(requestOptions.headers.Accept, 'application/json');
  assert.ok(requestOptions.signal instanceof AbortSignal);
  assert.equal(result.available, true);
  assert.equal(result.kind, 'wordle');
  assert.equal(result.puzzleDate, DATE);
  assert.match(result.answer, /Solution \(spoiler\): \|\|ABCDE\|\|/);
  assert.match(result.answer, /UTC/);
  assert.match(result.answer, /New York Times/);
  assert.doesNotMatch(result.answer, /staged-update|carbonmine documentation/i);
  assert.deepEqual(result.sources, []);
  assert.equal(result.jira, false);
  assert.equal(aiCalls, 0);
});

test('Wordle rejects mismatched dates and malformed solutions instead of guessing', async () => {
  for (const body of [
    puzzle({ print_date: '2026-12-02' }),
    puzzle({ solution: 'ABCDEF' }),
    puzzle({ solution: 'abcd1' }),
    puzzle({ solution: null }),
  ]) {
    const result = await wordleAnswer({ now: NOW, fetchImpl: async () => jsonResponse(body) });
    assert.equal(result.available, false);
    assert.equal(result.kind, 'wordle');
    assert.match(result.answer, /couldn't verify/);
    assert.match(result.answer, /won't guess/);
    assert.doesNotMatch(result.answer, /\|\|[A-Z]{5}\|\|/);
  }
});

test('Wordle handles HTTP and JSON failures truthfully without project sources', async () => {
  for (const response of [
    jsonResponse({ status: 'blocked' }, 403),
    new Response(null, { status: 302, headers: { Location: 'https://untrusted.example/answer' } }),
    new Response('<html>blocked</html>', { status: 200, headers: { 'Content-Type': 'text/html' } }),
    jsonResponse('{not-json'),
  ]) {
    const result = await wordleAnswer({ now: NOW, fetchImpl: async () => response });
    assert.equal(result.available, false);
    assert.deepEqual(result.sources, []);
    assert.ok(result.diagnostic);
    assert.match(result.answer, /couldn't verify/);
    assert.doesNotMatch(result.answer, /staged-update|project docs/i);
  }
});

test('Wordle lookup aborts at its bounded timeout', async () => {
  let aborted = false;
  const result = await wordleAnswer({
    now: NOW,
    timeoutMs: 5,
    fetchImpl: async (_url, options) => new Promise((_resolve, reject) => {
      options.signal.addEventListener('abort', () => {
        aborted = true;
        reject(new DOMException('Aborted', 'AbortError'));
      }, { once: true });
    }),
  });
  assert.equal(aborted, true);
  assert.equal(result.available, false);
  assert.match(result.answer, /couldn't verify/);
});

test('slash embeds use truthful route-specific sources and footers', () => {
  const project = askEmbed({ kind: 'project', answer: 'Project answer', sources: ['docs/install.md'] }, LINKS);
  assert.equal(project.footer.text, 'carbonmine AI · answers from project docs');
  assert.deepEqual(project.fields.map((field) => field.name), ['Sources', 'Docs']);

  const general = askEmbed({ kind: 'general', answer: 'General answer', sources: [] }, LINKS);
  assert.equal(general.footer.text, 'Carbon assistant · general answer · no live sources');
  assert.deepEqual(general.fields, []);
  assert.doesNotMatch(JSON.stringify(general), /staged-update|Docs/);

  const wordle = askEmbed({
    kind: 'wordle',
    answer: 'Wordle answer',
    sources: [],
    source: { label: 'New York Times Wordle', url: WORDLE_GAME_URL },
  }, LINKS);
  assert.equal(wordle.footer.text, 'NYT Wordle · official direct lookup · no AI');
  assert.deepEqual(wordle.fields, [{
    name: 'Source',
    value: `[New York Times Wordle](${WORDLE_GAME_URL})`,
    inline: false,
  }]);
  assert.doesNotMatch(JSON.stringify(wordle), /staged-update|project docs/);
});

test('mention and reply footers drop redundant labels and keep docs fallback when needed', () => {
  assert.equal(mentionFooter({ kind: 'project', answer: 'Short answer' }, LINKS.docs), `Docs: <${LINKS.docs}>`);
  assert.equal(
    mentionFooter({ kind: 'project', answer: 'See https://carbonpanel.dev/docs/guides/backups/' }, LINKS.docs),
    '',
  );
  assert.equal(mentionFooter({ kind: 'general', answer: 'Paris' }, LINKS.docs), '');
  assert.equal(mentionFooter({ kind: 'wordle', answer: 'NYT Wordle' }, LINKS.docs), '');
});
