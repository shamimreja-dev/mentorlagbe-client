"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { FiTrash2 } from "react-icons/fi";
import PageHeader from "@/components/dashboard/PageHeader";
import DataState from "@/components/dashboard/DataState";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ConfirmModal from "@/components/dashboard/ConfirmModal";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { fmtDate, money } from "@/lib/utils";

export default function MyApplications() {
  const { data, loading, error, reload } = useApi("/api/applications/mine");
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const cancel = async () => {
    try {
      setBusy(true);
      await api(`/api/applications/${target._id}`, { method: "DELETE", auth: true });
      toast.success("Application cancelled");
      setTarget(null);
      reload();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title="My Applications" sub="Track every tuition you applied for." />
      <DataState loading={loading} error={error} isEmpty={!data?.length} emptyText="You have not applied to any tuition yet.">
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr><th>Tuition</th><th>Tutor</th><th>Fee</th><th>Applied</th><th>Status</th><th className="text-right">Action</th></tr>
            </thead>
            <tbody>
              {data?.map((a) => (
                <tr key={a._id}>
                  <td>
                    <Link href={`/tuitions/${a.tuitionId}`} className="font-semibold hover:text-primary">{a.tuitionTitle}</Link>
                    <p className="text-xs opacity-60">{a.subject}</p>
                  </td>
                  <td>
                    <p className="font-medium">{a.tutorName}</p>
                    <p className="text-xs opacity-60">{a.tutorEmail}</p>
                  </td>
                  <td className="whitespace-nowrap font-semibold">{money(a.monthlyFee)}</td>
                  <td className="whitespace-nowrap">{fmtDate(a.appliedAt)}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td className="text-right">
                    {a.status === "pending" && (
                      <button onClick={() => setTarget(a)} className="btn btn-error btn-outline btn-xs rounded-full"><FiTrash2 /> Cancel</button>
                    )}
                    {a.status === "accepted" && (
                      <Link href={`/tuitions/${a.tuitionId}`} className="btn btn-primary btn-outline btn-xs rounded-full">Write Review</Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>

      <ConfirmModal
        open={!!target}
        title="Cancel application?"
        text={`Your application for "${target?.tuitionTitle}" will be removed.`}
        confirmText="Yes, cancel"
        busy={busy}
        onConfirm={cancel}
        onClose={() => setTarget(null)}
      />
    </>
  );
}