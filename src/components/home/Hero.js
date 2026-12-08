"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";

const slides = [
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=80",
  "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1100&q=80",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1100&q=80",
];

export default function Hero() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [index, setIndex] = useState(0);

  // auto slide every 3.5 seconds, loops forever
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 3500);
    return () => clearInterval(id);
  }, []);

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
          {/* Slider */}
          <div className="relative h-80 w-full overflow-hidden rounded-[2rem] bg-base-200 shadow-2xl sm:h-105 lg:h-130">
            <AnimatePresence mode="popLayout">
              <motion.img
                key={index}
                src={slides[index]}
                alt={`Students learning ${index + 1}`}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.7 }}
              />
            </AnimatePresence>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${i === index ? "w-7 bg-white" : "w-2.5 bg-white/60"}`}
                />
              ))}
            </div>
          </div>

          <div className="absolute -bottom-5 left-4 z-10 rounded-2xl border border-base-300 bg-base-100 px-5 py-3 shadow-xl sm:left-8">
            <p className="text-2xl font-extrabold text-primary">500+</p>
            <p className="text-xs opacity-70">Verified tutors</p>
          </div>
          <div className="absolute -top-4 right-4 z-10 rounded-2xl border border-base-300 bg-base-100 px-5 py-3 shadow-xl sm:right-8">
            <p className="text-2xl font-extrabold text-secondary">4.9 ★</p>
            <p className="text-xs opacity-70">Average rating</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}