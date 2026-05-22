interface Props {
  monthly: number;
  annual: number;
}

export default function AuditHero({
  monthly,
  annual,
}: Props) {
  return (
    <div className="bg-gradient-to-br from-green-500 to-emerald-700 rounded-3xl p-10 text-black">
      
      <p className="text-lg font-medium">
        Estimated Savings
      </p>

      <h2 className="text-6xl font-bold mt-4">
        ${monthly}/mo
      </h2>

      <p className="text-2xl mt-4">
        ${annual}/year
      </p>

    </div>
  );
}