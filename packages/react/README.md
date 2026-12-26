# @aish-li/react

[![npm version](https://img.shields.io/npm/v/@aish-li/react)](https://www.npmjs.com/package/@aish-li/react)

Official React and Next.js wrapper for the **[AIsh.li](https://aish.li)** `<ai-chat>` embeddable AI chat widget and JSON Schema conversational forms.

- Zero runtime dependencies (loads `https://widget.aish.li/widget.js` asynchronously once)
- Full TypeScript JSX definitions for React 18 and React 19
- SSR-safe with `'use client'` for Next.js App Router
- Sandboxed iframe isolation with origin whitelisting and zero model training on customer data

Try it live without signup at [trychatwidget.com](https://trychatwidget.com).

## Installation

```bash
npm install @aish-li/react
```

## Quick Start

1. Whitelist your site origin (including `http://localhost:...` for local development) at [Widget Sites](https://aish.li/en/keys/widgets).
2. Ensure your agent visibility is set to **Public** under [Agents](https://aish.li/en/agents).
3. Render `<AiChatWidget />` anywhere in your React or Next.js app:

```tsx
import { AiChatWidget } from '@aish-li/react';

export function SupportWidget() {
  return <AiChatWidget agent="your-account/your-agent" dock />;
}
```

### Next.js App Router Note

`@aish-li/react` includes the `'use client'` directive, so you can import and render `<AiChatWidget />` directly from Server Components such as `app/layout.tsx`.

## Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `agent` | `string` | Required | Public agent identifier, e.g. `demo/restaurant` or `your-account/your-agent`. |
| `open` | `boolean` | `false` | Open the chat widget immediately on page load instead of starting minimized. |
| `max` | `boolean` | `false` | Start maximized or allow fullscreen expansion. |
| `dock` | `boolean` | `false` | Dock the expanded panel on the right on desktop viewports (`>= 1024px`). |
| `demo` | `string` | `undefined` | Pre-recorded offline demo JSON filename, e.g. `restaurant.en.json`. |
| `pageContext` | `'on' \| 'off' \| boolean` | `undefined` (on by default) | Share the visitor's sanitized current page URL (`origin + pathname` only; query strings and hash fragments stripped). Pass `false` or `'off'` to disable. Only publicly accessible pages can be fetched by HTTP-enabled agents. |
| `theme` | `'auto' \| 'light' \| 'dark'` | `undefined` (`auto`) | Color theme for the embedded widget. Defaults to `'auto'` (follows visitor OS `prefers-color-scheme`); pass `'light'` or `'dark'` to force a fixed theme. |
| `className` | `string` | `undefined` | Optional CSS class passed to the `<ai-chat>` custom element. |

## Helper Utility

If you prefer rendering the native `<ai-chat>` element directly, you can call `ensureAiChatWidgetScript()` inside your own client effect to load `WIDGET_SCRIPT_SRC` (`https://widget.aish.li/widget.js`) idempotently.

## Privacy & Documentation

Embedded `<ai-chat>` widgets run inside a sandboxed iframe restricted to your whitelisted domains, with zero Google Analytics, zero advertising cookies, and commercial zero-training inference terms.

- [Chat Widgets Guide](https://aish.li/en/docs/widget)
- [Integrations & Examples](https://aish.li/en/docs/integrations)
- [GDPR Compliance Guide](https://aish.li/en/docs/gdpr)
- [npm Package (`@aish-li/react`)](https://www.npmjs.com/package/@aish-li/react)
- [GitHub Repository](https://github.com/aish-li/aish.li-integrations)

## License

MIT — Copyright (c) 2026 AIsh.li
