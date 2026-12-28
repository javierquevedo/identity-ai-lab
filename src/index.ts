import { formatMetrics } from "./metrics.js";
import { readFile } from "node:fs/promises";
import { stdout } from "node:process";
import { google } from "@ai-sdk/google";
import { generateText, ModelMessage } from "ai";


async function main(): Promise<void> {
  const prompt = process.argv.slice(2).join(" ").trim();
  if (!prompt) {
    console.error('Usage: npm run ask -- "your prompt"');
    process.exitCode = 1;
    return;
  }

  const instructions = await readFile(new URL("./instructions.txt", import.meta.url), "utf8");
  if (!instructions.trim()) {
    console.error("instructions.txt is empty.");
    process.exitCode = 1;
    return;
  }

  const start = performance.now();

  const { text, usage, finishReason } = await generateText({
    model: google("gemini-3.1-flash-lite"),
    prompt,
    maxOutputTokens: 300,
    instructions,
  });

  const latencyMs = performance.now() - start;

  stdout.write([
    `\nPrompt: ${prompt}\n`,
    formatMetrics(usage, finishReason, latencyMs),
    "\nResponse\n",
    text || "(No text returned)",
    "",
  ].join("\n"));
}

main();
