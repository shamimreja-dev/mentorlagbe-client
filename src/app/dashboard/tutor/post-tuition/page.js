"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import TuitionForm from "@/components/dashboard/TuitionForm";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";

const FREE_LIMIT = 2;

export default function PostTuition() {
  const router = useRouter();
  const { plan } = useAuth();
  const { data: mine } = useApi("/api/tuitions/mine/list");
  const [busy, setBusy] = useState(false);

  const used = mine?.length ?? 0;
  const blocked = plan !== "pro" && used >= FREE_LIMIT;

  const submit = async (values) => {
    try {
      setBusy(true);
      await api("/api/tuitions", { method: "POST", auth: true, body: values });
      toast.success("Tuition posted! Waiting for admin approval.");
      router.push("/dashboard/tutor/my-tuitions");
    } catch (e) {
      toast.error(e.message);
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title="Post a Tuition" sub="Your post will go live after admin approval." />

      {plan !== "pro" && (
        <div role="alert" className={`alert mb-6 ${blocked ? "alert-error" : "alert-info"} alert-soft`}>
          <span>
            Free plan: <b>{used}/{FREE_LIMIT}</b> posts used.{" "}
            {blocked && <Link href="/pricing" className="font-bold underline">Upgrade to Pro for unlimited posts.</Link>}
          </span>
        </div>
      )}

      <div className="rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-8">
        <TuitionForm onSubmit={submit} busy={busy || blocked} submitLabel="Post Tuition" />
      </div>
    </>
  );
}