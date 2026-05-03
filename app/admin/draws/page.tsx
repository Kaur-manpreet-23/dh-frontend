"use client";

import { useEffect, useState } from "react";

import toast from "react-hot-toast";

export default function AdminDrawsPage() {

  const [loading, setLoading] =
    useState(false);

  const [draw, setDraw] =
    useState<any>(null);

  const [stats, setStats] =
    useState({
      entries: 0,
    });

  /* ---------------------------------- */
  /* Fetch Current Draw */
  /* ---------------------------------- */

  const fetchCurrentDraw =
    async () => {

      try {

        const token =
          localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/admin/draws/current",
          {
            headers: {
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

        setDraw(data.draw);

        setStats({
          entries:
            data.entries || 0,
        });

      } catch (err: any) {

        toast.error(
          err.message
        );
      }
    };

  useEffect(() => {
    fetchCurrentDraw();
  }, []);

  /* ---------------------------------- */
  /* Generate Entries */
  /* ---------------------------------- */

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
          `Entries generated (${data.entriesCreated}) 🎉`
        );

        fetchCurrentDraw();

      } catch (err: any) {

        toast.error(
          err.message
        );

      } finally {

        setLoading(false);
      }
    };

  /* ---------------------------------- */
  /* Pick Winner */
  /* ---------------------------------- */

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
          `Winner Selected: User ${data.winnerUserId} 🏆`
        );

        fetchCurrentDraw();

      } catch (err: any) {

        toast.error(
          err.message
        );

      } finally {

        setLoading(false);
      }
    };

  /* ---------------------------------- */
  /* Create Draw */
  /* ---------------------------------- */

  const handleCreateDraw =
    async () => {

      setLoading(true);

      try {

        const token =
          localStorage.getItem("token");

        const currentDate =
          new Date();

        const month =
          currentDate.toLocaleString(
            "default",
            {
              month: "long",
            }
          );

        const year =
          currentDate.getFullYear();

        const res = await fetch(
          "http://localhost:5000/api/admin/draws",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },

            body: JSON.stringify({
              month,
              year,
              drawType: "random",
            }),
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
          "Draw created 🎉"
        );

        fetchCurrentDraw();

      } catch (err: any) {

        toast.error(
          err.message
        );

      } finally {

        setLoading(false);
      }
    };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Header */}
      <div>

        <h1 className="text-5xl font-semibold tracking-tight">
          Draw Management
        </h1>

        <p className="mt-4 text-lg text-zinc-600">
          Manage monthly draws and winners
        </p>

      </div>

      {/* Current Draw */}
      <div className="mt-10 p-8 border rounded-3xl bg-white shadow-sm">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          {/* Left */}
          <div>

            <p className="text-sm uppercase tracking-wide text-zinc-500">
              Current Draw
            </p>

            {draw ? (
              <>
                <h2 className="mt-3 text-4xl font-semibold">
                  {draw.month} {draw.year}
                </h2>

                <div className="mt-5 space-y-2 text-zinc-600">

                  <p>
                    Draw Type:
                    <span className="ml-2 font-medium text-black capitalize">
                      {draw.draw_type}
                    </span>
                  </p>

                  <p>
                    Entries:
                    <span className="ml-2 font-medium text-black">
                      {stats.entries}
                    </span>
                  </p>

                  <p>
                    Status:
                    <span
                      className={`ml-2 font-medium ${
                        draw.is_published
                          ? "text-green-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {draw.is_published
                        ? "Published"
                        : "Active"}
                    </span>
                  </p>

                </div>
              </>
            ) : (
              <>
                <h2 className="mt-3 text-3xl font-semibold">
                  No Active Draw
                </h2>

                <p className="mt-3 text-zinc-600">
                  Create a draw to begin
                </p>
              </>
            )}

          </div>

          {/* Right Actions */}
          <div className="flex flex-col gap-4 min-w-[260px]">

            {!draw && (
              <button
                onClick={
                  handleCreateDraw
                }
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-black text-white hover:bg-zinc-800 transition"
              >
                Create Draw
              </button>
            )}

            {draw && !draw.is_published && (
              <>
                <button
                  onClick={
                    handleGenerateEntries
                  }
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-black text-white hover:bg-zinc-800 transition"
                >
                  Generate Entries
                </button>

                <button
                  onClick={
                    handlePickWinner
                  }
                  disabled={loading}
                  className="w-full py-4 rounded-2xl border border-zinc-300 hover:bg-zinc-100 transition"
                >
                  Pick Winner
                </button>
              </>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}