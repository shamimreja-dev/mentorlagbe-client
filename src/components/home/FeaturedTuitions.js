"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Reveal from "../Reveal";
import TuitionCard from "../TuitionCard";
import CardSkeleton from "../CardSkeleton";
import { api } from "@/lib/api";

export default function FeaturedTuitions() {
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api("/api/tuitions/featured").then(setItems).catch(() => setFailed(true));
  }, []);

  return (
    <section className="section">
      <div className="container-x">
        <div className="section-head">
          <span className="eyebrow">Latest Listings</span>
          <h2 className="section-title">Featured Tuitions</h2>
          <p className="section-sub">Freshly approved tuition batches and 1-on-1 mentorships from our verified tutors.</p>
        </div>

        {failed ? (
          <p className="text-center opacity-70">Could not load tuitions right now. Please try again later.</p>
        ) : !items ? (
          <CardSkeleton />
        ) : items.length === 0 ? (
          <p className="text-center opacity-70">No tuitions available yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((t, i) => (
              <Reveal key={t._id} delay={(i % 3) * 0.08}>
                <TuitionCard t={t} />
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link href="/tuitions" className="btn btn-outline btn-primary rounded-full px-8">View All Tuitions</Link>
        </div>
      </div>
    </section>
  );
}