"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FiCheck } from "react-icons/fi";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";

const plans = {
  student: {
    free: {
      name: "Free Student", price: 0,
      features: ["Browse all approved tuitions", "Apply to unlimited tuitions", "Track application status", "Save up to 5 bookmarks"],
    },
    pro: {
      name: "Pro Student", price: 10,
      features: ["Everything in Free", "Unlimited saved tuitions", "Priority booking support", "Pro badge on profile"],
    },
  },
  tutor: {
    free: {
      name: "Free Tutor", price: 0,
      features: ["Post up to 2 tuitions", "Manage student applicants", "Public tutor profile", "Basic dashboard stats"],
    },
    pro: {
      name: "Pro Tutor", price: 15,
      features: ["Everything in Free", "Unlimited tuition posts", "Verified Pro badge", "Priority in listings"],
    },
  },
};

export default function PricingCards() {
  const router = useRouter();
  const { user, role, plan, loading } = useAuth();
  const [tab, setTab] = useState("student");
  const [busy, setBusy] = useState(false);
  const active = role === "student" || role === "tutor" ? role : tab;

  const subscribe = async () => {
    if (!user) {
      toast.info("Please sign in to subscribe");
      return router.push("/sign-in");
    }
    if (role === "admin") return toast.error("Admins don't need a plan");
    if (plan === "pro") return toast.info("You are already on the Pro plan");
    try {
      setBusy(true);
      const { url } = await api("/api/payments/create-checkout-session", { method: "POST", auth: true });
      window.location.href = url;
    } catch (e) {
      toast.error(e.message);
      setBusy(false);
    }
  };

  const proDisabled = busy || loading || (user && role !== active) || plan === "pro";

  return (
    <div>
      {/* Tabs: logged-in student/tutor sees only own role */}
      {!(role === "student" || role === "tutor") && (
        <div role="tablist" className="tabs tabs-box mx-auto mb-10 w-fit">
          {["student", "tutor"].map((r) => (
            <button key={r} role="tab" onClick={() => setTab(r)} className={`tab px-6 font-semibold capitalize ${tab === r ? "tab-active" : ""}`}>
              For {r}s
            </button>
          ))}
        </div>
      )}

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {["free", "pro"].map((k) => {
          const p = plans[active][k];
          const isPro = k === "pro";
          return (
            <div
              key={k}
              className={`relative flex h-full flex-col rounded-3xl border p-8 ${
                isPro ? "border-primary bg-primary text-primary-content shadow-xl" : "border-base-300 bg-base-100"
              }`}
            >
              {isPro && <span className="badge badge-accent absolute -top-3 right-6 font-bold">Most Popular</span>}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-4 text-5xl font-extrabold">
                ${p.price}
                <span className="text-base font-medium opacity-70"> {isPro ? "one-time" : "forever"}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <FiCheck className={`mt-0.5 shrink-0 ${isPro ? "text-accent" : "text-primary"}`} /> {f}
                  </li>
                ))}
              </ul>
              {isPro ? (
                <button onClick={subscribe} disabled={proDisabled} className="btn btn-accent mt-8 w-full rounded-full">
                  {busy ? <span className="loading loading-spinner loading-sm" /> : plan === "pro" && user ? "Current Plan" : "Subscribe with Stripe"}
                </button>
              ) : (
                <button disabled className="btn btn-outline mt-8 w-full rounded-full">
                  {user && plan === "free" && role === active ? "Current Plan" : "Free Forever"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}