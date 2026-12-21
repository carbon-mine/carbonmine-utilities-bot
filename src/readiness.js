// Non-invasive production readiness for the deploy workflow.
//
// It only inspects configuration: it never calls Discord, Workers AI, Tavily,
// Jira, KV, or a Durable Object, so it is safe to run on every deploy and
// costs no provider credit or neuron.

const REQUIRED_BINDINGS = [
  'AI',
  'DISCORD_GATEWAY',
  'AI_USAGE',
  'RELEASE_ANNOUNCEMENTS',
  'HISTORY',
];

const REQUIRED_SECRETS = [
  'DISCORD_BOT_TOKEN',
  'GATEWAY_SECRET',
  'DEPLOY_TOKEN',
  'INTERNAL_TOKEN',
];

export function readinessReport(env) {
  const bindings = Object.fromEntries(
    REQUIRED_BINDINGS.map((name) => [name, Boolean(env[name])]),
  );
  const secrets = {
    discordBotToken: Boolean(env.DISCORD_BOT_TOKEN),
    gatewaySecret: Boolean(env.GATEWAY_SECRET),
    deployToken: Boolean(env.DEPLOY_TOKEN),
    operatorToken: Boolean(env.INTERNAL_TOKEN),
    tavily: Boolean(env.TAVILY_API_KEY),
    jira: Boolean(env.JIRA_USERNAME && env.JIRA_API_TOKEN),
  };
  const missing = [
    ...REQUIRED_BINDINGS.filter((name) => !bindings[name]).map((name) => `binding:${name}`),
    ...REQUIRED_SECRETS.filter((name) => !env[name]).map((name) => `secret:${name}`),
  ];
  return {
    ok: missing.length === 0,
    worker: 'carbonmine-discord',
    bindings,
    secrets,
    missing,
    // Optional providers are reported, never called.
    search: { configured: secrets.tavily, providerCalls: 0 },
    jira: { configured: secrets.jira, providerCalls: 0 },
  };
}
