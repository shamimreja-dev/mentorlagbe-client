"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

const phoneRe = /^(\+?88)?01[3-9]\d{8}$/;

export default function ApplyModal({ tuition, open, onClose, onApplied }) {
  const [form, setForm] = useState({ studentPhone: "", preferredSchedule: "", studentNote: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!phoneRe.test(form.studentPhone.trim())) er.studentPhone = "Enter a valid Bangladeshi phone number";
    if (!form.preferredSchedule.trim()) er.preferredSchedule = "Preferred schedule is required";
    setErrors(er);
    if (Object.keys(er).length) return;

    try {
      setBusy(true);
      await api("/api/applications", { method: "POST", auth: true, body: { tuitionId: tuition._id, ...form } });
      toast.success("Application submitted successfully!");
      onApplied();
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <dialog className={`modal ${open ? "modal-open" : ""}`}>
      <div className="modal-box max-w-lg">
        <h3 className="text-xl font-extrabold">Apply for Tuition</h3>
        <p className="mt-1 line-clamp-1 text-sm opacity-70">{tuition.title}</p>

        <form onSubmit={submit} className="mt-5 space-y-3" noValidate>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Phone Number</legend>
            <input className="input w-full" placeholder="017XXXXXXXX" value={form.studentPhone} onChange={set("studentPhone")} />
            {errors.studentPhone && <p className="text-xs text-error">{errors.studentPhone}</p>}
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Preferred Schedule</legend>
            <input className="input w-full" placeholder="e.g. Sat, Mon, Wed - 6 PM" value={form.preferredSchedule} onChange={set("preferredSchedule")} />
            {errors.preferredSchedule && <p className="text-xs text-error">{errors.preferredSchedule}</p>}
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Learning Note (optional)</legend>
            <textarea className="textarea h-24 w-full" placeholder="What do you want to improve?" value={form.studentNote} onChange={set("studentNote")} />
          </fieldset>

          <div className="modal-action">
            <button type="button" onClick={onClose} className="btn btn-ghost rounded-full">Cancel</button>
            <button disabled={busy} className="btn btn-primary rounded-full px-8">
              {busy ? <span className="loading loading-spinner loading-sm" /> : "Submit Application"}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  );
}