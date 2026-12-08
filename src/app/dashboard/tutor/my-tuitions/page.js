"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import PageHeader from "@/components/dashboard/PageHeader";
import DataState from "@/components/dashboard/DataState";
import StatusBadge from "@/components/dashboard/StatusBadge";
import ConfirmModal from "@/components/dashboard/ConfirmModal";
import TuitionForm from "@/components/dashboard/TuitionForm";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { fmtDate, money } from "@/lib/utils";

export default function MyTuitions() {
  const { data, loading, error, reload } = useApi("/api/tuitions/mine/list");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  const run = async (fn, okMsg, after) => {
    try {
      setBusy(true);
      await fn();
      toast.success(okMsg);
      after?.();
      reload();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  };

  const toggle = (t) =>
    run(() => api(`/api/tuitions/${t._id}/toggle`, { method: "PATCH", auth: true }), t.isActive ? "Tuition closed" : "Tuition activated");

  const save = (values) =>
    run(
      () => api(`/api/tuitions/${editing._id}`, { method: "PUT", auth: true, body: values }),
      "Updated and sent for admin re-approval",
      () => setEditing(null)
    );

  const remove = () =>
    run(() => api(`/api/tuitions/${deleting._id}`, { method: "DELETE", auth: true }), "Tuition deleted", () => setDeleting(null));

  return (
    <>
      <PageHeader
        title="My Tuitions"
        sub="Edit, close or delete your tuition posts."
        action={<Link href="/dashboard/tutor/post-tuition" className="btn btn-primary btn-sm rounded-full">+ New Tuition</Link>}
      />

      <DataState loading={loading} error={error} isEmpty={!data?.length} emptyText="You have not posted any tuition yet.">
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr><th>Tuition</th><th>Fee</th><th>Created</th><th>Approval</th><th>Active</th><th className="text-right">Actions</th></tr>
            </thead>
            <tbody>
              {data?.map((t) => (
                <tr key={t._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={t.bannerImage || `https://picsum.photos/seed/${t._id}/200/120`} alt="" className="h-12 w-16 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold">{t.title}</p>
                        <p className="text-xs opacity-60">{t.subject} · {t.mode}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap font-semibold">{money(t.monthlyFee)}</td>
                  <td className="whitespace-nowrap">{fmtDate(t.createdAt)}</td>
                  <td><StatusBadge status={t.approvalStatus} /></td>
                  <td>
                    <input type="checkbox" className="toggle toggle-success toggle-sm" checked={!!t.isActive} onChange={() => toggle(t)} aria-label="Toggle active" />
                  </td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditing(t)} className="btn btn-outline btn-xs rounded-full"><FiEdit2 /> Edit</button>
                      <button onClick={() => setDeleting(t)} className="btn btn-error btn-outline btn-xs rounded-full"><FiTrash2 /> Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>

      {/* Edit modal */}
      {editing && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-3xl">
            <h3 className="mb-4 text-xl font-extrabold">Edit Tuition</h3>
            <TuitionForm initial={editing} onSubmit={save} busy={busy} submitLabel="Save Changes" />
          </div>
          <div className="modal-backdrop" onClick={() => setEditing(null)} />
        </dialog>
      )}

      <ConfirmModal
        open={!!deleting}
        title="Delete this tuition?"
        text="This will also remove all applications of this tuition. This cannot be undone."
        confirmText="Delete"
        busy={busy}
        onConfirm={remove}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}