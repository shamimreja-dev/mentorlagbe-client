"use client";
import Link from "next/link";
import { toast } from "sonner";
import { FiBookmark } from "react-icons/fi";
import PageHeader from "@/components/dashboard/PageHeader";
import DataState from "@/components/dashboard/DataState";
import TuitionCard from "@/components/TuitionCard";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";

export default function SavedTuitions() {
  const { plan } = useAuth();
  const { data, loading, error, reload } = useApi("/api/users/bookmarks");

  const remove = async (id) => {
    try {
      await api(`/api/users/bookmarks/${id}`, { method: "POST", auth: true });
      toast.success("Removed from saved tuitions");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  const count = data?.items?.length || 0;

  return (
    <>
      <PageHeader
        title="Saved Tuitions"
        sub={plan === "pro" ? "Unlimited bookmarks with your Pro plan." : `Free plan: ${count}/5 bookmarks used.`}
        action={plan !== "pro" && <Link href="/pricing" className="btn btn-accent btn-sm rounded-full">Go Unlimited</Link>}
      />
      <DataState loading={loading} error={error} isEmpty={!count} emptyText="No saved tuitions yet. Tap 'Save for later' on any tuition.">
        <div className="grid gap-6 sm:grid-cols-2 2xl:grid-cols-3">
          {data?.items?.map((t) => (
            <div key={t._id} className="flex flex-col gap-2">
              <TuitionCard t={t} />
              <button onClick={() => remove(t._id)} className="btn btn-ghost btn-sm text-error"><FiBookmark /> Remove</button>
            </div>
          ))}
        </div>
      </DataState>
    </>
  );
}