import Reveal from "./Reveal";

export default function HowItWorks({ steps, title = "How MentorLagbe Works", sub, eyebrow = "Simple Process" }) {
  return (
    <div>
      <div className="section-head">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="section-title">{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
      <div className={`grid gap-6 sm:grid-cols-2 ${steps.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08} className="h-full">
            <div className="relative h-full rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="absolute right-5 top-4 text-5xl font-extrabold text-primary/10">0{i + 1}</span>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-2xl text-primary">
                <s.Icon />
              </div>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-70">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}