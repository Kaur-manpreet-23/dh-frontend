import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">

      {/* HERO */}
      <section className="w-full max-w-6xl px-6 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Play. Win. Give Back.
        </h1>
        <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Track your golf scores, enter monthly prize draws, and support a
          charity you care about — all in one powerful platform.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          {/* Subscribe */}
          <Link
            href="/subscribe"
            className="px-6 py-3 rounded-full bg-black text-white hover:bg-zinc-800 transition"
          >
            Subscribe Now
          </Link>

          {/* Learn More */}
          <Link
            href="/how-it-works"
            className="px-6 py-3 rounded-full border border-zinc-300 hover:bg-zinc-100 transition"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="w-full max-w-6xl px-6 py-16 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-semibold">1. Enter Scores</h3>
          <p className="text-zinc-600 mt-2">
            Submit your last 5 golf scores in a simple, intuitive interface.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold">2. Join Monthly Draws</h3>
          <p className="text-zinc-600 mt-2">
            Automatically participate in prize draws based on your scores.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold">3. Support Charity</h3>
          <p className="text-zinc-600 mt-2">
            A portion of your subscription goes to a charity you choose.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="w-full max-w-6xl px-6 py-16 grid md:grid-cols-3 gap-8">
        <div className="p-6 border rounded-xl">
          <h3 className="text-lg font-semibold">Score Tracking</h3>
          <p className="text-zinc-600 mt-2">
            Maintain your latest 5 scores with automatic updates.
          </p>
        </div>

        <div className="p-6 border rounded-xl">
          <h3 className="text-lg font-semibold">Smart Draw Engine</h3>
          <p className="text-zinc-600 mt-2">
            Win rewards through algorithm-based or random draws.
          </p>
        </div>

        <div className="p-6 border rounded-xl">
          <h3 className="text-lg font-semibold">Charity Impact</h3>
          <p className="text-zinc-600 mt-2">
            Contribute to meaningful causes with every subscription.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-20 text-center bg-black text-white">
        <h2 className="text-3xl font-semibold">
          Ready to play and make an impact?
        </h2>

        <Link
          href="/auth/signup"
          className="mt-6 px-6 py-3 rounded-full bg-white text-black font-medium inline-block hover:bg-zinc-200 transition"
        >
          Get Started
        </Link>
      </section>

    </div>
  );
}