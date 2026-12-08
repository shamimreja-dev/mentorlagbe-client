"use client";
import { useState } from "react";
import { toast } from "sonner";
import { FiUploadCloud } from "react-icons/fi";
import { api } from "@/lib/api";

export default function ImageUpload({ value, onChange, round = false }) {
  const [busy, setBusy] = useState(false);

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Please select an image file");
    if (file.size > 5 * 1024 * 1024) return toast.error("Image must be under 5MB");

    const fd = new FormData();
    fd.append("image", file);
    try {
      setBusy(true);
      const { url } = await api("/api/upload", { method: "POST", body: fd, auth: true, isForm: true });
      onChange(url);
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div
        className={`grid shrink-0 place-items-center overflow-hidden border border-dashed border-base-300 bg-base-200 ${
          round ? "h-28 w-28 rounded-full" : "h-32 w-52 rounded-2xl"
        }`}
      >
        {value ? <img src={value} alt="Preview" className="h-full w-full object-cover" /> : <FiUploadCloud className="text-3xl opacity-40" />}
      </div>
      <label className="btn btn-outline btn-sm rounded-full">
        {busy ? <span className="loading loading-spinner loading-xs" /> : value ? "Change Image" : "Upload Image"}
        <input type="file" accept="image/*" className="hidden" onChange={pick} disabled={busy} />
      </label>
    </div>
  );
}