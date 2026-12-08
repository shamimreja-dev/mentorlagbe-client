"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import ImageUpload from "@/components/ImageUpload";
import RoleBadge from "@/components/RoleBadge";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";

export default function ProfilePage() {
  const { user, role, plan, refetch } = useAuth();
  const [form, setForm] = useState({
    name: user.name || "",
    phone: user.phone || "",
    bio: user.bio || "",
    image: user.image || "",
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = "Name is required";
    if (form.phone && !/^(\+?88)?01[3-9]\d{8}$/.test(form.phone.trim())) er.phone = "Enter a valid Bangladeshi phone number";
    setErrors(er);
    if (Object.keys(er).length) return;

    try {
      setBusy(true);
      await api("/api/users/me", { method: "PUT", auth: true, body: form });
      await refetch(); // navbar + sidebar get the new name/photo
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title="Update Profile" sub="Keep your information up to date." />

      <div className="grid gap-6 xl:grid-cols-3">
        <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-8 xl:col-span-2">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Profile Picture</legend>
            <ImageUpload round value={form.image} onChange={(url) => setForm({ ...form, image: url })} />
          </fieldset>

          <div className="grid gap-x-5 gap-y-1 md:grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Full Name</legend>
              <input className="input w-full" value={form.name} onChange={set("name")} />
              {errors.name && <p className="text-xs text-error">{errors.name}</p>}
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Email</legend>
              <input className="input w-full" value={user.email} disabled />
            </fieldset>
            <fieldset className="fieldset md:col-span-2">
              <legend className="fieldset-legend">Phone</legend>
              <input className="input w-full" placeholder="017XXXXXXXX" value={form.phone} onChange={set("phone")} />
              {errors.phone && <p className="text-xs text-error">{errors.phone}</p>}
            </fieldset>
            <fieldset className="fieldset md:col-span-2">
              <legend className="fieldset-legend">Bio</legend>
              <textarea className="textarea h-28 w-full" placeholder="Tell something about yourself..." value={form.bio} onChange={set("bio")} />
            </fieldset>
          </div>

          <button disabled={busy} className="btn btn-primary rounded-full px-10">
            {busy ? <span className="loading loading-spinner loading-sm" /> : "Save Changes"}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-base-300 bg-base-100 p-6">
          <p className="text-sm font-bold uppercase tracking-wide opacity-60">Account</p>
          <div className="mt-4 space-y-3 text-sm">
            <p className="flex items-center justify-between"><span className="opacity-60">Role</span><RoleBadge role={role} /></p>
            {role !== "admin" && (
              <p className="flex items-center justify-between">
                <span className="opacity-60">Plan</span>
                <span className={`badge badge-soft font-semibold uppercase ${plan === "pro" ? "badge-success" : "badge-ghost"}`}>{plan}</span>
              </p>
            )}
          </div>
          {role !== "admin" && plan !== "pro" && (
            <Link href="/pricing" className="btn btn-accent mt-5 w-full rounded-full">Upgrade to Pro</Link>
          )}
        </aside>
      </div>
    </>
  );
}