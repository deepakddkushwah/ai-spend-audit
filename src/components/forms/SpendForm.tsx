"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import LeadForm from "./LeadForm";

import { runAudit } from "../../lib/audit-engine";

import AuditHero from "../results/AuditHero";
import AuditCard from "../results/AuditCard";
import SummaryBox from "../results/SummaryBox";

const toolOptions = [
  "Cursor",
  "GitHub Copilot",
  "Claude",
  "ChatGPT",
  "Gemini",
  "Windsurf",
];

export default function SpendForm() {
  const [auditResult, setAuditResult] =
    useState<any>(null);

  const [summary, setSummary] =
    useState("");

  const { register, control, handleSubmit } =
    useForm({
      defaultValues: {
        teamSize: 1,
        primaryUseCase: "coding",

        tools: [
          {
            tool: "Cursor",
            plan: "Business",
            monthlySpend: 40,
            seats: 1,
          },
        ],
      },
    });

  const { fields, append, remove } =
    useFieldArray({
      control,
      name: "tools",
    });

  const onSubmit = async (data: any) => {
    const result = runAudit(data);

    setAuditResult(result);

    localStorage.setItem(
      "audit-data",
      JSON.stringify(data)
    );

    try {
      const response = await fetch(
        "/api/summary",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(result),
        }
      );

      const aiData =
        await response.json();

      setSummary(aiData.summary);

    } catch (error) {
      setSummary(
        "Your AI stack contains several opportunities for optimization."
      );
    }
  };

  return (
    <div className="space-y-12">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-8"
      >
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950"
          >
            <div className="grid md:grid-cols-2 gap-4">

              <select
                {...register(
                  `tools.${index}.tool`
                )}
                className="bg-zinc-900 p-3 rounded-lg"
              >
                {toolOptions.map((tool) => (
                  <option key={tool}>
                    {tool}
                  </option>
                ))}
              </select>

              <input
                {...register(
                  `tools.${index}.plan`
                )}
                placeholder="Plan"
                className="bg-zinc-900 p-3 rounded-lg"
              />

              <input
                type="number"
                {...register(
                  `tools.${index}.monthlySpend`,
                  {
                    valueAsNumber: true,
                  }
                )}
                placeholder="Monthly Spend"
                className="bg-zinc-900 p-3 rounded-lg"
              />

              <input
                type="number"
                {...register(
                  `tools.${index}.seats`,
                  {
                    valueAsNumber: true,
                  }
                )}
                placeholder="Seats"
                className="bg-zinc-900 p-3 rounded-lg"
              />

            </div>

            <button
              type="button"
              onClick={() =>
                remove(index)
              }
              className="mt-4 text-red-400"
            >
              Remove
            </button>
          </div>
        ))}

        <div className="flex gap-4">

          <button
            type="button"
            onClick={() =>
              append({
                tool: "ChatGPT",
                plan: "Plus",
                monthlySpend: 20,
                seats: 1,
              })
            }
            className="bg-zinc-800 px-5 py-3 rounded-xl"
          >
            Add Tool
          </button>

          <button
            type="submit"
            className="bg-white text-black px-6 py-3 rounded-xl font-semibold"
          >
            Run Audit
          </button>

        </div>
      </form>

      {auditResult && (
        <div className="space-y-8">

          <AuditHero
          
          
            monthly={
              auditResult.totalMonthlySavings
            }
            annual={
              auditResult.totalAnnualSavings
            }
          />
         <LeadForm auditResult={auditResult} />

          {summary && (
            <SummaryBox
              summary={summary}
            />
          )}

          <div className="grid gap-6">
            {auditResult.recommendations.map(
              (item: any) => (
                <AuditCard
                  key={item.tool}
                  tool={item.tool}
                  currentPlan={
                    item.currentPlan
                  }
                  recommendedPlan={
                    item.recommendedPlan
                  }
                  monthlySavings={
                    item.monthlySavings
                  }
                  reason={item.reason}
                />
              )
            )}
          </div>

        </div>
      )}

    </div>
  );
}