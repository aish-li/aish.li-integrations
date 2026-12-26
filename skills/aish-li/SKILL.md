---
name: aish-li
description: Embed AIsh.li <ai-chat> web components, configure JSON Schema conversational forms, and integrate the OpenResponses streaming REST API (api.aish.li).
---

# AIsh.li Integration Skill

Use this skill when adding an embeddable AI chat widget, streaming AI agent responses, or progressive JSON Schema conversational forms powered by [AIsh.li](https://aish.li).

## 1. When to Use

- Embedding a customer support, lead intake, or domain assistant chat widget in HTML, React, Next.js, Vue, Astro, WordPress, or Shopify using `<ai-chat>`.
- Calling the OpenResponses-compatible streaming endpoint (`POST https://api.aish.li/v1/responses`) from backend or CLI tools.
- Capturing structured JSON payloads through multi-turn dialogue (`POST https://api.aish.li/v1/form`).

## 2. Embedding the `<ai-chat>` Web Component

`<ai-chat>` is a framework-agnostic Web Component served from `https://widget.aish.li/widget.js`. Embedded widgets run in a sandboxed iframe without Google Analytics, advertising pixels, or session replay cookies.

### Static HTML / CMS (WordPress, Webflow, Shopify)

```html
<script type="module" src="https://widget.aish.li/widget.js" async></script>
<ai-chat agent="your-account/your-agent"></ai-chat>
```

### Supported HTML Attributes

- `agent` (required): Public agent identifier (e.g. `demo/restaurant`, `demo/transport`, or `your-account/your-agent`).
- `open`: Opens the widget immediately on page load instead of starting minimized.
- `max`: Starts maximized or enables fullscreen toggle expansion.
- `dock`: Docks the expanded widget as a full-height right-hand side panel on desktop screens (`>= 1024px`), shifting page content left instead of overlapping.
- `page-context`: Controls whether the widget shares the visitor's sanitized current page URL (`origin + pathname` only — query strings `?…` and hash fragments `#…` are stripped client- and server-side). Enabled by default; set `page-context="off"` to disable on sensitive pages. Agents with `http-text` or `http-get` can fetch publicly accessible pages only (never login-gated pages).
- `theme`: Color theme for the embedded widget: `auto` (default, follows visitor OS `prefers-color-scheme`), `light`, or `dark`. Updating the attribute switches the theme live without reloading the iframe.

### React / Next.js / TypeScript Wrapper

Install the official zero-dependency [`@aish-li/react` npm package](https://www.npmjs.com/package/@aish-li/react):

```bash
npm install @aish-li/react
```

Or load `https://widget.aish.li/widget.js` once inside `useEffect` (or your framework's client-only mount hook) and declare the `'ai-chat'` intrinsic JSX element so TypeScript validates `agent`, `open`, `max`, `dock`, `demo`, `page-context` (`pageContext` prop in `@aish-li/react`), and `theme` attributes cleanly. Pass boolean HTML attributes as `open ? '' : undefined` so false attributes are omitted from the DOM.

### WordPress

Use the official **[AI Chat Widget & Forms by AIsh.li](https://github.com/aish-li/ai-chat-widget-forms-wordpress-plugin)** plugin (`[aishli_chat]` shortcode and sitewide footer embed) or paste the 2-tag HTML snippet.

### Vue / Astro

- **Vue**: Register `ai-chat` under `compilerOptions.isCustomElement: (tag) => tag === 'ai-chat'` in your Vite/Vue config so Vue does not warn on the custom element.
- **Astro**: Include the `<script type="module" src="https://widget.aish.li/widget.js" async></script>` and `<ai-chat ... />` tags directly in your `.astro` layout or component.

### Required Production Checklist

1. Whitelist every origin (including `http://localhost:...` for local testing and `https://yourdomain.com` for production) under **[Widget Sites](https://aish.li/en/keys/widgets)**.
2. Ensure the agent's visibility is set to **Public** under **[Agents](https://aish.li/en/agents)**.

## 3. Streaming Responses API (`POST /v1/responses`)

Never embed `X-API-Key` secrets in browser JavaScript. Call `https://api.aish.li/v1/responses` from server-side code, workers, or CLI scripts:

```bash
curl -N -X POST 'https://api.aish.li/v1/responses' \
  -H 'X-API-Key: sk_live_...' \
  -H 'Content-Type: application/json' \
  -H 'Accept: text/event-stream' \
  -d '{
    "model": "demo/gemini",
    "stream": true,
    "input": [
      {
        "type": "message",
        "role": "user",
        "content": "Summarize three benefits of conversational forms."
      }
    ]
  }'
```

Key protocol notes:

- Specify the target agent in `"model"` (for example `"demo/gemini"`).
- Each item in `"input"` should specify `"type": "message"`, `"role"`, and `"content"`.
- When `"stream": true`, send `Accept: text/event-stream` and handle `response.output_text.delta` SSE events (`event.delta`).

## 4. Progressive Conversational Forms (`POST /v1/form`)

1. Start a session: `POST https://api.aish.li/v1/form?agent=<url-encoded-agent>` with `X-API-Key`. Read `.sessionID` and `.mapForm.nextQuestion`.
2. Submit each user turn: `POST https://api.aish.li/v1/form/<sessionID>?agent=<url-encoded-agent>` with the user's message in the request body.
3. Repeat until `.mapForm.isFormComplete` is `true` and read validated structured fields from `.mapForm.data`.

## 5. Live Documentation & Schemas

- [Integrations & Examples Guide](https://aish.li/en/docs/integrations)
- LLM Discovery: [Index](https://aish.li/llms.txt) and [Full](https://aish.li/llms-full.txt)
- [OpenAPI 3.1 Specification](https://aish.li/openapi/api.yaml)
- [Interactive API Explorer](https://aish.li/en/docs/api)
