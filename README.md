# AIsh.li Integrations, Examples & Agent Skills

Starter embed examples, REST/SSE API snippets, and AI coding agent skills for **[AIsh.li](https://aish.li)** — deploy conversational AI assistants, customer support chat widgets, and JSON Schema conversational forms on any website or application.

Helpful platform links:

- [AIsh.li Platform](https://aish.li)
- [Integrations & Examples Docs](https://aish.li/en/docs/integrations)
- [Interactive REST API Docs (OpenAPI)](https://aish.li/en/docs/api)
- [Domain Solutions](https://aish.li/en/solutions)
- [Multimodal Gemini Token Cost Calculator](https://aish.li/en/cost/tokens)
- [LLM Discovery Index (`llms.txt`)](https://aish.li/llms.txt)

## 2-Line HTML Chat Widget Quickstart

Embed an interactive AI chat assistant into any HTML page, static site, or CMS (WordPress, Webflow, Shopify) with two standard HTML tags:

```html
<script type="module" src="https://widget.aish.li/widget.js" async></script>
<ai-chat agent="your-account/your-agent"></ai-chat>
```

Before deploying to production, whitelist your site origin under [Widget Sites](https://aish.li/en/keys/widgets) and mark the target agent as **Public** in the [Agents Directory](https://aish.li/en/agents).

### Supported `<ai-chat>` Attributes

| Attribute | Description                                                                                                                                                        |
| :-------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `agent`   | Required. Identifier of the public agent (for example `demo/restaurant` or `your-account/your-agent`).                                                             |
| `open`    | Opens the chat widget immediately on page load instead of starting minimized.                                                                                      |
| `max`     | Starts the widget maximized (or allows fullscreen toggle expansion).                                                                                               |
| `dock`    | Docks the expanded widget as a full-height right-hand side panel on desktop screens (`>= 1024px`), shifting page content left instead of overlapping.              |
| `theme`   | Optional. Color theme: `auto` (default, follows visitor OS `prefers-color-scheme`), `light`, or `dark`.                                                            |

## Official Packages & Plugins

- **React / Next.js ([`@aish-li/react` on npm](https://www.npmjs.com/package/@aish-li/react))**: `npm install @aish-li/react` — SSR-safe wrapper with full JSX types (source in [`packages/react`](packages/react)).
- **WordPress Plugin**: [AI Chat Widget & Forms by AIsh.li](https://github.com/aish-li/ai-chat-widget-forms-wordpress-plugin) — settings page, sitewide footer embed, and `[aishli_chat]` shortcode (`GPL-2.0-or-later`).

## Repository Contents

- [`packages/react/`](packages/react/) — Publishable `@aish-li/react` npm package (ESM, CJS, TypeScript types, unit tests).
- [`examples/html/index.html`](examples/html/index.html) — Minimal static HTML5 page embedding `<ai-chat agent="demo/restaurant" dock open>`.
- [`examples/react/AiChatWidget.tsx`](examples/react/AiChatWidget.tsx) — TypeScript React wrapper component with `<ai-chat>` JSX typing and idempotent script loading.
- [`examples/api/stream-response.mjs`](examples/api/stream-response.mjs) — Zero-dependency Node.js 20+ ESM example streaming OpenResponses SSE output from `POST https://api.aish.li/v1/responses`.
- [`examples/api/conversational-form.sh`](examples/api/conversational-form.sh) — `curl` + `jq` walkthrough of multi-turn progressive validation via `POST https://api.aish.li/v1/form`.
- [`skills/aish-li/SKILL.md`](skills/aish-li/SKILL.md) — Agent Skill teaching AI coding assistants how to embed `<ai-chat>` and call the AIsh.li REST APIs accurately.

## Using the AI Coding Agent Skill

You can install or copy [`skills/aish-li/SKILL.md`](skills/aish-li/SKILL.md) into your workspace skills directory (such as `.github/skills/aish-li/SKILL.md`, `.claude/skills/aish-li/SKILL.md`, or `.agents/skills/aish-li/SKILL.md`) so GitHub Copilot, Claude Code, Cursor, or Antigravity can wire up `<ai-chat>` embeds, OpenResponses streaming, and JSON Schema conversational forms automatically.
