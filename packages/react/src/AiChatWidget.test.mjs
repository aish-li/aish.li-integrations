import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  AiChatWidget,
  ensureAiChatWidgetScript,
  WIDGET_SCRIPT_SRC,
} from "../dist/esm/index.js";

const require = createRequire(import.meta.url);

test("exports WIDGET_SCRIPT_SRC pointing to widget.aish.li", () => {
  assert.equal(WIDGET_SCRIPT_SRC, "https://widget.aish.li/widget.js");
});

test("CJS build is requireable and exports identical symbols", () => {
  const cjs = require("../dist/cjs/index.cjs");
  assert.equal(cjs.WIDGET_SCRIPT_SRC, WIDGET_SCRIPT_SRC);
  assert.equal(typeof cjs.AiChatWidget, "function");
  assert.equal(typeof cjs.ensureAiChatWidgetScript, "function");
});

test("ensureAiChatWidgetScript is SSR-safe when document is undefined", () => {
  const prevDocument = globalThis.document;
  try {
    delete globalThis.document;
    assert.equal(ensureAiChatWidgetScript(), false);
  } finally {
    if (prevDocument !== undefined) {
      globalThis.document = prevDocument;
    }
  }
});

test("ensureAiChatWidgetScript appends module script exactly once", () => {
  const prevDocument = globalThis.document;
  const appended = [];

  globalThis.document = {
    head: {
      appendChild(node) {
        appended.push(node);
      },
    },
    querySelector(selector) {
      const match = selector.match(/script\[src="([^"]+)"\]/);
      if (!match) return null;
      return appended.find((node) => node.src === match[1]) ?? null;
    },
    createElement(tag) {
      return { tagName: tag.toUpperCase() };
    },
  };

  try {
    assert.equal(ensureAiChatWidgetScript(), true);
    assert.equal(appended.length, 1);
    assert.equal(appended[0].tagName, "SCRIPT");
    assert.equal(appended[0].type, "module");
    assert.equal(appended[0].src, WIDGET_SCRIPT_SRC);
    assert.equal(appended[0].async, true);

    assert.equal(ensureAiChatWidgetScript(), false);
    assert.equal(appended.length, 1);
  } finally {
    if (prevDocument === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = prevDocument;
    }
  }
});

test("AiChatWidget renders <ai-chat> attributes cleanly under SSR", () => {
  const minimal = renderToStaticMarkup(
    React.createElement(AiChatWidget, { agent: "demo/restaurant" }),
  );
  assert.equal(minimal, '<ai-chat agent="demo/restaurant"></ai-chat>');

  const configured = renderToStaticMarkup(
    React.createElement(AiChatWidget, {
      agent: "acme/support",
      open: true,
      max: true,
      dock: true,
      demo: "restaurant.en.json",
      className: "custom-widget",
    }),
  );
  assert.equal(
    configured,
    '<ai-chat agent="acme/support" open="" max="" dock="" demo="restaurant.en.json" class="custom-widget"></ai-chat>',
  );

  const pageContextFalse = renderToStaticMarkup(
    React.createElement(AiChatWidget, { agent: "acme/support", pageContext: false }),
  );
  assert.equal(
    pageContextFalse,
    '<ai-chat agent="acme/support" page-context="off"></ai-chat>',
  );

  const pageContextOff = renderToStaticMarkup(
    React.createElement(AiChatWidget, { agent: "acme/support", pageContext: "off" }),
  );
  assert.equal(
    pageContextOff,
    '<ai-chat agent="acme/support" page-context="off"></ai-chat>',
  );

  const pageContextTrue = renderToStaticMarkup(
    React.createElement(AiChatWidget, { agent: "acme/support", pageContext: true }),
  );
  assert.equal(
    pageContextTrue,
    '<ai-chat agent="acme/support" page-context="on"></ai-chat>',
  );

  for (const theme of ["light", "dark", "auto"]) {
    const themed = renderToStaticMarkup(
      React.createElement(AiChatWidget, { agent: "acme/support", theme }),
    );
    assert.equal(
      themed,
      `<ai-chat agent="acme/support" theme="${theme}"></ai-chat>`,
    );
  }
});
