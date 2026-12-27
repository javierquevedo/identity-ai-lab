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

  const metrics = [
    ["Input tokens", usage.inputTokens],
    ["Output tokens", usage.outputTokens],
    ["  ├─ Text", usage.outputTokenDetails.textTokens],
    ["  └─ Reasoning", usage.outputTokenDetails.reasoningTokens],
    ["Total tokens", usage.totalTokens],
    ["Latency", `${latencyMs.toFixed(2)} ms`],
    ["Finish reason", finishReason],
  ] as const;

  const labelWidth = Math.max(...metrics.map(([label]) => label.length));
  const valueWidth = Math.max(10, ...metrics.map(([, value]) => String(value ?? "N/A").length));
  const border = (left: string, middle: string, right: string) =>
    left + "─".repeat(labelWidth + 2) + middle + "─".repeat(valueWidth + 2) + right;
  const row = (label: string, value: string) =>
    `│ ${label.padEnd(labelWidth)} │ ${value.padStart(valueWidth)} │`;

  stdout.write([
    `\nPrompt: ${prompt}\n`,
    border("╭", "┬", "╮"),
    row("Metric", "Value"),
    border("├", "┼", "┤"),
    ...metrics.map(([label, value]) => row(label, String(value ?? "N/A"))),
    border("╰", "┴", "╯"),
    "\nResponse\n",
    text || "(No text returned)",
    "",
  ].join("\n"));
}

main();
