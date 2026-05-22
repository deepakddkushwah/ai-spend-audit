import SpendForm from "../components/forms/SpendForm";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-5xl mx-auto px-6 py-20">

        <h1 className="text-6xl font-bold">
          AI Spend Audit
        </h1>

        <div className="mt-16">
          <SpendForm />
        </div>

      </section>
    </main>
  );
}