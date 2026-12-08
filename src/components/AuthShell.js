import Logo from "./Logo";
import { FiCheckCircle } from "react-icons/fi";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <section className="container-x py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between bg-linear-to-br from-primary to-secondary p-10 text-primary-content lg:flex">
          <Logo light />
          <div>
            <h2 className="text-3xl font-extrabold leading-tight">Learn smarter with verified mentors.</h2>
            <p className="mt-3 opacity-90">Join thousands of students and tutors on Bangladesh's smart tuition platform.</p>
          </div>
          <ul className="space-y-3 text-sm">
            {["Verified tutors & approved listings", "Online and offline tuition batches", "Secure Pro plan with Stripe"].map((t) => (
              <li key={t} className="flex items-center gap-2"><FiCheckCircle /> {t}</li>
            ))}
          </ul>
        </div>
        <div className="p-6 sm:p-10">
          <h1 className="text-2xl font-extrabold">{title}</h1>
          <p className="mb-6 mt-1 text-sm opacity-70">{subtitle}</p>
          {children}
        </div>
      </div>
    </section>
  );
}