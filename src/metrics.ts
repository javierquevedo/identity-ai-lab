import type { FinishReason, LanguageModelUsage } from "ai";

export function formatMetrics(
  usage: LanguageModelUsage,
  finishReason: FinishReason,
  latencyMs: number,
): string {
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

  return [
    border("╭", "┬", "╮"),
    row("Metric", "Value"),
    border("├", "┼", "┤"),
    ...metrics.map(([label, value]) => row(label, String(value ?? "N/A"))),
    border("╰", "┴", "╯"),
  ].join("\n");
}
