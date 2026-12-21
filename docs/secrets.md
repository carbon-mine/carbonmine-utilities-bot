# Secrets

No secret is committed to this repository. `wrangler.toml` contains public values only.

## Cloudflare Worker secrets

| Secret | Purpose | Set with |
| --- | --- | --- |
| `DISCORD_BOT_TOKEN` | Bot token for gateway connect and replies | `npx wrangler secret put DISCORD_BOT_TOKEN` |
| `GATEWAY_SECRET` | Gateway webhook authentication | `npx wrangler secret put GATEWAY_SECRET` |
| `DEPLOY_TOKEN` | Deploy-only bearer for command registration, gateway connect/status and readiness | `npx wrangler secret put DEPLOY_TOKEN` |
| `INTERNAL_TOKEN` | Operator-only bearer for usage, search smoke, ask and release-status routes | `npx wrangler secret put INTERNAL_TOKEN` |
| `TAVILY_API_KEY` | Bot-dedicated Tavily Researcher key for public search | `npx wrangler secret put TAVILY_API_KEY` |
| `JIRA_USERNAME` | Atlassian account email | `npx wrangler secret put JIRA_USERNAME` |
| `JIRA_API_TOKEN` | Scoped Jira token | `npx wrangler secret put JIRA_API_TOKEN` |

`DEPLOY_TOKEN` and `INTERNAL_TOKEN` are deliberately separate. The deploy token
is also stored in the GitHub `production` environment so automation can call
deploy-only routes; the operator token is never stored in GitHub. Every route
check fails closed when its token is unset.

Workers AI needs no secret: it is reached through the `AI` binding on the same
account, and spending is capped by `UsageDO` against the 10,000 neuron daily
allowance. The retired `OPENROUTER_API_KEY` and `POLLINATIONS_TOKEN` secrets are
no longer read; delete them with `npx wrangler secret delete <name>`.

Public search is gated off until `TAVILY_API_KEY` is present. Use only a key dedicated to this bot
on Tavily's free Researcher plan; do not enable paid usage or reuse another project's credential.
The Worker independently limits basic search to 20 calls per UTC day and 5 per user per day.

## GitHub Actions secrets

All deploy secrets belong to the `production` environment, not the repository:

| Secret | Purpose |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Account-owned token with Individual Workers Editor on `carbonmine-discord` only |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| `DEPLOY_TOKEN` | Post-deploy command registration, gateway reconnect/status and readiness |

There is no `INTERNAL_TOKEN` in GitHub: operator routes are not part of a deploy.
Repository-level copies of these secrets must be deleted after the cutover so the
environment is the only source.

## Cloudflare credential

Create an **account-owned** API token in the Cloudflare dashboard, scoped to the
existing Worker `carbonmine-discord` with the **Individual Workers Editor** role.
Do not add zone permissions and do not use the interactive `wrangler login`
OAuth token for CI. The account owner must create the token in the GUI; OAuth
token issuance can return HTTP 403 for non-owners.

Per [Cloudflare's Workers roles documentation](https://developers.cloudflare.com/workers/authorization/workers/),
`Editor` on an existing Worker is enough to deploy it and to manage its secrets.
Custom Domains do not support per-Worker roles yet, which is why the deploy
workflow uploads and promotes a version (`wrangler versions upload` then
`wrangler versions deploy`) instead of running `wrangler deploy`: promoting a
version does not reconcile routes, custom domains or cron triggers, so no zone
access is needed and no zone setting is edited.

If a change actually touches triggers or Durable Object migrations, `wrangler
deploy` (or `wrangler triggers deploy`) is required and needs the broader,
reviewed credential plus `Workers Routes Write` on the zone. Do that only in an
approved maintenance window, never from the routine deploy workflow.

## Rotation

- Rotate `DEPLOY_TOKEN` in Cloudflare and in the `production` environment together,
  in one approved window. There is no dual-token overlap: a deploy that runs
  between the two updates will fail its post-deploy checks (the Worker deployment
  itself still succeeds), and can be re-run afterwards.
- Rotate `INTERNAL_TOKEN` in Cloudflare only, then update each operator's local
  store. It is not a GitHub secret.
- Rotate `CLOUDFLARE_API_TOKEN` by creating the replacement, verifying a deploy,
  then revoking the old token at Cloudflare.
- Rotate bot/Jira secrets in Cloudflare and redeploy if the code requires it.
- Rotate `GATEWAY_SECRET` and call `/connect`.
- Revoke old tokens at the provider after the new values are live.

## Public configuration

`wrangler.toml` intentionally contains:

- Discord application ID and public key
- Jira base URL, cloud ID and project keys
- Guild ID
- KV namespace ID
- Custom domain and cron

These do not grant access. The Jira token is a Worker secret.
