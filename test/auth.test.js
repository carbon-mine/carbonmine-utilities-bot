import assert from 'node:assert/strict';
import test from 'node:test';

import {
  ROUTE_TOKENS,
  authorized,
  bearerToken,
  matchesSecret,
  tokenNameForRoute,
  tokensEqual,
} from '../src/auth.js';
import { readinessReport } from '../src/readiness.js';

const CORE_ENV = {
  AI: {},
  DISCORD_GATEWAY: {},
  AI_USAGE: {},
  RELEASE_ANNOUNCEMENTS: {},
  HISTORY: {},
  DISCORD_BOT_TOKEN: 'bot',
  GATEWAY_SECRET: 'gateway',
  DEPLOY_TOKEN: 'deploy',
  INTERNAL_TOKEN: 'operator',
};

function request(token, headers = {}) {
  return new Request('https://discord.example.test/internal', {
    headers: { ...headers, ...(token === undefined ? {} : { authorization: `Bearer ${token}` }) },
  });
}

test('bearer parsing accepts only a complete Bearer header', () => {
  assert.equal(bearerToken(request('abc')), 'abc');
  assert.equal(bearerToken(request(undefined, { authorization: 'Basic abc' })), '');
  assert.equal(bearerToken(request(undefined)), '');
  assert.equal(bearerToken(request(undefined, { authorization: 'Bearer ' })), '');
});

test('token comparison rejects empty values and any mismatch', () => {
  assert.equal(tokensEqual('abc', 'abc'), true);
  assert.equal(tokensEqual('abc', 'abd'), false);
  assert.equal(tokensEqual('abc', 'abcd'), false);
  assert.equal(tokensEqual('', 'abc'), false);
  assert.equal(tokensEqual('abc', ''), false);
  assert.equal(tokensEqual(undefined, undefined), false);
  assert.equal(matchesSecret('undefined', undefined), false);
});

test('an unset token never authorizes, even for the literal Bearer undefined', () => {
  assert.equal(authorized(request('undefined'), undefined), false);
  assert.equal(authorized(request('anything'), ''), false);
  assert.equal(authorized(request(undefined), 'expected'), false);
  assert.equal(authorized(request('expected'), 'expected'), true);
});

test('the route table keeps deploy and operator scopes apart', () => {
  assert.equal(tokenNameForRoute('/connect'), 'DEPLOY_TOKEN');
  assert.equal(tokenNameForRoute('/gateway/status'), 'DEPLOY_TOKEN');
  assert.equal(tokenNameForRoute('/internal/commands/register'), 'DEPLOY_TOKEN');
  assert.equal(tokenNameForRoute('/internal/readiness'), 'DEPLOY_TOKEN');
  assert.equal(tokenNameForRoute('/internal/usage'), 'INTERNAL_TOKEN');
  assert.equal(tokenNameForRoute('/internal/search'), 'INTERNAL_TOKEN');
  assert.equal(tokenNameForRoute('/internal/ask'), 'INTERNAL_TOKEN');
  assert.equal(tokenNameForRoute('/internal/releases/status'), 'INTERNAL_TOKEN');
  assert.equal(tokenNameForRoute('/webhook'), null);
  assert.equal(tokenNameForRoute('/'), null);
  assert.equal(tokenNameForRoute('/internal/unknown'), null);
  assert.equal(Object.hasOwn(ROUTE_TOKENS, 'toString'), false);
  for (const name of Object.values(ROUTE_TOKENS)) {
    assert.ok(['DEPLOY_TOKEN', 'INTERNAL_TOKEN'].includes(name), name);
  }
});

test('readiness needs core bindings and both role tokens but not provider secrets', () => {
  const report = readinessReport(CORE_ENV);
  assert.equal(report.ok, true);
  assert.deepEqual(report.missing, []);
  assert.equal(report.search.configured, false);
  assert.equal(report.search.providerCalls, 0);
  assert.equal(report.jira.configured, false);

  const incomplete = readinessReport({
    ...CORE_ENV,
    AI: undefined,
    DEPLOY_TOKEN: undefined,
    TAVILY_API_KEY: 'provider-key',
  });
  assert.equal(incomplete.ok, false);
  assert.deepEqual(incomplete.missing, ['binding:AI', 'secret:DEPLOY_TOKEN']);
  assert.equal(incomplete.search.configured, true);
});
