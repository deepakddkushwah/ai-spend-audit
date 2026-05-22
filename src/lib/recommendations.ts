import { ToolInput } from "@/types/audit";

export function getRecommendation(tool: ToolInput) {
  const { tool: toolName, plan, seats, monthlySpend } = tool;

  // Cursor Logic
  if (toolName === "Cursor") {
    if (plan === "Business" && seats <= 2) {
      return {
        recommendedPlan: "Pro",
        optimizedSpend: 20 * seats,
        reason:
          "Cursor Business is expensive for very small teams. Pro covers most needs.",
      };
    }
  }

  // ChatGPT Logic
  if (toolName === "ChatGPT") {
    if (plan === "Team" && seats <= 2) {
      return {
        recommendedPlan: "Plus",
        optimizedSpend: 20 * seats,
        reason:
          "ChatGPT Team adds collaboration features that small teams rarely need.",
      };
    }
  }

  // Claude Logic
  if (toolName === "Claude") {
    if (plan === "Max") {
      return {
        recommendedPlan: "Pro",
        optimizedSpend: 20 * seats,
        reason:
          "Claude Max is usually unnecessary unless usage is extremely high.",
      };
    }
  }

  // Default
  return {
    recommendedPlan: plan,
    optimizedSpend: monthlySpend,
    reason: "Current plan already appears cost efficient.",
  };
}