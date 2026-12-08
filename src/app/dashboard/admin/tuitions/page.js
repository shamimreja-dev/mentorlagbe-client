"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import DataState from "@/components/dashboard/DataState";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { fmtDate, money } from "@/lib/utils";

const tabs = ["all", "pending", "approved", "rejected"];

export default function AdminTuitions() {
  const { data, loading, error, reload } = useApi("/api/admin/tuitions");
  const [tab, setTab] = useState("all");
  const [busyId, setBusyId] = useState(null);

  const list = (data || []).filter((t) => tab === "all" || t.approvalStatus === tab);

  const setStatus = async (t, status) => {
    try {
      setBusyId(t._id);
      await api(`/api/admin/tuitions/${t._id}/status`, { method: "PATCH", auth: true, body: { status } });
      toast.success(`Tuition ${status}`);
      reload();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <PageHeader title="Tuition Approval" sub="Approve or reject tuition posts submitted by tutors." />

      <div role="tablist" className="tabs tabs-box mb-5 w-fit max-w-full overflow-x-auto">
        {tabs.map((k) => (
          <button key={k} role="tab" onClick={() => setTab(k)} className={`tab font-semibold capitalize ${tab === k ? "tab-active" : ""}`}>
            {k}
          </button>
        ))}
      </div>

      <DataState loading={loading} error={error} isEmpty={!list.length} emptyText="No tuitions in this category.">
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr><th>Tuition</th><th>Tutor</th><th>Fee</th><th>Created</th><th>Status</th><th className="text-right">Action</th></tr>
            </thead>
            <tbody>
              {list.map((t) => (
                <tr key={t._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={t.bannerImage || `https://picsum.photos/seed/${t._id}/200/120`} alt="" className="h-12 w-16 rounded-lg object-cover" />
                      <div>
                        <Link href={`/tuitions/${t._id}`} className="font-semibold hover:text-primary">{t.title}</Link>
                        <p className="text-xs opacity-60">{t.subject} · {t.classLevel} · {t.mode}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <p className="font-medium">{t.tutorName}</p>
                    <p className="text-xs opacity-60">{t.tutorEmail}</p>
                  </td>
                  <td className="whitespace-nowrap font-semibold">{money(t.monthlyFee)}</td>
                  <td className="whitespace-nowrap">{fmtDate(t.createdAt)}</td>
                  <td><StatusBadge status={t.approvalStatus} /></td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <button disabled={busyId === t._id || t.approvalStatus === "approved"} onClick={() => setStatus(t, "approved")} className="btn btn-success btn-xs rounded-full">Approve</button>
                      <button disabled={busyId === t._id || t.approvalStatus === "rejected"} onClick={() => setStatus(t, "rejected")} className="btn btn-error btn-outline btn-xs rounded-full">Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </>
  );
}