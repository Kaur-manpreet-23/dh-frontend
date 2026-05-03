"use client";

import {
  useEffect,
  useState,
} from "react";

export default function WinnersPage() {

  const [winners, setWinners] =
    useState<any[]>([]);

  useEffect(() => {

    fetchWinners();

  }, []);

  const fetchWinners =
    async () => {

      const res = await fetch(
        "http://localhost:5000/api/winners"
      );

      const data =
        await res.json();

      setWinners(data);
    };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      {/* Header */}
      <div>

        <h1 className="text-5xl font-semibold tracking-tight">
          Winners
        </h1>

        <p className="mt-4 text-lg text-zinc-600">
          Celebrating our lucky winners 🎉
        </p>

      </div>

      {/* Winners */}
      <div className="mt-12 grid md:grid-cols-2 gap-8">

        {winners.map((winner) => (

          <div
            key={winner.id}
            className="p-8 border rounded-3xl bg-white shadow-sm"
          >

            <p className="text-sm uppercase tracking-wide text-zinc-500">
              Winner
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              🏆 {winner.name}
            </h2>

            <p className="mt-4 text-zinc-600">
              {winner.month} {winner.year}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}