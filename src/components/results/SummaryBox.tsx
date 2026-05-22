interface Props {
  summary: string;
}

export default function SummaryBox({
  summary,
}: Props) {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
      
      <h3 className="text-2xl font-bold">
        AI Summary
      </h3>

      <p className="mt-6 text-zinc-300 leading-8">
        {summary}
      </p>

    </div>
  );
}