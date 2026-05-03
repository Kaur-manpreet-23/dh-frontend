"use client";

import Link from "next/link";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  useEffect,
  useState,
} from "react";

export default function Navbar() {

  const pathname = usePathname();
  const router = useRouter();

  const [mounted, setMounted] =
    useState(false);

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [isAdmin, setIsAdmin] =
    useState(false);

  const [userInitial, setUserInitial] =
    useState("U");

  /* ---------------------------------- */
  /* Load Auth State */
  /* ---------------------------------- */

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    const storedUser =
      localStorage.getItem("user");

    setIsLoggedIn(!!token);

    if (storedUser) {

      try {

        const parsedUser =
          JSON.parse(storedUser);

        setIsAdmin(
          parsedUser.isAdmin
        );

        if (parsedUser.name) {

          setUserInitial(
            parsedUser.name
              .charAt(0)
              .toUpperCase()
          );
        }

      } catch (err) {

        console.error(
          "Invalid user JSON"
        );

        localStorage.removeItem(
          "user"
        );
      }
    }

    // 🔥 Prevent hydration flicker
    setMounted(true);

  }, [pathname]);

  /* ---------------------------------- */
  /* Public Links */
  /* ---------------------------------- */

  const publicLinks = [
    {
      name: "How It Works",
      href: "/how-it-works",
    },
    {
      name: "Charities",
      href: "/charities",
    },
    {
      name: "Pricing",
      href: "/subscribe",
    },
  ];

  /* ---------------------------------- */
  /* User Links */
  /* ---------------------------------- */

  const privateLinks = [
    {
      name: "Dashboard",
      href: "/dashboard",
    },
    {
      name: "Subscription",
      href: "/subscribe",
    },
  ];

  /* ---------------------------------- */
  /* Admin Links */
  /* ---------------------------------- */

  const adminLinks = [
    {
      name: "Overview",
      href: "/admin",
    },
    {
      name: "Draws",
      href: "/admin/draws",
    },
    {
      name: "Winners",
      href: "/winners",
    },
  ];

  /* ---------------------------------- */
  /* Dynamic Links */
  /* ---------------------------------- */

  const navLinks = isLoggedIn
    ? isAdmin
      ? adminLinks
      : privateLinks
    : publicLinks;

  /* ---------------------------------- */
  /* Logout */
  /* ---------------------------------- */

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    router.push("/");
  };

  /* ---------------------------------- */
  /* Prevent Flicker */
  /* ---------------------------------- */

  if (!mounted) return null;

  return (
    <nav className="w-full sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">

      <div className="max-w-[1600px] mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}
        <Link
          href={
            isAdmin
              ? "/admin"
              : "/"
          }
          className="text-3xl font-semibold tracking-tight"
        >
          Digital Heroes
        </Link>

        {/* Right Section */}
        <div className="flex items-center gap-10">

          {/* Navigation Links */}
          <div className="flex items-center gap-8">

            {navLinks.map((link) => (

              <Link
                key={link.href}
                href={link.href}
                className={`transition text-lg ${
                  pathname === link.href
                    ? "text-black font-medium"
                    : "text-zinc-500 hover:text-black"
                }`}
              >
                {link.name}
              </Link>

            ))}

          </div>

          {/* Auth Section */}
          {isLoggedIn ? (

            <div className="flex items-center gap-5">

              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-semibold">

                {userInitial}

              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="px-6 py-3 rounded-full border border-zinc-300 hover:bg-zinc-100 transition text-lg"
              >
                Logout
              </button>

            </div>

          ) : (

            <div className="flex items-center gap-4">

              {/* Login */}
              <Link
                href="/auth/login"
                className="px-5 py-3 rounded-full border border-zinc-300 hover:bg-zinc-100 transition"
              >
                Login
              </Link>

              {/* CTA */}
              <Link
                href="/auth/signup"
                className="px-5 py-3 rounded-full bg-black text-white hover:bg-zinc-800 transition"
              >
                Get Started
              </Link>

            </div>

          )}

        </div>

      </div>

    </nav>
  );
}