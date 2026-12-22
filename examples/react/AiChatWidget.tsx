// Also published as an official zero-dependency package: npm install @aish-li/react
// See packages/react/ in this repository.
import { useEffect, type DetailedHTMLProps, type HTMLAttributes } from "react";

const WIDGET_SCRIPT_SRC = "https://widget.aish.li/widget.js";

export interface AiChatWidgetProps {
  /** Agent identifier, e.g. "demo/restaurant" or "your-account/your-agent". */
  agent: string;

  /** Open the chat widget immediately on page load. */
  open?: boolean;

  /** Start maximized or allow fullscreen expansion. */
  max?: boolean;

  /** Dock the expanded panel on the right on desktop viewports (>= 1024px). */
  dock?: boolean;

  /** Control the session history menu button ("on" | "off"). */
  history?: "on" | "off";

  /** Pre-recorded offline demo JSON filename, e.g. "restaurant.en.json". */
  demo?: string;
}

type AiChatElementProps = DetailedHTMLProps<
  HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  agent: string;
  open?: string;
  max?: string;
  dock?: string;
  history?: "on" | "off";
  demo?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "ai-chat": AiChatElementProps;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "ai-chat": AiChatElementProps;
    }
  }
}

/**
 * React wrapper for the framework-agnostic <ai-chat> Web Component.
 * Ensure your deployment origin is whitelisted at https://aish.li/en/keys/widgets.
 */
export function AiChatWidget({
  agent,
  open = false,
  max = false,
  dock = false,
  history,
  demo,
}: AiChatWidgetProps) {
  useEffect(() => {
    const existing = document.querySelector(
      `script[src="${WIDGET_SCRIPT_SRC}"]`,
    );
    if (existing) {
      return;
    }
    const script = document.createElement("script");
    script.type = "module";
    script.src = WIDGET_SCRIPT_SRC;
    script.async = true;
    document.head.appendChild(script);
  }, []);

  return (
    <ai-chat
      agent={agent}
      open={open ? "" : undefined}
      max={max ? "" : undefined}
      dock={dock ? "" : undefined}
      history={history}
      demo={demo}
    />
  );
}
