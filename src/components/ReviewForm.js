"use client";
import { useState } from "react";
import { toast } from "sonner";
import { FaStar } from "react-icons/fa6";
import { api } from "@/lib/api";

export default function ReviewForm({ tuitionId, onDone }) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return toast.error("Please select a star rating");
    try {
      setBusy(true);
      await api(`/api/tuitions/${tuitionId}/reviews`, { method: "POST", auth: true, body: { rating, feedback } });
      toast.success("Thanks for your review!");
      setFeedback("");
      onDone();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-base-300 bg-base-200 p-5">
      <p className="font-bold">Rate this tuition</p>
      <div className="my-2 flex gap-1 text-2xl">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} star`}>
            <FaStar className={n <= rating ? "text-accent" : "opacity-25"} />
          </button>
        ))}
      </div>
      <textarea className="textarea w-full" placeholder="Share your feedback (optional)" value={feedback} onChange={(e) => setFeedback(e.target.value)} />
      <button disabled={busy} className="btn btn-primary btn-sm mt-3 rounded-full">
        {busy ? <span className="loading loading-spinner loading-xs" /> : "Submit Review"}
      </button>
    </form>
  );
}