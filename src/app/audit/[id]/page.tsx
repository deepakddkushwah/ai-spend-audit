import { supabase } from "../../../lib/supabase";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function AuditPage({
  params,
}: Props) {

  const { id } = await params;

  const { data } =
    await supabase
      .from("audits")
      .select("*")
      .eq("id", id)
      .single();

  if (!data) {
    return (
      <main className="min-h-screen bg-black text-white p-10">
        Audit not found
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-5xl mx-auto px-6 py-20">

        <h1 className="text-6xl font-bold">
          {data.company}
        </h1>

        <p className="text-zinc-400 mt-4 text-xl">
          AI Spend Audit Report
        </p>

        <div className="mt-10 bg-green-500 text-black rounded-3xl p-10">

          <p className="text-lg font-medium">
            Estimated Annual Savings
          </p>

          <h2 className="text-6xl font-bold mt-4">
            ${data.annual_savings}
          </h2>

        </div>

        <div className="mt-10 space-y-6">

          {data.audit_data.recommendations.map(
            (item: any) => (
              <div
                key={item.tool}
                className="border border-zinc-800 rounded-2xl p-6"
              >
                <h3 className="text-2xl font-bold">
                  {item.tool}
                </h3>

                <p className="mt-4 text-zinc-400">
                  {item.currentPlan} →{" "}
                  {item.recommendedPlan}
                </p>

                <p className="mt-4 text-green-400">
                  Save $
                  {item.monthlySavings}
                  /month
                </p>

                <p className="mt-4 text-zinc-300">
                  {item.reason}
                </p>

              </div>
            )
          )}

        </div>

      </section>

    </main>
  );
}