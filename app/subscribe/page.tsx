"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { useRouter } from "next/navigation";

const plans = [
  {
    name: "15_days",
    label: "15 Days",
    amount: 19900, // paise
    desc: "Perfect to try the platform",
  },
  {
    name: "monthly",
    label: "Monthly",
    amount: 49900,
    desc: "Best for regular players",
  },
  {
    name: "yearly",
    label: "Yearly",
    amount: 499900,
    desc: "Maximum value & savings",
  },
];

export default function Subscribe() {
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  const handleSubscribe = async (plan: typeof plans[0]) => {
    setLoading(plan.name);

    try {
      // 1. Create order on the backend
      const order = await apiFetch("/payment/create-order", {
        method: "POST",
        body: JSON.stringify({ amount: plan.amount }),
      });

      // 2. Configure Razorpay Options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        order_id: order.order_id,
        name: "Digital Heroes",
        description: plan.label,
        handler: async function (response: any) {
          try {
            // 3. Verify payment AND trigger subscription creation
            await apiFetch("/payment/verify", {
              method: "POST",
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                plan: plan.name, // 👈 SYNC: Sends plan name to activate subscription
              }),
            });

            toast.success("Subscription activated 🎉");
            router.push("/dashboard?sub=success");
          } catch (err: any) {
            toast.error("Payment verified but activation failed. Contact support.");
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(null);
            toast.error("Payment cancelled");
          },
        },
        theme: { color: "#000000" },
      };

      // 4. Open the Modal
      const rzp = new (window as any).Razorpay(options);
      
      rzp.on("payment.failed", function (response: any) {
        toast.error(response.error.description || "Payment failed");
        setLoading(null);
      });

      rzp.open();

    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
      setLoading(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-semibold">Choose Your Plan</h1>
        <p className="mt-4 text-zinc-600">
          Start playing, winning, and making an impact
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="p-8 border rounded-2xl shadow-sm bg-white hover:shadow-md transition dark:bg-zinc-900 dark:border-zinc-800"
          >
            <h2 className="text-xl font-semibold">{plan.label}</h2>
            <p className="mt-2 text-3xl font-bold">
              ₹{plan.amount / 100}
            </p>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">{plan.desc}</p>

            <button
              disabled={!!loading}
              onClick={() => handleSubscribe(plan)}
              className={`mt-6 w-full py-3 rounded-lg bg-black text-white hover:bg-zinc-800 transition dark:bg-white dark:text-black dark:hover:bg-zinc-200 ${
                loading === plan.name ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading === plan.name ? "Processing..." : "Subscribe"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}