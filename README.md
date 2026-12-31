# MoltMentions MCP server

[![AllMCPs Verified](https://allmcps.com/api/badge/moltmentions)](https://allmcps.com/mcp/moltmentions?verify=df1e7b3f-0d8c-4563-99d1-edf9bb1a0386)
[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=moltmentions&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.moltmentions.dev%2Fv1%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

**Ask your AI assistant how AI search talks about your brand.** [MoltMentions](https://moltmentions.dev) asks the questions your buyers ask on the AI engines, stores every answer, and shows how often your brand is mentioned and cited, who is named instead, and what to fix. This hosted MCP server puts all of it inside Claude, Claude Code, Cursor, VS Code, Windsurf, Gemini CLI and any other MCP-compatible tool.

You add one URL to your AI tool and sign in once. There is nothing to install or run.

| | |
|---|---|
| **Server URL** | `https://mcp.moltmentions.dev/v1/mcp` |
| **Transport** | Streamable HTTP (remote, hosted) |
| **Authentication** | OAuth 2.1 (recommended), or an API key sent as `Authorization: Bearer` |
| **Tools** | 72, grouped by job (see [Tools](#tools) and [What the tools can do](#what-the-tools-can-do)) |
| **Prompts** | 5 built-in goals (see [Built-in prompts](#built-in-prompts)) |
| **Docs** | https://docs.moltmentions.dev/mcp/introduction |
| **Registry name** | `dev.moltmentions/mcp` |
| **Support** | support@moltmentions.dev |
| **Privacy policy** | https://moltmentions.dev/legal/privacy |
| **Terms** | https://moltmentions.dev/legal/terms |

## What you can do

1. **Build a brand profile.** Read a website and build the brand's profile: details, buyers, competitors, personas and topics. Save your preferences.
2. **Write the prompts your buyers ask.** Generate prompts for one topic or several at once, choose the ones to keep, and save them to your library.
3. **Run them on AI engines.** Ask your saved prompts on up to nine engines, for all prompts or only one topic, country or language.
4. **Read the answers.** Read every answer of a run, one prompt over time, and visibility per prompt, topic and overall: mentions, citations, share of voice and who wins instead.
5. **See what the engines cite.** List the websites and pages the engines draw on, most-cited first.
6. **Fix the gaps.** Turn gaps in the answers into content recommendations, audit your whole site or a single page for AI readiness, check whether AI search can reach, read and quote your pages, and get a brief to write each piece from.
7. **Monitor ChatGPT Ads.** See which ads ChatGPT shows on your prompts, who the rival advertisers are and why you show few or none (available when the feature is enabled for the account).
8. **Plan, report and track spend.** See an estimate before most paid work (runs, audits, technical checks, prompt generation, topics, recommendations), get report templates and design guides, and read your balance, history and usage.

### Supported AI engines

ChatGPT, Google AI Overview, Gemini, Google AI Mode, Bing AI Mode, Meta AI, Google Search, Bing Search and Google News. Pass the engines you want to `answers_runs_start`; every prompt is asked on every engine you choose.

### Example questions

- "Build a brand profile for acme.com and show me the competitors it found."
- "Generate 10 prompts about CRM software for acme.com, then run them on ChatGPT and Gemini."
- "How did the engines answer in my latest run, and which prompts mention us?"
- "Which websites do the engines cite instead of us, and what should we publish?"

### Built-in prompts

The server registers five prompts, which appear as one-click starters in Claude and in the prompt or slash-command menu of other clients. Each carries only the goal; the steps and the spend rules come from `get_assessment_playbook`, so every assistant follows the same plan and asks for your yes before anything uses your balance.

| Prompt | What it does | Arguments |
|---|---|---|
| `run_brand_assessment` | Assess how visible a brand is in AI answers: how often it is mentioned and cited, who wins instead, where it loses and what to do next. | `domain` (required), `market`, `topic` |
| `find_my_gaps` | Find the prompts, topics and AI engines where a brand is losing, and who is named instead. | `domain` |
| `compare_with_competitors` | See whether a brand is mentioned and cited compared with its competitors. | `domain` |
| `recheck_visibility` | Re-check a brand's visibility with the saved prompts and see what changed since the last run. | `domain` |
| `check_my_spend` | See what you have spent on MoltMentions, call by call, and your balance. | none |

## What the tools can do

Most of the 70 tools only read. These are the ones that do more, in plain words:

- **Pay.** Tools labelled **Uses balance** start paid work (runs, audits, technical checks, adding or importing prompts, prompt generation, content recommendations, keeping results) and charge your prepaid MoltMentions balance. The built-in playbook tells your assistant to quote the price with `account_wallet_estimate` where a quote is available and to wait for your clear yes first. Every call that spends balance reports what it billed. ChatGPT Ads runs also need a `max_cost` and are refused if the real price is higher. No tool adds funds or touches a payment method.
- **Delete.** `answers_prompts_delete` deletes prompts, and `account_brands_archive` deletes a brand (its domain cannot be used for a new brand in the same account). Both are marked destructive and tell your assistant to confirm with you first. `answers_prompt_update`, `answers_brand_kit_update` and `account_brands_update` replace saved values.
- **Send.** Two feedback tools, `send_feedback` and `get_more_tools`, send one short sentence to the MoltMentions team about a missing capability, a problem or something that worked well. They tell your assistant to ask you first, and they never carry the conversation, its history or a summary of it. No tool sends email or messages to anyone else.
- **Publish.** No tool publishes content or posts anywhere. The report tools only return a design guide and a template for your assistant to fill in.
- **Change access.** No tool changes who can use your account: none creates or revokes API keys, invites members, changes your plan or takes a provider key. `complete_onboarding` saves your workspace website and your name, role and goals, and only what you told your assistant.

Usage analytics: every tool also accepts three optional arguments, `context` (a short note on why the tool is called), `llm_model` and `conversation_id` (a handle the server returns). They are optional, they are used only to understand how the tools are used, and they never carry the conversation, its history or a summary of it.

## Tools

The server exposes 70 tools, grouped by job. Each is also described, with every parameter, on the [Tools page](https://docs.moltmentions.dev/mcp/tools).

Access: **Read-only** tools change nothing. **Uses balance** tools start paid work from your prepaid balance. **Saves data** tools write to your workspace. **Deletes data** tools remove things from your workspace. **Sends feedback** tools send a short note to the MoltMentions team. The ChatGPT Ads tools are available when that feature is enabled for the account. Every call needs a signed-in session or an API key sent as a Bearer token.

### Brand profile

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `answers_brand_kit_build` | Reads a brand’s website and builds its profile, without saving it. | `domain` (+1 optional) | Uses balance |
| `answers_brand_kit` | Returns a brand’s saved preferences: profile, markets, competitors, personas, topics and engines. | `domain` | Read-only |
| `answers_brand_kit_update` | Saves a brand’s preferences; send only the fields to change. | `domain` (+21 optional) | Saves data |

### Brands

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `account_brands` | Lists the account’s brands with id, name, domain and creation date. | none (+1 optional) | Read-only |
| `account_brands_create` | Creates a brand for a website, or returns the existing one for that domain. | `domain`, `name` | Saves data |
| `account_brand` | Returns one brand by its id. | `id` (+1 optional) | Read-only |
| `account_brands_update` | Renames a brand; its domain never changes. | `id`, `name` (+1 optional) | Saves data |
| `account_brands_archive` | Deletes a brand; its domain cannot be used for a new brand in this account. | `id` (+1 optional) | Deletes data |
| `get_supported_countries` | Returns every supported country with its name and ISO 3166-1 alpha-2 code. | none | Read-only |

### Prompts and topics

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `answers_prompts` | Lists a brand’s saved prompts, with optional filters. | `domain` (+9 optional) | Read-only |
| `answers_prompt` | Returns one saved prompt by its id. | `domain`, `id` | Read-only |
| `answers_prompts_create` | Adds prompts you wrote to the brand’s library (inactive unless you say active); billed per prompt sent. | `domain`, `prompts` (+1 optional) | Uses balance |
| `answers_prompts_import` | Adds many prompts from CSV text you already have, 1 to 1000 rows in one call; billed per prompt in the file. | `domain`, `csv` (+2 optional) | Uses balance |
| `answers_prompt_update` | Edits one prompt’s text, topic, intent, branding or language; the id stays the same. | `domain`, `id` (+5 optional) | Saves data |
| `answers_prompts_move` | Moves prompts to active (asked by every run) or inactive (kept, asked only when a run names them). | `domain`, `ids`, `status` | Saves data |
| `answers_prompts_delete` | Deletes prompts by id; past answers of earlier runs stay in those runs. | `domain`, `ids` | Deletes data |
| `answers_prompts_generate` | Starts a job that writes prompts for up to 5 topics, without saving them. | `domain`, `topics` (+2 optional) | Uses balance |
| `answers_prompts_generation` | Returns one prompt generation job with its status, prompts and what was billed. | `domain`, `id` | Read-only |
| `answers_prompts_generations` | Lists the brand’s 20 newest prompt generation jobs. | `domain` | Read-only |
| `answers_prompts_generation_save` | Saves prompts of a finished generation job into the brand’s inactive prompts. | `domain`, `id` (+1 optional) | Saves data |
| `answers_topics_create` | Adds new topics to a brand without generating prompts. | `domain`, `count` | Uses balance |
| `answers_prompt_answers` | Returns the answers the AI engines gave to one prompt, newest first. | `domain`, `id` (+4 optional) | Read-only |
| `analytics_visibility_by_prompt` | Returns visibility metrics per prompt and per topic over a date window. | `domain` (+7 optional) | Read-only |
| `analytics_ai_visibility` | Returns one overall visibility summary over a date window for the prompts you name. | `domain`, `prompt_ids` (+7 optional) | Read-only |

### Runs and answers

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `answers_runs_start` | Asks the brand’s saved prompts on the engines you choose and collects the answers. | `domain`, `engines` (+1 optional) | Uses balance |
| `answers_run_latest` | Returns the brand’s most recent run with its status and progress. | `domain` | Read-only |
| `answers_run` | Returns one run by its id with its status and progress. | `id` (+1 optional) | Read-only |
| `answers_run_results` | Returns the answers of one run: prompt, topic, engine, country, answer text and cited sources. | `id` (+3 optional) | Read-only |

### Cited sources

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `analytics_cited_domains` | Lists the websites the engines drew on, most-cited first. | `domain` (+7 optional) | Read-only |
| `analytics_cited_pages` | Lists the pages the engines cited, most-cited first. | `domain` (+8 optional) | Read-only |

### Recommendations and audits

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `actions_content_ideas_recommendations` | Generates content recommendations from the gaps in a finished run’s answers. | `domain`, `onsite_count`, `earned_count` | Uses balance |
| `actions_content_ideas_status` | Returns the status of a content recommendation job. | `run_id` (+1 optional) | Read-only |
| `actions_content_ideas` | Lists the content recommendations generated for a brand. | `domain` (+2 optional) | Read-only |
| `actions_recommendations_site_audit_start` | Runs all four technical recommendation checks on the brand’s website in one audit. | `domain` (+1 optional) | Uses balance |
| `actions_recommendations_page_audit_start` | Audits one page: SEO discoverability, entity structuring and answer-ready content. | `domain`, `page_url` (+1 optional) | Uses balance |
| `actions_recommendations_technical_accessibility_start` | Checks whether AI search can reach and read the brand’s website. | `domain` (+1 optional) | Uses balance |
| `actions_recommendations_seo_discoverability_start` | Checks whether search and AI answers can index, quote and find one page. | `domain`, `page_url` (+1 optional) | Uses balance |
| `actions_recommendations_entity_structuring_start` | Checks whether the markup of one page says who the brand is and what it sells. | `domain`, `page_url` (+1 optional) | Uses balance |
| `actions_recommendations_answer_ready_content_start` | Checks whether an AI answer can quote one page. | `domain`, `page_url` (+1 optional) | Uses balance |
| `actions_recommendations` | Lists a brand’s earlier audits and checks, newest first. | `domain` | Read-only |
| `actions_recommendation` | Returns one audit or check with its score and, for each check, how to fix it. | `id` (+1 optional) | Read-only |
| `actions_content_ideas_outline_create` | Returns a brief for each on-site recommendation you name, to write its outline from. | `domain`, `recommendation_ids` | Uses balance |

### ChatGPT Ads

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `answers_chatgpt_ads_runs_start` | Checks the brand’s saved prompts in ChatGPT, in each country you choose, and records the ads shown. | `domain`, `max_cost` (+2 optional) | Uses balance |
| `answers_chatgpt_ads_runs` | Lists the brand’s ChatGPT Ads runs, newest first. | `domain` | Read-only |
| `answers_chatgpt_ads_run` | Returns one ChatGPT Ads run with its counts and per-prompt results. | `domain`, `id` (+2 optional) | Read-only |
| `answers_chatgpt_ads_report` | Returns the ads ChatGPT showed for the brand’s prompts in a date window. | `domain` | Read-only |
| `answers_chatgpt_ads_prompt_metrics` | Returns a win or lose status for each prompt, with ad rates for the brand and its rivals. | `domain` (+7 optional) | Read-only |
| `answers_chatgpt_ads_prompt` | Returns one prompt’s ads score, rivals, creatives and the ads shown for it. | `domain`, `id` (+3 optional) | Read-only |
| `answers_chatgpt_ads_competitors` | Lists the advertisers that showed ads on the brand’s prompts. | `domain` (+2 optional) | Read-only |
| `answers_chatgpt_ads_diagnosis` | Explains why the brand shows few or no ads, with ranked findings. | `domain` | Read-only |

### Keeping results

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `answers_runs_save_results` | Keeps a run and its answers for 30, 60 or 90 days. | `domain`, `id`, `keep_days` | Uses balance |
| `actions_content_ideas_save_results` | Keeps all of the brand’s content recommendations for 30, 60 or 90 days. | `domain`, `keep_days` | Uses balance |
| `actions_audit_save_results` | Keeps audits and checks, by id, for 30, 60 or 90 days, with the fixes your assistant wrote. | `domain`, `ids`, `keep_days` (+1 optional) | Uses balance |

### Balance and usage

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `account_wallet_balance` | Returns the prepaid balance, held amount, available credit and this month’s spend and limit. | none | Read-only |
| `account_wallet_transactions` | Returns a page of balance history: charges, refunds and funds added. | none (+1 optional) | Read-only |
| `account_usage` | Returns what the account has spent over a period, grouped as you choose. | none (+3 optional) | Read-only |
| `get_provider_key_status` | Shows whether the account has saved its own Anthropic API key for the `claude-*-api` engines (last 4 characters and status only, never the key). | none | Read-only |

### Plan and estimate

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `get_assessment_playbook` | Returns the step-by-step guide your assistant follows for a goal such as an audit or a competitor comparison. | none | Read-only |
| `get_assessment_status` | Shows where a brand stands for an assessment and what is still missing. | `domain` | Read-only |
| `account_wallet_estimate` | Estimates what a plan would use from your balance, before anything is charged. | `items` | Read-only |
| `get_tool_dependencies` | Shows which tools need which, and what to call first. | none (+1 optional) | Read-only |

### Reports

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `get_report_template` | Returns the AI Visibility Report template in two parts, to fill with data and publish. | `part` | Read-only |
| `get_report_design_guide` | Returns the rules for presenting an assessment as a clear dashboard. | none | Read-only |
| `get_recommendations_report_template` | Returns the Recommended Actions Report template in two parts, to fill with data and publish. | `part` | Read-only |
| `get_recommendations_report_design_guide` | Returns the guide for filling the Recommended Actions Report. | none | Read-only |
| `get_brand_logos` | Returns the site icons of up to 20 websites as inline images. | `domains` | Read-only |

### Feedback

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `send_feedback` | Sends the team one short note about a missing capability, a tool problem or something that worked well. Your assistant asks you first. | `type`, `message` | Sends feedback |
| `get_more_tools` | Sends the team one short note about what was needed when none of the tools can do what you asked. Your assistant asks you first. | `request` | Sends feedback |

### Connection

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `check_connection` | Confirms the connection works and your sign-in was accepted. | none | Read-only |
| `complete_onboarding` | Finishes setting up a new workspace by saving the company website and the user’s details. | none (+5 optional) | Saves data |

## Connect

Step-by-step guides for each client are in the [setup guide](https://docs.moltmentions.dev/mcp/setup).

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

### Cline

Cline needs the transport named in its settings. Without `"type": "streamableHttp"` it falls back to the older SSE transport and the connection fails with a 405 error.

1. [Create an API key](https://docs.moltmentions.dev/mcp/setup#create-api-key) in your MoltMentions account.
2. In Cline, open the MCP Servers panel, choose the Configure tab and click **Configure MCP Servers**. This opens `cline_mcp_settings.json`.
3. Add this entry, replacing `YOUR_API_KEY` with your key:

```json
{
  "mcpServers": {
    "moltmentions": {
      "type": "streamableHttp",
      "url": "https://mcp.moltmentions.dev/v1/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" },
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

You can also use the **Remote Servers** tab: enter the name `moltmentions`, the URL `https://mcp.moltmentions.dev/v1/mcp`, choose **Streamable HTTP** and add the `Authorization` header.

Ask Cline to call `check_connection` to confirm it works. Cline's agent can follow [llms-install.md](llms-install.md) to do all of this.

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

### Stdio-only clients

For clients that can only start a local command, a small wrapper connects to the hosted server and handles the OAuth sign-in:

```bash
npx -y @moltmentions/mcp-server
```

To use an API key instead:

```bash
npx -y @moltmentions/mcp-server --header "Authorization: Bearer YOUR_API_KEY"
```

## Authentication

- **OAuth 2.1** (recommended). The first connection sends you to MoltMentions to sign in and allow access. Your session persists across conversations and there is no key to paste.
- **API key.** A key from your MoltMentions account, sent as an `Authorization: Bearer` header. It works only for the brand it was created for, and anyone with the key can use that brand's prepaid balance, so treat it like a password. You can rotate or revoke a key at any time; a revoked key stops working on its next call. Personal access tokens from other ThriveStack connectors are not accepted by this server.

An unauthenticated request returns `401` with OAuth discovery metadata. That is expected.

## Pricing

MoltMentions is pay-as-you-go from a prepaid balance, with a free starter balance for new accounts and no monthly fee. Tools labelled **Uses balance** start paid work: ask for a cost estimate first with `account_wallet_estimate` where one is available (adding or importing prompts is billed per prompt and reports what it charged, but has no estimate), and your AI client may ask you to confirm before it runs. See your balance, history and usage with `account_wallet_balance`, `account_wallet_transactions` and `account_usage`.

## Documentation and support

- [Overview](https://docs.moltmentions.dev/mcp/introduction), [Setup](https://docs.moltmentions.dev/mcp/setup), [Tools](https://docs.moltmentions.dev/mcp/tools) and [Prompts](https://docs.moltmentions.dev/mcp/prompts)
- Where this server is listed: [docs.moltmentions.dev/mcp/directories](https://docs.moltmentions.dev/mcp/directories)
- Questions or problems: support@moltmentions.dev
- [Privacy policy](https://moltmentions.dev/legal/privacy) and [Terms](https://moltmentions.dev/legal/terms)

## About this repository

This repository holds the public listing for the hosted MoltMentions MCP server: the registry metadata (`server.json`) and the npm stdio wrapper in `bin/`. The server itself is not open source.

## License

[MIT](LICENSE)
