"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FiEye, FiEyeOff } from "react-icons/fi";
import AuthShell from "@/components/AuthShell";
import GoogleButton from "@/components/GoogleButton";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const demo = [
  { label: "Admin", email: "admin@mentorlagbe.com", password: "Admin@123" },
  { label: "Tutor", email: "rahim@tutor.com", password: "Tutor@123" },
  { label: "Student", email: "ayesha@student.com", password: "Student@123" },
];

export default function SignInPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  // Active demo role
  const [activeDemo, setActiveDemo] = useState("");

  useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [user, router]);

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setActiveDemo("");
  };

  const validate = () => {
    const e = {};
    if (!form.email) e.email = "Email is required";
    else if (!emailRe.test(form.email)) e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    const { error } = await authClient.signIn.email({ email: form.email, password: form.password });
    setBusy(false);
    if (error) return toast.error(error.message || "Invalid email or password");
    clearToken();
    toast.success("Welcome back! Signed in successfully");
    router.replace("/dashboard");
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue to your dashboard.">
      <GoogleButton />

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Email</legend>
          <input type="email" className="input w-full" placeholder="you@example.com" value={form.email} onChange={set("email")} />
          {errors.email && <p className="text-xs text-error">{errors.email}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Password</legend>
          <div className="relative">
            <input type={show ? "text" : "password"} className="input w-full pr-11" placeholder="Your password" value={form.password} onChange={set("password")} />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60" aria-label="Toggle password">
              {show ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-error">{errors.password}</p>}
        </fieldset>

        <button disabled={busy} className="btn btn-primary w-full rounded-full">
          {busy ? <span className="loading loading-spinner loading-sm" /> : "Sign In"}
        </button>
      </form>

      {/* Quick demo login for recruiters / evaluators */}
      <div className="mt-6 rounded-xl border border-dashed border-base-300 bg-base-200 p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide opacity-60">Quick demo login</p>
        <div className="flex flex-wrap gap-2">
          {demo.map((d) => (
            <button
              key={d.label}
              type="button"
              onClick={() => {
                setForm({ email: d.email, password: d.password });
                setActiveDemo(d.label);
              }}
              className={`btn btn-xs rounded-full transition-all duration-200 ${
                activeDemo === d.label
                  ? "bg-[#4F32D8] text-white border-[#4F32D8] hover:bg-[#4328C0]"
                  : "btn-outline"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm">
        New to MentorLagbe? <Link href="/sign-up" className="font-semibold text-primary hover:underline">Create account</Link>
      </p>
    </AuthShell>
  );
}