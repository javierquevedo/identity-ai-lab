import { formatMetrics } from "./metrics.js";
import { stdin, stdout } from "node:process";
import { readFile } from "node:fs/promises";
import { createInterface } from "node:readline/promises";
import { google } from "@ai-sdk/google";
import { APICallError, generateText, type ModelMessage } from "ai";

async function main(): Promise<void> {

  const instructions = await readFile(new URL("./instructions.txt", import.meta.url), "utf8");
  if (!instructions.trim()) {
    console.error("instructions.txt is empty.");
    process.exitCode = 1;
    return;
  }

  const rl = createInterface({ input: stdin, output: stdout });
  console.log("Identity AI Lab\nType /exit to quit.\n");

  const history: ModelMessage[] = [];

  try {
    while (true) {
      const input = (await rl.question("You > ")).trim();
      if (input === "/exit") break;
      if (!input) continue;

      const userMessage: ModelMessage = {
        role: "user",
        content: input
      };

      console.log("Waiting for response...");
      const start = performance.now();
      let result;
      try {
        result = await generateText({
          model: google("gemini-3.1-flash-lite"),
          messages: [...history, userMessage],
          instructions,
          maxRetries: 0,
        });
      } catch (error) {
        if (!APICallError.isInstance(error)) throw error;

        switch (error.statusCode) {
          case 401:
            console.error("Authentication failed (401). Update GOOGLE_GENERATIVE_AI_API_KEY in .env and restart the chat.");
            process.exitCode = 1;
            return;
          case 429:
            console.error("Rate limit reached (429). Please wait before sending your message again.");
            continue;
          case 503:
            console.error("Gemini is temporarily unavailable (503). Please try again later.");
            continue;
          default:
            throw error;
        }
      }
      const latencyMs = performance.now() - start;
      const { text, usage, finishReason } = result;

      switch (finishReason) {
        case "stop": {
          stdout.write(`Response> ${text}\n`);
          const assistantMessage: ModelMessage = {
            role: "assistant",
            content: text
          };
          history.push(userMessage, assistantMessage);
          break;
        }
        case "length":
        case "content-filter":
        case "error":
        case "interrupted":
          console.error(`Error: Generation stopped due to ${finishReason}.`);
          break;

        default:
          console.warn(`Unhandled finish reason: ${finishReason}`);
      }

      stdout.write(`\n${formatMetrics(usage, finishReason, latencyMs)}\n\n`);
    }
  } finally {
    rl.close();
  }

  console.log("Goodbye!");
}

await main();
