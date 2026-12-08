import Link from "next/link";
import { FaAtom, FaBookOpen, FaCode, FaFlask, FaLanguage, FaSquareRootVariable } from "react-icons/fa6";
import { FaStar } from "react-icons/fa6";
import Reveal from "../Reveal";
import CountUp from "../CountUp";

const subjects = [
  { name: "Math", Icon: FaSquareRootVariable, color: "text-primary bg-primary/10" },
  { name: "Physics", Icon: FaAtom, color: "text-secondary bg-secondary/10" },
  { name: "Programming", Icon: FaCode, color: "text-info bg-info/10" },
  { name: "IELTS", Icon: FaLanguage, color: "text-warning bg-warning/10" },
  { name: "Chemistry", Icon: FaFlask, color: "text-success bg-success/10" },
  { name: "English", Icon: FaBookOpen, color: "text-error bg-error/10" },
];

const stats = [
  { label: "Verified Tutors", to: 520, suffix: "+" },
  { label: "Active Students", to: 4800, suffix: "+" },
  { label: "Tuition Batches", to: 1250, suffix: "+" },
  { label: "Success Rate", to: 96, suffix: "%" },
];

const reviews = [
  { name: "Ayesha Siddika", role: "HSC Student", text: "I found a Math tutor within two days. Applying and tracking was super easy!" },
  { name: "Rahim Uddin", role: "Math Tutor", text: "Posting my batch took minutes and I received quality applicants quickly." },
  { name: "Nusrat Jahan", role: "IELTS Tutor", text: "The Pro plan is worth it. Unlimited posts helped me fill all my batches." },
];

export default function SubjectsStats() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="section-head">
          <span className="eyebrow">Explore</span>
          <h2 className="section-title">Top Subjects</h2>
          <p className="section-sub">Pick a subject and see all approved tutors instantly.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {subjects.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05} className="h-full">
              <Link
                href={`/tuitions?subject=${s.name}`}
                className="flex h-full flex-col items-center gap-3 rounded-2xl border border-base-300 bg-base-100 p-6 text-center transition hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span className={`grid h-14 w-14 place-items-center rounded-2xl text-2xl ${s.color}`}><s.Icon /></span>
                <span className="font-bold">{s.name}</span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Counters */}
        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl bg-linear-to-r from-primary to-secondary p-8 text-primary-content lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold sm:text-4xl"><CountUp to={s.to} suffix={s.suffix} /></p>
              <p className="mt-1 text-sm opacity-90">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="section-head mb-10 mt-20">
          <span className="eyebrow">Testimonials</span>
          <h2 className="section-title">Loved by Students & Tutors</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm">
                <div className="flex gap-1 text-accent">{Array.from({ length: 5 }).map((_, k) => <FaStar key={k} />)}</div>
                <p className="mt-4 flex-1 leading-relaxed opacity-80">“{r.text}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={`https://i.pravatar.cc/80?u=${r.name}`} alt={r.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold">{r.name}</p>
                    <p className="text-xs opacity-60">{r.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}