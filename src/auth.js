// Bearer-token checks for the Worker's internal routes.
//
// Two tokens with different jobs:
// - DEPLOY_TOKEN: deploy automation only (command registration, gateway
//   reconnect/status, readiness). It lives in the GitHub production
//   environment and is never needed to answer a question.
// - INTERNAL_TOKEN: operator-only routes (usage, search smoke, ask, release
//   status). It is a Worker secret and is rotated independently.
//
// Every check fails closed: an unset expected token never authorizes a
// request, not even one that sends the literal header "Bearer undefined".

// Which token guards which internal route. Keeping the policy in one table
// makes the split reviewable and testable; a route not listed here is not an
// internal route.
export const ROUTE_TOKENS = Object.freeze({
  '/internal/releases/status': 'INTERNAL_TOKEN',
  '/internal/readiness': 'DEPLOY_TOKEN',
  '/connect': 'DEPLOY_TOKEN',
  '/gateway/status': 'DEPLOY_TOKEN',
  '/internal/commands/register': 'DEPLOY_TOKEN',
  '/internal/usage': 'INTERNAL_TOKEN',
  '/internal/search': 'INTERNAL_TOKEN',
  '/internal/ask': 'INTERNAL_TOKEN',
});

export function tokenNameForRoute(pathname) {
  return Object.hasOwn(ROUTE_TOKENS, pathname) ? ROUTE_TOKENS[pathname] : null;
}

const BEARER = /^Bearer +(\S+)$/i;

export function bearerToken(request) {
  const header = request.headers.get('authorization') ?? '';
  const match = BEARER.exec(header.trim());
  return match ? match[1] : '';
}

// Compares every byte of both values, padding the shorter one, so the work
// does not depend on where the values differ or on their lengths.
export function tokensEqual(actual, expected) {
  if (typeof actual !== 'string' || typeof expected !== 'string' || !actual || !expected) return false;
  const encoder = new TextEncoder();
  const a = encoder.encode(actual);
  const b = encoder.encode(expected);
  let difference = a.length ^ b.length;
  const length = Math.max(a.length, b.length);
  for (let index = 0; index < length; index += 1) {
    difference |= (a[index] ?? 0) ^ (b[index] ?? 0);
  }
  return difference === 0;
}

export function authorized(request, expected) {
  return typeof expected === 'string' && expected.length > 0
    && tokensEqual(bearerToken(request), expected);
}

export function matchesSecret(provided, expected) {
  return typeof expected === 'string' && expected.length > 0
    && tokensEqual(provided, expected);
}
