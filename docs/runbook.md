# Runbook

## Deploy

Routine deploys go through `.github/workflows/deploy.yml` on `main`, after the
`production` environment approves. The workflow uploads a Worker version and
promotes it, so routes and the custom domain are untouched.

For a manual deploy of the existing Worker:

```bash
npm ci
npx wrangler versions upload
npx wrangler versions deploy <version-id>@100% --yes
```

`build:knowledge` needs a carbonpanel checkout and is not run during deploy:
the committed artifact is what was reviewed on `main`.

```bash
CARBONPANEL_ROOT=/path/to/carbonpanel npm run build:knowledge
```

Use `npx wrangler deploy` only when triggers or Durable Object migrations
change; that path needs the broader reviewed credential and a maintenance
window.

To re-check production without uploading or promoting anything, dispatch the
same workflow on `main` with `verify_only=true`:

```bash
gh workflow run deploy.yml -f verify_only=true
```

It still needs the `production` approval and `DEPLOY_TOKEN`, skips the
Cloudflare credential requirement, and runs every post-deploy check. Command
registration retries only a Worker auth rejection (HTTP 403 with body exactly
`Forbidden`) for a short bounded window right after a promotion; a Cloudflare
challenge or any other failure fails immediately and prints `cf-ray`,
`cf-mitigated`, `content-type` and whether the Worker auth marker was present.

## Connect the gateway

Deploy-only route. Use `DEPLOY_TOKEN`, not the operator token.

```bash
curl -X POST https://discord.carbonpanel.dev/connect \
  -H "Authorization: Bearer $DEPLOY_TOKEN"
```

The connection survives Worker deployments. Call `/connect` again if `/gateway/status` reports
`disconnected`.

## Check status

Deploy-only route:

```bash
curl -X POST https://discord.carbonpanel.dev/gateway/status \
  -H "Authorization: Bearer $DEPLOY_TOKEN"
```

Expected: `{"status":"connected",...}`.

## Readiness

Deploy-only route. It reports bindings and whether secrets are configured. It
never calls Discord, Workers AI, Tavily, Jira, KV or a Durable Object.

```bash
curl https://discord.carbonpanel.dev/internal/readiness \
  -H "Authorization: Bearer $DEPLOY_TOKEN"
```

A missing or wrong bearer is rejected with HTTP 403 before the report runs. With a
valid `DEPLOY_TOKEN`, HTTP 200 means the core bindings and both role tokens are
present; HTTP 503 lists what is missing in `missing`. Optional provider keys are
reported under `search.configured` / `jira.configured` without being used.

## Interactions endpoint monitor

The Worker runs a cron every 10 minutes. It checks the Discord application and restores:

```text
interactions_endpoint_url = https://discord.carbonpanel.dev
```

If slash commands return “The application did not respond”, check this first.

## Knowledge refresh

The bot's context comes from `knowledge.md` and `src/knowledge-text.js`, generated
from the `athNdev/carbonpanel` docs. `.github/workflows/knowledge-refresh.yml`
rebuilds them daily at 04:23 UTC, runs the tests, and pushes the
`knowledge-refresh` branch with a pull request only when the content changed.
It dispatches CI on that branch explicitly because pull requests opened with
`GITHUB_TOKEN` do not trigger `pull_request` workflows.

Main is reviewed and protected, so the generated docs land through that pull
request, not a direct push. Merge it after review; the normal `main` deploy then
ships the reviewed artifact.

Run it on demand:

```bash
gh workflow run knowledge-refresh.yml --repo carbon-mine/carbonmine-utilities-bot
gh run list --repo carbon-mine/carbonmine-utilities-bot --workflow knowledge-refresh.yml
```

Locally:

```bash
CARBONPANEL_ROOT=/path/to/carbonpanel npm run build:knowledge
npm test
```

A run that logs `Knowledge artifact is already current.` is the healthy steady
state, not a failure. If the job keeps proposing a change every day, the build has
stopped being deterministic — check ordering in `scripts/build-knowledge.mjs`
before letting it churn pull requests.

## Inference budget and cap

Answers run on Workers AI through the `AI` binding. The free plan allows 10,000
neurons per day; the bot reserves a pessimistic upper bound for every question
against `UsageDO` before calling the model, so it cannot run past the allocation.

Operator route (`INTERNAL_TOKEN`):

```bash
curl -X POST https://discord.carbonpanel.dev/internal/usage \
  -H "Authorization: Bearer $INTERNAL_TOKEN"
# {"ok":true,"model":"...","day":"2026-12-01","used":29,"cap":10000,"remaining":9971}
```

When a reply says the allowance is used, that is the cap working, not an outage:

- `used` has reached `AI_DAILY_NEURONS`; the next reservation would cross it, so
  `DailyCapReached` stops the call before any tokens are spent.
