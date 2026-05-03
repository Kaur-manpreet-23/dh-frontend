"use client";

import toast from "react-hot-toast";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { loginUser } from "@/services/auth.service";

export default function Login() {
  const router = useRouter();
  const params = useSearchParams();

  const [loading, setLoading] = useState(false);
  const hasShown = useRef(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // 🔥 Show signup success toast ONCE
  useEffect(() => {
    if (hasShown.current) return;

    if (params.get("signup") === "success") {
      toast.success("Signup successful 🎉 Please login");
      hasShown.current = true;

      // 🔥 clean URL
      router.replace("/auth/login");
    }
  }, [params]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await loginUser(form);

      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.user.name);
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      if (data.user.isAdmin) {
  router.push("/admin?login=success");
} else {
  router.push("/dashboard?login=success");
}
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
          Welcome Back
        </h1>
        <p className="text-sm text-zinc-500 text-center mt-2">
          Login to continue your journey
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-black text-white font-medium hover:bg-zinc-800 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="my-6 text-center text-sm text-zinc-400">OR</div>

        <p className="text-sm text-center">
          Don’t have an account?{" "}
          <Link href="/auth/signup" className="font-medium underline">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
}