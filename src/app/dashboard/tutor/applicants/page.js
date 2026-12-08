"use client";
import { useState } from "react";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import DataState from "@/components/dashboard/DataState";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { fmtDate } from "@/lib/utils";

export default function Applicants() {
  const { data, loading, error, reload } = useApi("/api/applications/tutor");
  const [busyId, setBusyId] = useState(null);

  const setStatus = async (a, status) => {
    try {
      setBusyId(a._id);
      await api(`/api/applications/${a._id}/status`, { method: "PATCH", auth: true, body: { status } });
      toast.success(`Application ${status}`);
      reload();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <PageHeader title="Applicants" sub="Students who applied to your tuition posts." />
      <DataState loading={loading} error={error} isEmpty={!data?.length} emptyText="No applications received yet.">
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr><th>Student</th><th>Phone</th><th>Tuition</th><th>Schedule</th><th>Note</th><th>Status</th><th className="text-right">Action</th></tr>
            </thead>
            <tbody>
              {data?.map((a) => (
                <tr key={a._id}>
                  <td>
                    <p className="font-semibold">{a.studentName}</p>
                    <p className="text-xs opacity-60">{a.studentEmail}</p>
                  </td>
                  <td className="whitespace-nowrap">{a.studentPhone}</td>
                  <td className="min-w-40">
                    <p className="font-medium">{a.tuitionTitle}</p>
                    <p className="text-xs opacity-60">{fmtDate(a.appliedAt)}</p>
                  </td>
                  <td className="min-w-36">{a.preferredSchedule}</td>
                  <td className="min-w-48 max-w-64 text-sm opacity-75">{a.studentNote || "-"}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <button
                        disabled={busyId === a._id || a.status === "accepted"}
                        onClick={() => setStatus(a, "accepted")}
                        className="btn btn-success btn-xs rounded-full"
                      >Accept</button>
                      <button
                        disabled={busyId === a._id || a.status === "rejected"}
                        onClick={() => setStatus(a, "rejected")}
                        className="btn btn-error btn-outline btn-xs rounded-full"
                      >Reject</button>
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