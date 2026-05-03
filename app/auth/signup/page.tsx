"use client";

import toast from "react-hot-toast";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signupUser } from "@/services/auth.service";

export default function Signup() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    charity: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signupUser({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      // 🔥 Redirect with query (toast will show in login page)
      router.push("/auth/login?signup=success");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-md p-8 border rounded-2xl shadow-sm bg-white dark:bg-zinc-900">

        <h1 className="text-2xl font-semibold text-center">
          Create your account
        </h1>
        <p className="text-sm text-zinc-500 text-center mt-2">
          Start playing, winning, and giving back
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          <input
            name="name"
            type="text"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg bg-transparent"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg bg-transparent"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg bg-transparent"
          />

          <select
            name="charity"
            value={form.charity}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg bg-transparent"
          >
            <option value="">Select a charity</option>
            <option value="1">Hope Foundation</option>
            <option value="2">Green Earth</option>
            <option value="3">Health First</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-black text-white font-medium hover:bg-zinc-800 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>

        </form>

        <div className="my-6 text-center text-sm text-zinc-400">OR</div>

        <p className="text-sm text-center">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}