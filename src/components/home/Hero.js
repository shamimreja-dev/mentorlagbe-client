"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";

export default function Hero() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const go = (e) => {
    e.preventDefault();
    router.push(q.trim() ? `/tuitions?search=${encodeURIComponent(q.trim())}` : "/tuitions");
  };

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-primary/10 via-base-100 to-secondary/10">
      <div className="container-x grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <span className="eyebrow">Smart Tuition Platform</span>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Find Your Ideal <span className="text-primary">Tutor</span> or Mentorship Batch Today
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed opacity-75">
            Search verified tutors by subject, class level, mode and monthly budget. Apply in a minute and track every
            application in real time.
          </p>

          <form onSubmit={go} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label className="input input-lg w-full rounded-full shadow-sm">
              <FiSearch className="opacity-60" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try Math, IELTS, Programming..." />
            </label>
            <button className="btn btn-primary btn-lg rounded-full">Search</button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <Link href="/tuitions" className="font-semibold text-primary hover:underline">Browse all tuitions →</Link>
            <span className="opacity-40">|</span>
            <Link href="/sign-up" className="font-semibold hover:text-primary">Join as a tutor</Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=80"
            alt="Students learning together"
            className="h-80 w-full rounded-[2rem] object-cover shadow-2xl sm:h-105 lg:h-130"
          />
          <div className="absolute -bottom-5 left-4 rounded-2xl border border-base-300 bg-base-100 px-5 py-3 shadow-xl sm:left-8">
            <p className="text-2xl font-extrabold text-primary">500+</p>
            <p className="text-xs opacity-70">Verified tutors</p>
          </div>
          <div className="absolute -top-4 right-4 rounded-2xl border border-base-300 bg-base-100 px-5 py-3 shadow-xl sm:right-8">
            <p className="text-2xl font-extrabold text-secondary">4.9 ★</p>
            <p className="text-xs opacity-70">Average rating</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}