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

## Tools

The server exposes 67 tools, grouped by job. Each is also described, with every parameter, on the [Tools page](https://docs.moltmentions.dev/mcp/tools).

Access: **Read-only** tools change nothing. **Uses balance** tools start paid work from your prepaid balance. **Saves data** tools write to your workspace. The ChatGPT Ads tools are available when that feature is enabled for the account. Every call needs a signed-in session or an API key sent as a Bearer token.

### Brand profile

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `enrich_brand_kit` | Reads a brand’s website and builds its profile, without saving it. | `domain` (+1 optional) | Uses balance |
| `get_brand_preferences` | Returns a brand’s saved preferences: profile, markets, competitors, personas, topics and engines. | `domain` | Read-only |
| `update_brand_preferences` | Saves a brand’s preferences; send only the fields to change. | `domain` (+21 optional) | Saves data |

### Brands

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `list_brands` | Lists the account’s brands with id, name, domain and creation date. | none (+1 optional) | Read-only |
| `create_brand` | Creates a brand for a website, or returns the existing one for that domain. | `domain`, `name` | Saves data |
| `get_brand` | Returns one brand by its id. | `id` (+1 optional) | Read-only |
| `rename_brand` | Renames a brand; its domain never changes. | `id`, `name` (+1 optional) | Saves data |
| `delete_brand` | Deletes a brand; its domain cannot be used for a new brand in this account. | `id` (+1 optional) | Saves data |
| `get_supported_countries` | Returns every supported country with its name and ISO 3166-1 alpha-2 code. | none | Read-only |

### Prompts and topics

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `list_prompts` | Lists a brand’s saved prompts, with optional filters. | `domain` (+9 optional) | Read-only |
| `get_prompt` | Returns one saved prompt by its id. | `domain`, `id` | Read-only |
| `generate_prompts_for_topics` | Suggests prompts for each topic you send, without saving them. | `domain`, `topics` (+2 optional) | Uses balance |
| `generate_prompts` | Suggests prompts for one topic without saving them. | `domain`, `count`, `topic` (+1 optional) | Uses balance |
| `save_prompts` | Saves the prompts you chose to the brand’s library, each under its topic. | `domain`, `topics` | Saves data |
| `archive_prompt` | Archives a tracked prompt so later runs skip it; its past answers are kept. | `domain`, `id` | Saves data |
| `add_topics` | Adds new topics to a brand without generating prompts. | `domain`, `count` | Uses balance |
| `get_prompt_answers` | Returns the answers the AI engines gave to one prompt, newest first. | `domain`, `id` (+4 optional) | Read-only |
| `get_prompt_metrics` | Returns visibility metrics per prompt and per topic over a date window. | `domain` (+7 optional) | Read-only |
| `get_prompt_metrics_summary` | Returns one overall visibility summary over a date window for the prompts you name. | `domain`, `prompt_ids` (+7 optional) | Read-only |

### Runs and answers

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `start_run` | Asks the brand’s saved prompts on the engines you choose and collects the answers. | `domain`, `engines` (+1 optional) | Uses balance |
| `get_latest_run` | Returns the brand’s most recent run with its status and progress. | `domain` | Read-only |
| `get_run` | Returns one run by its id with its status and progress. | `id` (+1 optional) | Read-only |
| `get_run_results` | Returns the answers of one run: prompt, topic, engine, country, answer text and cited sources. | `id` (+3 optional) | Read-only |

### Cited sources

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `get_cited_domains` | Lists the websites the engines drew on, most-cited first. | `domain` (+7 optional) | Read-only |
| `get_cited_urls` | Lists the pages the engines cited, most-cited first. | `domain` (+8 optional) | Read-only |

### Recommendations and audits

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `generate_content_recommendations` | Generates content recommendations from the gaps in a finished run’s answers. | `domain`, `onsite_count`, `earned_count` | Uses balance |
| `get_content_recommendation_job` | Returns the status of a content recommendation job. | `run_id` (+1 optional) | Read-only |
| `list_content_recommendations` | Lists the content recommendations generated for a brand. | `domain` (+2 optional) | Read-only |
| `start_audit` | Audits the brand’s website for AI visibility and lists what to fix first. | `domain` | Uses balance |
| `list_audits` | Lists a brand’s whole-site audits started with `start_audit`, newest first. | none (+5 optional) | Read-only |
| `get_audit` | Returns one whole-site audit by its id with its status, scores and results. | `id` (+1 optional) | Read-only |
| `get_audit_recommendations` | Returns the prioritised recommendations of one whole-site audit. | `id` (+1 optional) | Read-only |
| `run_crawl_insights` | Checks how well AI crawlers can read the brand’s website. | `domain` | Uses balance |
| `get_crawl_insights` | Returns one crawl check with its score, detected technology and checks. | `id` (+1 optional) | Read-only |
| `list_crawl_insights` | Lists a brand’s earlier crawl checks, newest first. | `domain` | Read-only |
| `run_page_audit` | Audits one page of the brand’s website with content and structured-data checks. | `domain`, `page_url` | Uses balance |
| `get_page_audit` | Returns one page audit with its score and checks. | `id` (+1 optional) | Read-only |
| `list_page_audits` | Lists a brand’s earlier page audits, newest first. | `domain` | Read-only |
| `create_outline_briefs` | Returns a brief for each on-site recommendation you name, to write its outline from. | `domain`, `recommendation_ids` | Uses balance |

### ChatGPT Ads

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `start_chatgpt_ads_run` | Checks the brand’s saved prompts in ChatGPT, in each country you choose, and records the ads shown. | `domain`, `max_cost` (+2 optional) | Uses balance |
| `get_chatgpt_ads_runs` | Lists the brand’s ChatGPT Ads runs, newest first. | `domain` | Read-only |
| `get_chatgpt_ads_run` | Returns one ChatGPT Ads run with its counts and per-prompt results. | `domain`, `id` (+2 optional) | Read-only |
| `get_chatgpt_ads_report` | Returns the ads ChatGPT showed for the brand’s prompts in a date window. | `domain` | Read-only |
| `get_chatgpt_ads_prompt_scorecard` | Returns a win or lose status for each prompt, with ad rates for the brand and its rivals. | `domain` (+7 optional) | Read-only |
| `get_chatgpt_ads_prompt_detail` | Returns one prompt’s ads score, rivals, creatives and the ads shown for it. | `domain`, `id` (+3 optional) | Read-only |
| `get_chatgpt_ads_rivals` | Lists the advertisers that showed ads on the brand’s prompts. | `domain` (+2 optional) | Read-only |
| `get_chatgpt_ads_diagnosis` | Explains why the brand shows few or no ads, with ranked findings. | `domain` | Read-only |

### Keeping results

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `keep_run` | Keeps a run and its answers for 30, 60 or 90 days. | `domain`, `id`, `keep_days` | Uses balance |
| `keep_prompts` | Keeps tracked prompts, by id, for 30, 60 or 90 days so they can run again. | `domain`, `ids`, `keep_days` | Uses balance |
| `keep_content_recommendations` | Keeps all of the brand’s content recommendations for 30, 60 or 90 days. | `domain`, `keep_days` | Uses balance |
| `keep_audit_results` | Keeps crawl insights and page audits, by id, for 30, 60 or 90 days. | `domain`, `ids`, `keep_days` | Uses balance |

### Balance and usage

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `get_wallet_balance` | Returns the prepaid balance, held amount, available credit and this month’s spend and limit. | none | Read-only |
| `get_wallet_ledger` | Returns a page of balance history: charges, refunds and funds added. | none (+1 optional) | Read-only |
| `get_usage` | Returns what the account has spent over a period, grouped as you choose. | none (+3 optional) | Read-only |

### Plan and estimate

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `get_assessment_playbook` | Returns the step-by-step guide your assistant follows for a goal such as an audit or a competitor comparison. | none | Read-only |
| `get_assessment_status` | Shows where a brand stands for an assessment and what is still missing. | `domain` | Read-only |
| `get_cost_estimate` | Estimates what a plan would use from your balance, before anything is charged. | `items` | Read-only |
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
| `send_feedback` | Tells the team about a missing capability, a tool problem or something that worked well. | `type`, `message` | Records feedback |
| `get_more_tools` | Records what was needed when none of the tools can do what you asked. | `request` | Records feedback |

### Connection

| Tool | What it does | Required input | Access |
|---|---|---|---|
| `check_connection` | Confirms the connection works and your sign-in was accepted. | none | Read-only |
| `complete_onboarding` | Finishes setting up a new workspace by saving the company website and the user’s details. | none (+5 optional) | Saves data |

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