- The counter is one SQLite row per UTC day in the `UsageDO` Durable Object and
  resets implicitly at 00:00 UTC — there is no cleanup job.
- Nothing is queued or retried; `/ask` and mentions both return the cap notice
  until the day rolls over.

If the cap arrives far earlier than expected, check `used` against the answer
count and re-derive the estimate: `AI_CHARS_PER_TOKEN` (lower = more pessimistic)
and `AI_MAX_OUTPUT_TOKENS` are the two knobs, and the per-model rates live in
`src/usage.js`.

`AI_TIMEOUT_MS` (20s) bounds a single call. If inference fails or times out, the
reply quotes documentation excerpts instead, and the reservation stays counted: a
failed call may still have consumed compute, and over-counting is the only safe
direction for a hard cap.

## Public search

Search remains gated until a bot-dedicated free Researcher key is set:

```bash
npx wrangler secret put TAVILY_API_KEY
```

Do not enable paid Tavily usage. The fixed basic-search route uses one credit per attempt and
`UsageDO` reserves at most 20 global calls and 5 calls per user each UTC day, independently of AI
neurons. `/internal/usage` reports `search.configured` and the global search counter without
revealing the key. `/internal/search` is an authenticated smoke route; when the key is absent it
returns HTTP 503 with code `not-configured` before quota or provider access.

The deploy workflow calls `/internal/commands/register`, which preserves unrelated Discord
commands, changes registrations only when definitions differ, and verifies `/search` with a final
Discord REST GET. It checks readiness (including `search.configured`) without making a provider
call.

## Secret rotation

Worker secrets live in Cloudflare:

```bash
npx wrangler secret put DISCORD_BOT_TOKEN
npx wrangler secret put GATEWAY_SECRET
npx wrangler secret put DEPLOY_TOKEN
npx wrangler secret put INTERNAL_TOKEN
npx wrangler secret put TAVILY_API_KEY
npx wrangler secret put JIRA_USERNAME
npx wrangler secret put JIRA_API_TOKEN
```

After rotating `GATEWAY_SECRET`, call `/connect` so the Durable Object stores the new value.
After rotating `DEPLOY_TOKEN`, update the `production` environment secret in the same window.
After rotating `INTERNAL_TOKEN`, update each operator's local store; it is not a GitHub secret.

## Credential cutover

Do this only after the pull request is reviewed and merged, with a maintainer
present. Never revoke the old credential before the replacement has deployed
successfully.

1. **Prerequisites (GUI, maintainer/owner).** Enable the `main` ruleset with a
   required pull request and at least one approval, required CI status checks,
   no force pushes or deletions, and a minimal bypass list. On the `production`
   environment, add maintainer required reviewers and restrict deployment
   branches to `main`. Keep the contributor's Write role.
2. **Create the Cloudflare credential (account owner, GUI).** Account-owned
   token, Individual Workers Editor on the existing Worker `carbonmine-discord`
   only, no zone permissions. Confirm it can list the Worker and its secrets
   without editing anything.
3. **Stage the Worker secret.** With the current credential, set `DEPLOY_TOKEN`
   to a new random value on the Worker. The old code ignores it; the new code
   requires it.
4. **Stage the environment.** Add `CLOUDFLARE_API_TOKEN` (new per-Worker token),
   `CLOUDFLARE_ACCOUNT_ID` and `DEPLOY_TOKEN` (same value as step 3) to the
   `production` environment. Leave repository-level secrets in place for now.
5. **Deploy.** Merge and approve the deploy. It must pass readiness, command
   registration, gateway reconnect and status. If Cloudflare rejects the
   per-Worker token, fall back to the old broad token in the environment, re-run,
   and fix the token before continuing. The new code does not accept
   `INTERNAL_TOKEN` on deploy routes.
6. **Verify the bot.** Check `/ask`, `/status`, `/search` gating and gateway
   status. Then rotate `INTERNAL_TOKEN` to a fresh operator-only value and update
   operator stores.
7. **Retire the old access.** Revoke the old broad Cloudflare token, then delete
   the repository-level `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and
   `INTERNAL_TOKEN` secrets. Confirm the per-Worker token cannot read another
   Worker.

Fallback at any point: roll the Worker back to the previous version (it accepts
the old `INTERNAL_TOKEN` deploy routes), keep the old token until the new path is
verified, and restore the old environment values.

## Rollback

1. In the Cloudflare dashboard, roll the Worker back to the previous version (or
   `npx wrangler rollback`).
2. The Durable Object reconnects automatically; call `/connect` if it does not.
3. KV history is unaffected.

## Jira token

Create a scoped Atlassian API token with `read:jira-work` and set `JIRA_USERNAME` /
`JIRA_API_TOKEN`. The account needs Browse Projects on the configured projects. A classic token
also works with the site URL.
