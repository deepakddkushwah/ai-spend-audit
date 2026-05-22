interface Props {
  tool: string;
  currentPlan: string;
  recommendedPlan: string;
  monthlySavings: number;
  reason: string;
}

export default function AuditCard({
  tool,
  currentPlan,
  recommendedPlan,
  monthlySavings,
  reason,
}: Props) {
  return (
    <div className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950">
      
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">
          {tool}
        </h3>

        <span className="text-green-400 font-semibold">
          Save ${monthlySavings}
        </span>
      </div>

      <p className="mt-4 text-zinc-400">
        {currentPlan} → {recommendedPlan}
      </p>

      <p className="mt-4 text-sm text-zinc-300 leading-7">
        {reason}
      </p>

    </div>
  );
}