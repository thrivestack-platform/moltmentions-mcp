# Install MoltMentions MCP in Cline

MoltMentions is a hosted MCP server. Nothing is cloned, built or run locally, and no environment variables are needed. You add one settings entry that points at the hosted URL.

- Server URL: `https://mcp.moltmentions.dev/v1/mcp`
- Transport: Streamable HTTP. The settings entry must say `"type": "streamableHttp"`, or Cline falls back to SSE and fails with a 405 error.
- Authentication: an API key sent as `Authorization: Bearer`.

## Steps

1. Ask the user to create an API key in their MoltMentions account: https://docs.moltmentions.dev/mcp/setup#create-api-key. Do not ask the user to paste the key into the chat. Tell them to put it into the settings file themselves, in place of `YOUR_API_KEY`.
2. Open `cline_mcp_settings.json` (MCP Servers panel, Configure tab, Configure MCP Servers) and add this entry under `mcpServers`, keeping any servers already there:

```json
"moltmentions": {
  "type": "streamableHttp",
  "url": "https://mcp.moltmentions.dev/v1/mcp",
  "headers": { "Authorization": "Bearer YOUR_API_KEY" },
  "disabled": false,
  "autoApprove": []
}
```

3. Leave `autoApprove` empty. Some tools start paid work and use the account balance.
4. Check the connection by calling the read-only tool `check_connection`. It should return a success result for the user's account.

## Local alternative (stdio)

If remote servers are not available in the user's Cline version, use the npm package, which connects to the same hosted server:

```json
"moltmentions": {
  "command": "npx",
  "args": ["-y", "@moltmentions/mcp-server", "--header", "Authorization: Bearer YOUR_API_KEY"],
  "disabled": false,
  "autoApprove": []
}
```

## Before spending balance

Tools labelled "Uses balance" start paid work. Call `account_wallet_estimate` first, show the user the estimate and wait for a yes before running anything that spends. Reading data, such as visibility reports and past answers, does not spend balance.

## Troubleshooting

- 405 error: `"type": "streamableHttp"` is missing or misspelled (it is camelCase, no hyphen).
- 401 error: the key is missing, wrong, or belongs to another brand. A key works only for the brand it was created for.
- Anything else: support@moltmentions.dev. Privacy policy: https://moltmentions.dev/legal/privacy.
