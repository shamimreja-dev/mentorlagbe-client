"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FiBookOpen, FiEye, FiEyeOff, FiUsers } from "react-icons/fi";
import AuthShell from "@/components/AuthShell";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUpPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [user, router]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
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
    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email,
      password: form.password,
      role: form.role,
    });
    setBusy(false);
    if (error) return toast.error(error.message || "Sign up failed");
    clearToken();
    toast.success("Account created! Welcome to MentorLagbe 🎉");
    router.replace("/dashboard");
  };

  return (
    <AuthShell title="Create your account" subtitle="Choose your role and start in under a minute.">
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div>
          <p className="mb-2 text-sm font-semibold">I want to join as</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { r: "student", label: "Student", Icon: FiBookOpen },
              { r: "tutor", label: "Tutor", Icon: FiUsers },
            ].map(({ r, label, Icon }) => (
              <label
                key={r}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-3 text-sm transition ${
                  form.role === r
                    ? "border-primary bg-primary/10 font-semibold text-primary"
                    : "border-base-300 hover:border-primary/50"
                }`}
              >
                <input type="radio" name="role" value={r} checked={form.role === r} onChange={set("role")} className="sr-only" />
                <Icon /> {label}
              </label>
            ))}
          </div>
        </div>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Full Name</legend>
          <input className="input w-full" placeholder="Your full name" value={form.name} onChange={set("name")} />
          {errors.name && <p className="text-xs text-error">{errors.name}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Email</legend>
          <input type="email" className="input w-full" placeholder="you@example.com" value={form.email} onChange={set("email")} />
          {errors.email && <p className="text-xs text-error">{errors.email}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Password</legend>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              className="input w-full pr-11"
              placeholder="At least 6 characters"
              value={form.password}
              onChange={set("password")}
            />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60" aria-label="Toggle password">
              {show ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-error">{errors.password}</p>}
        </fieldset>

        <button disabled={busy} className="btn btn-primary w-full rounded-full">
          {busy ? <span className="loading loading-spinner loading-sm" /> : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        Already have an account? <Link href="/sign-in" className="font-semibold text-primary hover:underline">Sign In</Link>
      </p>
    </AuthShell>
  );
}