"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

import {
  submitScore,
  getLatestScores,
} from "@/services/score.service";
import { getEligibility } from "@/services/draw.service";
import { getCurrentSubscription } from "@/services/subscription.service";

export default function Dashboard() {
  const router = useRouter();
  const params = useSearchParams();
  const hasShown = useRef(false);

  const [subscription, setSubscription] = useState<any>(null);
  const [eligibility, setEligibility] = useState<any>(null);

  const [scores, setScores] = useState<any[]>([]);

  const [form, setForm] = useState({
    score: "",
    scoreDate: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/auth/login");
      return;
    }

    // 🔥 Toast once
    if (!hasShown.current && params.get("sub") === "success") {
      toast.success("Subscription activated 🎉");
      hasShown.current = true;

      router.replace("/dashboard");
    }

    fetchSubscription();
    fetchScores();
    fetchEligibility();
  }, []);

  // 🔥 Fetch subscription
  const fetchSubscription = async () => {
    try {
      const data = await getCurrentSubscription();
      setSubscription(data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 Fetch latest scores
  const fetchScores = async () => {
    try {
      const data = await getLatestScores();
      setScores(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchEligibility = async () => {
  try {
    const data = await getEligibility();
    setEligibility(data);
  } catch (err) {
    console.error(err);
  }
};

  // 🔥 Handle input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Submit score
  const handleSubmitScore = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      await submitScore({
        score: Number(form.score),
        scoreDate: form.scoreDate,
      });

      toast.success("Score submitted 🎯");

      setForm({
        score: "",
        scoreDate: "",
      });

      fetchScores();
      fetchEligibility();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* ----------------------------------- */}
      {/* Dashboard Header */}
      {/* ----------------------------------- */}

      <div>
        <h1 className="text-5xl font-semibold tracking-tight">
          Dashboard
        </h1>

        <p className="mt-4 text-lg text-zinc-600">
          Welcome back 👋
        </p>
      </div>

      {/* ----------------------------------- */}
      {/* Subscription Banner Full Width */}
      {/* ----------------------------------- */}

      <div className="mt-10">

        <div className="p-8 border rounded-3xl bg-white shadow-sm">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>
              <p className="text-sm uppercase tracking-wide text-zinc-500">
                Active Subscription
              </p>

              {subscription ? (
                <>
                  <h2 className="mt-3 text-3xl font-semibold capitalize">
                    {subscription.plan.replace("_", " ")}
                  </h2>

                  <p className="mt-3 text-zinc-600">
                    Valid till{" "}
                    <span className="font-medium text-black">
                      {new Date(
                        subscription.end_date
                      ).toLocaleDateString()}
                    </span>
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mt-3 text-3xl font-semibold">
                    No Active Plan
                  </h2>

                  <p className="mt-3 text-zinc-600">
                    Subscribe to start submitting scores
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-col items-start md:items-end">

              <p className="text-sm uppercase tracking-wide text-zinc-500">
                Status
              </p>

              <span
                className={`mt-3 px-5 py-2 rounded-full text-sm font-medium ${
                  subscription
                    ? "bg-green-100 text-green-700"
                    : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {subscription ? "Active" : "Inactive"}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ----------------------------------- */}
{/* Monthly Draw Eligibility */}
{/* ----------------------------------- */}

<div className="mt-8 p-8 border rounded-3xl bg-white shadow-sm">

  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

    <div>
      <p className="text-sm uppercase tracking-wide text-zinc-500">
        Monthly Draw
      </p>

      <h2 className="mt-3 text-3xl font-semibold">
        {
  eligibility?.eligible
    ? "Eligible For Monthly Draw 🎉"

    : eligibility?.submittedScores >= 5 &&
      !eligibility?.hasSubscription

    ? "Subscription Required"

    : "Qualification In Progress"
}
      </h2>

      <p className="mt-3 text-zinc-600">
        {
  eligibility?.eligible
    ? "You are officially qualified for this month’s draw. You could be the lucky winner! 🍀"

    : eligibility?.submittedScores >= 5 &&
      !eligibility?.hasSubscription

    ? "You have enough scores, but an active subscription is required."

    : `Submit ${eligibility?.remaining || 0
      } more score(s) to qualify for this month’s draw.`
}
      </p>
    </div>

    <div className="min-w-[220px]">

      {/* Progress */}
      <div className="flex items-center justify-between mb-2">

        <span className="text-sm text-zinc-500">
          Progress
        </span>

        <span className="text-sm font-medium">
          {eligibility?.submittedScores || 0}/
          {eligibility?.requiredScores || 5}
        </span>

      </div>

      {/* Progress Bar */}
      <div className="w-full h-3 bg-zinc-100 rounded-full overflow-hidden">

        <div
          className="h-full bg-black rounded-full transition-all duration-500"
          style={{
            width: `${(
              ((eligibility?.submittedScores || 0) /
                (eligibility?.requiredScores || 5)) *
              100
            )}%`,
          }}
        />

      </div>

    </div>

  </div>

</div>

      {/* ----------------------------------- */}
      {/* Submit Score + Latest Scores */}
      {/* ----------------------------------- */}

      <div className="mt-10 grid lg:grid-cols-2 gap-8">

        {/* Submit Score */}
        <div className="p-8 border rounded-3xl bg-white shadow-sm">

          <h3 className="text-2xl font-semibold">
            Submit Score
          </h3>

          <p className="mt-2 text-zinc-500">
            Enter your latest golf performance
          </p>

          <form
            onSubmit={handleSubmitScore}
            className="mt-8 space-y-5"
          >

            <div>
              <label className="block text-sm font-medium mb-2">
                Score
              </label>

              <input
                type="number"
                name="score"
                placeholder="Enter score"
                value={form.score}
                onChange={handleChange}
                required
                className="w-full p-4 border rounded-2xl outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Date Played
              </label>

              <input
                type="date"
                name="scoreDate"
                value={form.scoreDate}
                onChange={handleChange}
                required
                className="w-full p-4 border rounded-2xl outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-black text-white font-medium hover:bg-zinc-800 transition disabled:opacity-50"
            >
              {loading
                ? "Submitting..."
                : "Submit Score"}
            </button>

          </form>

        </div>

        {/* Latest Scores */}
        <div className="p-8 border rounded-3xl bg-white shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="text-2xl font-semibold">
                Latest Scores
              </h3>

              <p className="mt-2 text-zinc-500">
                Your last 5 submitted scores
              </p>
            </div>

            <div className="text-sm text-zinc-500">
              {scores.length}/5
            </div>

          </div>

          <div className="mt-8 space-y-4">

            {scores.length > 0 ? (
              scores.map((score) => (
                <div
                  key={score.id}
                  className="flex items-center justify-between p-5 border rounded-2xl"
                >

                  <div>

                    <p className="text-2xl font-semibold">
                      {score.score}
                    </p>

                    <p className="mt-1 text-sm text-zinc-500">
                      Golf Score
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="text-sm text-zinc-500">
                      Played On
                    </p>

                    <p className="mt-1 font-medium">
                      {new Date(
                        score.score_date
                      ).toLocaleDateString()}
                    </p>

                  </div>

                </div>
              ))
            ) : (
              <div className="flex items-center justify-center h-[280px] text-zinc-500 border rounded-2xl">
                No scores submitted yet
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}