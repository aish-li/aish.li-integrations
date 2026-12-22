'use client';

import { useEffect, type DetailedHTMLProps, type HTMLAttributes } from 'react';

export const WIDGET_SCRIPT_SRC = 'https://widget.aish.li/widget.js';

export interface AiChatWidgetProps {
  /** Agent identifier, e.g. "demo/restaurant" or "your-account/your-agent". */
  agent: string;

  /** Open the chat widget immediately on page load. */
  open?: boolean;

  /** Start maximized or allow fullscreen expansion. */
  max?: boolean;

  /** Dock the expanded panel on the right on desktop viewports (>= 1024px). */
  dock?: boolean;

  /** Control the session history menu button ("on" | "off" | boolean). */
  history?: 'on' | 'off' | boolean;

  /** Pre-recorded offline demo JSON filename, e.g. "restaurant.en.json". */
  demo?: string;

  /** Optional CSS class passed to the <ai-chat> custom element. */
  className?: string;
}

type AiChatElementProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  agent: string;
  open?: string;
  max?: string;
  dock?: string;
  history?: 'on' | 'off';
  demo?: string;
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'ai-chat': AiChatElementProps;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'ai-chat': AiChatElementProps;
    }
  }
}

/**
 * Ensures the <ai-chat> Web Component loader script is appended to document.head once.
 * Safe to call during SSR (no-op when document is unavailable).
 */
export function ensureAiChatWidgetScript(src: string = WIDGET_SCRIPT_SRC): boolean {
  if (typeof document === 'undefined' || !document.head) {
    return false;
  }

  const existing = document.querySelector(`script[src="${src}"]`);
  if (existing) {
    return false;
  }

  const script = document.createElement('script');
  script.type = 'module';
  script.src = src;
  script.async = true;
  document.head.appendChild(script);
  return true;
}

function normalizeHistoryProp(history: AiChatWidgetProps['history']): 'on' | 'off' | undefined {
  if (history === true) return 'on';
  if (history === false) return 'off';
  return history;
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
  className,
}: AiChatWidgetProps) {
  useEffect(() => {
    ensureAiChatWidgetScript();
  }, []);

  return (
    <ai-chat
      agent={agent}
      open={open ? '' : undefined}
      max={max ? '' : undefined}
      dock={dock ? '' : undefined}
      history={normalizeHistoryProp(history)}
      demo={demo}
      className={className}
    />
  );
}
