import Link from "next/link";
import HowItWorks from "@/components/HowItWorks";
import { studentSteps, tutorSteps } from "@/lib/steps";

export const metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  return (
    <>
      <section className="bg-linear-to-br from-primary/10 via-base-100 to-secondary/10 py-14 text-center">
        <div className="container-x">
          <span className="eyebrow">About MentorLagbe</span>
          <h1 className="section-title">How It Works</h1>
          <p className="section-sub mx-auto">
            MentorLagbe connects students with verified tutors. Admins moderate every listing so you only see quality tuitions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x space-y-20">
          <HowItWorks steps={studentSteps} eyebrow="For Students" title="Find & Apply for a Tutor" />
          <HowItWorks steps={tutorSteps} eyebrow="For Tutors" title="Post & Manage Your Batches" />

          <div className="rounded-3xl bg-linear-to-r from-primary to-secondary p-10 text-center text-primary-content">
            <h2 className="text-3xl font-extrabold">Ready to get started?</h2>
            <p className="mt-2 opacity-90">Create your free account today.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/sign-up" className="btn btn-accent rounded-full px-8">Sign Up Free</Link>
              <Link href="/tuitions" className="btn btn-outline rounded-full border-white px-8 text-white hover:bg-white hover:text-primary">Browse Tuitions</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}