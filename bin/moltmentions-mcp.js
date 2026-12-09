#!/usr/bin/env node
// Stdio wrapper for MoltMentions' hosted MCP server. It runs mcp-remote, which bridges stdio to the
// remote Streamable HTTP endpoint and handles the OAuth sign-in. Extra arguments are passed through,
// for example: npx @moltmentions/mcp-server --header "Authorization: Bearer YOUR_API_KEY"
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const SERVER_URL = "https://mcp.moltmentions.dev/v1/mcp";

const require = createRequire(import.meta.url);
const pkgJsonPath = require.resolve("mcp-remote/package.json");
const pkg = JSON.parse(readFileSync(pkgJsonPath, "utf8"));
const binPath = path.resolve(path.dirname(pkgJsonPath), pkg.bin["mcp-remote"]);

const child = spawn(process.execPath, [binPath, SERVER_URL, ...process.argv.slice(2)], { stdio: "inherit" });
child.on("exit", (code, signal) => process.exit(signal ? 1 : (code ?? 0)));
child.on("error", (err) => {
  console.error(`moltmentions-mcp: could not start mcp-remote: ${err.message}`);
  process.exit(1);
});
