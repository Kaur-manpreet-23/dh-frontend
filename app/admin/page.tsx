"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function AdminDashboard() {

  const [loading, setLoading] =
    useState(false);

  const handleGenerateEntries =
    async () => {

      setLoading(true);

      try {

        const token =
          localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/draws/generate-entries",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        const data =
          await res.json();

        if (!res.ok) {
          throw new Error(
            data.message
          );
        }

        toast.success(
          "Entries generated 🎉"
        );

      } catch (err: any) {

        toast.error(
          err.message
        );

      } finally {

        setLoading(false);
      }
    };

  const handlePickWinner =
    async () => {

      setLoading(true);

      try {

        const token =
          localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/admin/draws/pick-winner",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        const data =
          await res.json();

        if (!res.ok) {
          throw new Error(
            data.message
          );
        }

        toast.success(
          `Winner Selected: User ${data.winnerUserId}`
        );

      } catch (err: any) {

        toast.error(
          err.message
        );

      } finally {

        setLoading(false);
      }
    };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      <h1 className="text-5xl font-semibold">
        Admin Dashboard
      </h1>

      <p className="mt-4 text-zinc-600">
        Manage draws and winners
      </p>

      <div className="mt-10 grid md:grid-cols-2 gap-8">

        {/* Generate Entries */}
        <div className="p-8 border rounded-3xl bg-white shadow-sm">

          <h2 className="text-2xl font-semibold">
            Generate Draw Entries
          </h2>

          <p className="mt-3 text-zinc-500">
            Find all eligible users and
            create draw entries.
          </p>

          <button
            onClick={
              handleGenerateEntries
            }
            disabled={loading}
            className="mt-8 px-6 py-4 rounded-2xl bg-black text-white hover:bg-zinc-800"
          >
            Generate Entries
          </button>

        </div>

        {/* Pick Winner */}
        <div className="p-8 border rounded-3xl bg-white shadow-sm">

          <h2 className="text-2xl font-semibold">
            Pick Winner
          </h2>

          <p className="mt-3 text-zinc-500">
            Randomly select a winner from
            generated entries.
          </p>

          <button
            onClick={
              handlePickWinner
            }
            disabled={loading}
            className="mt-8 px-6 py-4 rounded-2xl bg-black text-white hover:bg-zinc-800"
          >
            Pick Winner
          </button>

        </div>

      </div>

    </div>
  );
}