import {
  AuditFormData,
  AuditRecommendation,
  AuditResult,
} from "@/types/audit";

import { getRecommendation } from "./recommendations";

export function runAudit(data: AuditFormData): AuditResult {
  const recommendations: AuditRecommendation[] = [];

  let totalMonthlySavings = 0;

  for (const tool of data.tools) {
    const recommendation = getRecommendation(tool);

    const monthlySavings =
      tool.monthlySpend - recommendation.optimizedSpend;

    const annualSavings = monthlySavings * 12;

    totalMonthlySavings += monthlySavings;

    recommendations.push({
      tool: tool.tool,
      currentPlan: tool.plan,
      recommendedPlan: recommendation.recommendedPlan,
      currentSpend: tool.monthlySpend,
      optimizedSpend: recommendation.optimizedSpend,
      monthlySavings,
      annualSavings,
      reason: recommendation.reason,
    });
  }

  return {
    recommendations,
    totalMonthlySavings,
    totalAnnualSavings: totalMonthlySavings * 12,
  };
}