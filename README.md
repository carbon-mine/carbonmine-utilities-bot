# carbonmine Discord bot

[![CI](https://github.com/carbon-mine/discord-bot/actions/workflows/ci.yml/badge.svg)](https://github.com/carbon-mine/discord-bot/actions/workflows/ci.yml)

The community bot for the carbonmine Discord server. It runs entirely on Cloudflare Workers:

- slash commands and `/ask`
- replies to `@Carbon` mentions and to replies on bot messages
- channel-scoped conversation memory
- docs-grounded answers from the carbonpanel documentation
- gated public web search through Tavily, without AI or conversation history
- release, roadmap and status commands
- Jira-backed status context, without naming the tracker or exposing issue keys in responses

## Architecture

```text
Discord
  ├─ interactions (slash commands) ── HTTPS ──> Worker (discord.carbonpanel.dev)
  └─ gateway (messages) ── WebSocket ──> DiscordGatewayDO
                                            │
                                            └─ POST /webhook ──> Worker
                                                                  ├─ Jira (status context)
                                                                  ├─ docs knowledge (KV-free, bundled)
                                                                  ├─ Workers AI (daily neuron budget)
                                                                  ├─ Tavily (gated public query-only search)
                                                                   └─ KV HISTORY (channel memory, never search)
```

- **Worker** `carbonmine-discord`: interaction endpoint, webhook receiver and AI backend.
- **Durable Object** `DiscordGatewayDO`: keeps the Discord Gateway WebSocket open and forwards
  `MESSAGE_CREATE` events. Survives Worker deployments and DO evictions.
- **Durable Object** `UsageDO`: independent atomic SQLite counters for the daily Workers AI neuron budget and public search calls.
- **Binding** `AI`: Workers AI inference, charged against `UsageDO` before every call.
- **KV namespace** `HISTORY`: last 20 messages per channel, 7-day TTL.
- **Cron** `*/10 * * * *`: restores the Discord interactions endpoint if it is ever cleared.
- **Custom domain** `discord.carbonpanel.dev`: normal browser GETs redirect to the Discord invite.

## Commands

| Command | Description |
| --- | --- |
| `/carbonmine` | Overview of carbonmine and its subprojects |
| `/panel` | Carbon Panel |
| `/desktop` | Carbon Desktop |
| `/registry` | Carbon Mod Registry |
| `/docs` | Documentation, website, GitHub and support links |
| `/links` | Alias for `/docs` |
| `/releases` | Latest GitHub releases |
| `/roadmap` | Current direction |
| `/status` | Current focus and known work |
| `/ask question` | Docs-grounded AI answer |
| `/search query` | Public web results from Tavily; no AI or channel history |

A slash-command invocation only shows "user used /ask" to the channel, so `/ask`
posts the question back above its answer. The question therefore stays in the
channel history, readable and quotable like any other message.

Mention `@Carbon` with a question, or reply to a bot message. A mention with no text uses the
previous message from the same author, then the most recent non-bot message.

Use `@Carbon search: public query` for explicit search. A direct, standalone guild mention also
routes to search when the current message asks to look something up or requests public live/fresh
information such as current news, weather, or non-Carbon releases. Replies, reply-only mentions,
timeless questions, Carbon documentation questions, and today's official Wordle lookup keep their
normal routes. Search sends only the validated current query to Tavily—never history, Discord
metadata, IDs, links, credentials, or private/internal content—and does not save search history.

## Local setup

```bash
npm ci
npm run build:knowledge
npm test
npm run dev
```

`build:knowledge` reads the carbonpanel docs. By default it looks for a sibling checkout at
`../carbonpanel`; set `CARBONPANEL_ROOT` to another path. The optional desktop README is read from
`../carbon-desktop-public/README.md` or `CARBON_DESKTOP_README`.

## Deploy

```bash
npm run build:knowledge
npx wrangler deploy
```

Then connect the gateway once:

```bash
curl -X POST https://discord.carbonpanel.dev/connect \
  -H "Authorization: Bearer $DEPLOY_TOKEN"
```

Check it:

```bash
curl -X POST https://discord.carbonpanel.dev/gateway/status \
  -H "Authorization: Bearer $DEPLOY_TOKEN"
```

`DEPLOY_TOKEN` guards only deployment operations (command registration, gateway
connect/status, readiness). `INTERNAL_TOKEN` is the separate operator token for
usage, search smoke, ask and release-status routes.

## Worker secrets

Set these with `npx wrangler secret put <name>`; never commit them:

| Secret | Purpose |
| --- | --- |
| `DISCORD_BOT_TOKEN` | Bot token for gateway connect and mention replies |
| `GATEWAY_SECRET` | Shared secret for gateway webhook forwarding |
| `DEPLOY_TOKEN` | Deploy-only bearer for command registration, gateway connect/status and readiness |
| `INTERNAL_TOKEN` | Operator-only bearer for usage, search smoke, ask and release-status routes |
| `TAVILY_API_KEY` | Bot-dedicated Tavily Researcher key; required to activate public search |
| `JIRA_USERNAME` | Atlassian account email |
| `JIRA_API_TOKEN` | Scoped Jira token |

Inference needs no secret: Workers AI is reached through the `AI` binding on the
same account. The retired `OPENROUTER_API_KEY` and `POLLINATIONS_TOKEN` secrets can
be deleted with `npx wrangler secret delete <name>`.

`wrangler.toml` contains only public values: application ID, public key, docs repo, Jira URL/cloud ID,
project keys, guild ID, KV namespace ID and route.

## CI/CD

`.github/workflows/ci.yml` runs on every PR and push:

- `npm ci`
- checks out `athNdev/carbonpanel` and builds the knowledge module
- `npm test` (`node --test`)
- syntax checks
- `npx wrangler deploy --dry-run` to validate the bundle and config

`.github/workflows/deploy.yml` deploys on `main` (or manual dispatch, still
restricted to `main`) after the `production` environment approves, using
environment-scoped secrets. It uploads a Worker version and promotes it, so it
does not touch routes or the custom domain, then verifies readiness (no provider
calls), registers commands, reconnects the gateway and checks its status. Missing
credentials fail the job instead of silently skipping the deploy.

`.github/workflows/knowledge-refresh.yml` runs daily at 04:23 UTC (or on demand).
It rebuilds the knowledge artifact from the latest `athNdev/carbonpanel` docs,
runs the tests, and pushes a `knowledge-refresh` branch with a pull request only
when the content actually changed. Because main is reviewed and protected, the
generated documentation lands through that reviewed pull request rather than a
direct push; CI is dispatched on the branch explicitly because pull requests
opened with `GITHUB_TOKEN` do not trigger `pull_request` workflows.

GitHub secrets required for deploy (set on the `production` environment, not the
repository):

- `CLOUDFLARE_API_TOKEN` — account-owned token with Individual Workers Editor on
  `carbonmine-discord` only
- `CLOUDFLARE_ACCOUNT_ID`
- `DEPLOY_TOKEN` — same value as the Worker secret, for post-deploy calls

Worker secrets stay in Cloudflare; the deploy workflow does not write them.

## Knowledge

`knowledge.md` and `src/knowledge-text.js` are generated from the carbonpanel
documentation. `knowledge.md` is the canonical context artifact: it is the
material the bot answers from and the fastest way for a person or agent to see
exactly what the bot knows.

Both files are committed so the Worker deploy is self-contained. The daily
`knowledge-refresh` job keeps them current; to do it by hand:

```bash
CARBONPANEL_ROOT=/path/to/carbonpanel npm run build:knowledge
npm test
npm run deploy          # or let the push to main deploy
```

The build is deterministic: unchanged docs produce byte-identical output, so the
job commits nothing on a quiet day.

## Inference budget

Answers come from Workers AI through the `AI` binding (`AI_MODEL`). The free plan
includes 10,000 neurons per day, so every question reserves its worst-case cost
against `UsageDO` *before* the model is called:

- input tokens are estimated pessimistically (characters ÷ `AI_CHARS_PER_TOKEN`, default 3)
- output is capped at `AI_MAX_OUTPUT_TOKENS`, so the completion cannot exceed its reservation
- `UsageDO` keeps one row per UTC day in SQLite, and the check plus the increment run
  as synchronous statements, so concurrent questions cannot overspend
- if the reservation would cross `AI_DAILY_NEURONS`, the call is skipped and the bot
  answers with the cap notice instead of a model reply

Inspect the counter:

```bash
curl -X POST https://discord.carbonpanel.dev/internal/usage \
  -H "Authorization: Bearer $INTERNAL_TOKEN"
# {"ok":true,"model":"@cf/...","day":"2026-12-01","used":29,"cap":10000,"remaining":9971}
```

At the default model a typical answer costs about 80 neurons, so the daily
allowance is roughly 120 answers. When a reply does report the cap, it is not an
error: the budget is spent and the counter resets at 00:00 UTC.

## Public search budget and activation

Search is unavailable until a bot-dedicated `TAVILY_API_KEY` Worker secret is configured. It uses
only Tavily's fixed basic-search endpoint with `auto_parameters: false` and three results, so each
provider call costs one basic-search credit. No answer generation, raw content, images, page
fetching, redirects, retries, or model calls are enabled. Queries are limited to 300 UTF-8 bytes,
requests to 8 seconds, and streamed responses to 64 KiB.

`UsageDO` reserves each attempt against independent SQLite counters before Tavily is called: 20
calls globally per UTC day (at most 620 in a 31-day month) and 5 per user per day. Failed provider
attempts remain counted. These limits leave headroom within the free Researcher 1,000-credit
monthly allocation; do not enable paid usage. AI neuron usage is separate and unaffected.

Activate with `npx wrangler secret put TAVILY_API_KEY`, then redeploy. The deploy workflow verifies
the production missing-secret gate without making a provider call when the key is absent.

## Jira integration

`/status` and status-aware `/ask` answers can query the internal tracker. The bot never names the
tracker, never shows issue keys or item numbers, and never links to it. Answers are passed through a
sanitizer before they reach Discord.

The tracker URL, cloud ID and project keys are public configuration; the token is a Worker secret.

## License

MPL-2.0. The vendored Discord Gateway Durable Object is MIT; see
`vendor/LICENSE.discord-gateway-cloudflare-do`.
