export default function HowItWorks() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">

      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-semibold">How It Works</h1>
        <p className="mt-4 text-zinc-600 max-w-2xl mx-auto">
          A simple 3-step system designed to make golf more rewarding and meaningful.
        </p>
      </div>

      {/* Steps */}
      <div className="grid md:grid-cols-3 gap-10">

        {/* Step 1 */}
        <div className="p-6 rounded-2xl border bg-white shadow-sm">
          <span className="text-sm text-zinc-500">Step 1</span>
          <h3 className="text-xl font-semibold mt-2">Enter Your Scores</h3>
          <p className="mt-3 text-zinc-600">
            Add your latest 5 Stableford scores. The system automatically updates your records.
          </p>
        </div>

        {/* Step 2 */}
        <div className="p-6 rounded-2xl border bg-white shadow-sm">
          <span className="text-sm text-zinc-500">Step 2</span>
          <h3 className="text-xl font-semibold mt-2">Join Monthly Draws</h3>
          <p className="mt-3 text-zinc-600">
            Your scores power your entry into monthly prize draws with exciting rewards.
          </p>
        </div>

        {/* Step 3 */}
        <div className="p-6 rounded-2xl border bg-white shadow-sm">
          <span className="text-sm text-zinc-500">Step 3</span>
          <h3 className="text-xl font-semibold mt-2">Support Charity</h3>
          <p className="mt-3 text-zinc-600">
            A portion of your subscription goes directly to a charity you choose.
          </p>
        </div>

      </div>

      {/* Highlight */}
      <div className="mt-20 text-center">
        <h2 className="text-2xl font-semibold">
          It’s not just about winning — it’s about impact.
        </h2>
        <p className="mt-4 text-zinc-600">
          Every game you play contributes to something bigger.
        </p>
      </div>

    </div>
  );
}