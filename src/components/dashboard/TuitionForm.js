"use client";
import { useState } from "react";
import ImageUpload from "../ImageUpload";
import { CLASS_LEVELS, SUBJECTS } from "@/lib/constants";

const empty = {
  title: "", subject: SUBJECTS[0], classLevel: CLASS_LEVELS[0], mode: "Online",
  location: "", monthlyFee: "", daysPerWeek: "3", description: "", bannerImage: "",
};

function Field({ label, error, children }) {
  return (
    <fieldset className="fieldset">
      <legend className="fieldset-legend">{label}</legend>
      {children}
      {error && <p className="text-xs text-error">{error}</p>}
    </fieldset>
  );
}

export default function TuitionForm({ initial, onSubmit, busy, submitLabel = "Submit" }) {
  const [f, setF] = useState({ ...empty, ...initial });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    const days = Number(f.daysPerWeek);
    if (f.title.trim().length < 5) er.title = "Title must be at least 5 characters";
    if (!f.location.trim()) er.location = "Location / platform is required";
    if (!(Number(f.monthlyFee) > 0)) er.monthlyFee = "Enter a fee greater than 0";
    if (!(days >= 1 && days <= 7)) er.daysPerWeek = "Days per week must be between 1 and 7";
    if (f.description.trim().length < 20) er.description = "Description must be at least 20 characters";
    if (!f.bannerImage) er.bannerImage = "Please upload a banner image";
    setErr(er);
    if (Object.keys(er).length) return;

    onSubmit({
      title: f.title.trim(), subject: f.subject, classLevel: f.classLevel, mode: f.mode,
      location: f.location.trim(), monthlyFee: Number(f.monthlyFee), daysPerWeek: days,
      description: f.description.trim(), bannerImage: f.bannerImage,
    });
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-5 gap-y-1 md:grid-cols-2">
      <div className="md:col-span-2">
        <Field label="Title" error={err.title}>
          <input className="input w-full" placeholder="e.g. HSC Higher Math Batch" value={f.title} onChange={set("title")} />
        </Field>
      </div>
      <Field label="Subject">
        <select className="select w-full" value={f.subject} onChange={set("subject")}>
          {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Class Level">
        <select className="select w-full" value={f.classLevel} onChange={set("classLevel")}>
          {CLASS_LEVELS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Mode">
        <select className="select w-full" value={f.mode} onChange={set("mode")}>
          <option>Online</option>
          <option>Offline</option>
        </select>
      </Field>
      <Field label="Location / Platform" error={err.location}>
        <input className="input w-full" placeholder="Dhanmondi, Dhaka or Zoom" value={f.location} onChange={set("location")} />
      </Field>
      <Field label="Monthly Fee (৳)" error={err.monthlyFee}>
        <input type="number" min="1" className="input w-full" placeholder="3000" value={f.monthlyFee} onChange={set("monthlyFee")} />
      </Field>
      <Field label="Days per Week" error={err.daysPerWeek}>
        <input type="number" min="1" max="7" className="input w-full" value={f.daysPerWeek} onChange={set("daysPerWeek")} />
      </Field>
      <div className="md:col-span-2">
        <Field label="Description" error={err.description}>
          <textarea className="textarea h-32 w-full" placeholder="Describe your syllabus, teaching style and schedule..." value={f.description} onChange={set("description")} />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field label="Banner Image" error={err.bannerImage}>
          <ImageUpload value={f.bannerImage} onChange={(url) => setF({ ...f, bannerImage: url })} />
        </Field>
      </div>
      <div className="md:col-span-2">
        <button disabled={busy} className="btn btn-primary mt-2 rounded-full px-10">
          {busy ? <span className="loading loading-spinner loading-sm" /> : submitLabel}
        </button>
      </div>
    </form>
  );
}