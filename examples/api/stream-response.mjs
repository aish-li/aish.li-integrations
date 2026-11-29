#!/usr/bin/env node

const apiKey = process.env.AISH_API_KEY;
if (!apiKey) {
  console.error(
    "Missing AISH_API_KEY environment variable. Create a key at https://aish.li/en/keys/api",
  );
  process.exit(1);
}

const model = process.env.AISH_AGENT || "demo/gemini";
const prompt =
  process.argv.slice(2).join(" ") ||
  "Summarize three practical benefits of progressive form validation.";

const response = await fetch("https://api.aish.li/v1/responses", {
  method: "POST",
  headers: {
    "X-API-Key": apiKey,
    "Content-Type": "application/json",
    Accept: "text/event-stream",
  },
  body: JSON.stringify({
    model,
    stream: true,
    input: [
      {
        type: "message",
        role: "user",
        content: prompt,
      },
    ],
  }),
});

if (!response.ok || !response.body) {
  const errorText = await response.text();
  console.error(`HTTP ${response.status} ${response.statusText}: ${errorText}`);
  process.exit(1);
}

const decoder = new TextDecoder();
let buffer = "";

for await (const chunk of response.body) {
  buffer += decoder.decode(chunk, { stream: true });

  let newlineIndex;
  while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
    const line = buffer.slice(0, newlineIndex).trimEnd();
    buffer = buffer.slice(newlineIndex + 1);

    if (!line.startsWith("data:")) {
      continue;
    }

    const payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") {
      continue;
    }

    let event;
    try {
      event = JSON.parse(payload);
    } catch {
      continue;
    }

    if (
      (event.type === "response.output_text.delta" ||
        event.type === "response.text.delta") &&
      typeof event.delta === "string"
    ) {
      process.stdout.write(event.delta);
    } else if (event.type === "error") {
      console.error("\nStream error:", event.error ?? event);
      process.exitCode = 1;
    }
  }
}

process.stdout.write("\n");
