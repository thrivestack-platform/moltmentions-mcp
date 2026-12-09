# MoltMentions MCP server

[![AllMCPs Verified](https://allmcps.com/api/badge/moltmentions)](https://allmcps.com/mcp/moltmentions?verify=df1e7b3f-0d8c-4563-99d1-edf9bb1a0386)

[MoltMentions](https://moltmentions.dev) shows how AI engines answer questions about your brand. This MCP server lets Claude, Cursor, VS Code and other MCP-compatible tools work with it: build a brand profile, write the prompts your buyers ask, run them on AI engines, read how the engines answer and which sites they cite, and turn the gaps into content recommendations and site-audit fixes.

The server is hosted. You add one URL to your AI tool and sign in once.

| | |
|---|---|
| **Server URL** | `https://mcp.moltmentions.dev/v1/mcp` |
| **Transport** | Streamable HTTP (remote) |
| **Authentication** | OAuth 2.1 (recommended), or an API key sent as `Authorization: Bearer` |
| **Docs** | https://docs.moltmentions.dev/mcp/introduction |
| **Registry name** | `dev.moltmentions/mcp` |
| **Support** | support@moltmentions.dev |

## What you can do

| Goal | Example tools |
|---|---|
| Build the brand profile | `enrich_brand_kit`, `get_brand_preferences`, `update_brand_preferences` |
| Write prompts | `generate_prompts`, `generate_prompts_for_topics`, `add_prompts`, `add_topics` |
| Run them on AI engines | `start_run`, `get_run` (ChatGPT, Google AI Overview, Gemini, Google AI Mode, Bing AI Mode, Meta AI, Google Search, Bing Search, Google News) |
| Read the answers | `get_run_results`, `get_prompt_answers`, `get_prompt_metrics`, `get_cited_domains` |
| Get recommendations | `generate_content_recommendations`, `start_audit`, `get_audit_recommendations` |
| Plan and report | `get_cost_estimate`, `get_assessment_playbook`, `get_report_template` |
| Track your balance | `get_wallet_balance`, `get_wallet_ledger`, `get_usage` |

Every tool, with its parameters, is on the [Tools page](https://docs.moltmentions.dev/mcp/tools).

Pricing is pay-as-you-go from a prepaid balance, with a free starter balance for new accounts. Ask for a cost estimate before you run anything.

## Connect

### Claude

Add a custom connector in Claude's connector settings and paste the server URL. Claude handles the sign-in.

### Claude Code

```bash
claude mcp add --transport http moltmentions https://mcp.moltmentions.dev/v1/mcp
```

### Cursor, VS Code and other clients with OAuth support

```json
{
  "mcpServers": {
    "moltmentions": {
      "url": "https://mcp.moltmentions.dev/v1/mcp"
    }
  }
}
```

### Clients without OAuth support (for example Windsurf, Gemini CLI)

Create an API key in your MoltMentions account and send it as a header:

```json
{
  "mcpServers": {
    "moltmentions": {
      "url": "https://mcp.moltmentions.dev/v1/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

Treat the key like a password. It works only for the brand it was created for.

### Stdio-only clients

```bash
npx -y @moltmentions/mcp-server
```

This runs a small wrapper that connects to the hosted server and handles the OAuth sign-in. To use an API key instead:

```bash
npx -y @moltmentions/mcp-server --header "Authorization: Bearer YOUR_API_KEY"
```

Step-by-step guides for each client are in the [setup guide](https://docs.moltmentions.dev/mcp/setup).

## About this repository

This repository holds the public listing for the hosted MoltMentions MCP server: the registry metadata (`server.json`) and the npm stdio wrapper. The server itself is not open source.

## License

[MIT](LICENSE)
