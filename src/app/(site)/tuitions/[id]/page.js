"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { FaStar } from "react-icons/fa6";
import { FiBookmark, FiCalendar, FiClock, FiMapPin, FiMonitor, FiShield } from "react-icons/fi";
import ApplyModal from "@/components/ApplyModal";
import ReviewForm from "@/components/ReviewForm";
import Avatar from "@/components/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { fmtDate, money } from "@/lib/utils";

function DetailSkeleton() {
  return (
    <div className="container-x grid gap-8 py-12 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <div className="skeleton h-80 w-full" />
        <div className="skeleton h-8 w-2/3" />
        <div className="skeleton h-40 w-full" />
      </div>
      <div className="skeleton h-80 w-full" />
    </div>
  );
}

export default function TuitionDetailsPage() {
  const { id } = useParams();
  const { user, role, loading: authLoading } = useAuth();
  const [t, setT] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [myApp, setMyApp] = useState(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [open, setOpen] = useState(false);

  const loadTuition = useCallback(() => {
    api(`/api/tuitions/${id}`).then(setT).catch(() => setNotFound(true));
  }, [id]);

  const loadMine = useCallback(async () => {
    try {
      const apps = await api("/api/applications/mine", { auth: true });
      setMyApp(apps.find((a) => a.tuitionId === id) || null);
    } catch {}
  }, [id]);

  useEffect(() => { loadTuition(); }, [loadTuition]);

  useEffect(() => {
    if (authLoading || role !== "student") return;
    loadMine();
    api("/api/users/bookmarks", { auth: true })
      .then((d) => setBookmarked(d.ids.includes(id)))
      .catch(() => {});
  }, [authLoading, role, id, loadMine]);

  const toggleBookmark = async () => {
    try {
      const r = await api(`/api/users/bookmarks/${id}`, { method: "POST", auth: true });
      setBookmarked(r.bookmarked);
      toast.success(r.bookmarked ? "Saved to bookmarks" : "Removed from bookmarks");
    } catch (e) {
      toast.error(e.message);
    }
  };

  if (notFound)
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-extrabold">Tuition not found</h1>
        <p className="mt-2 opacity-70">This listing may have been removed or is not approved yet.</p>
        <Link href="/tuitions" className="btn btn-primary mt-6 rounded-full">Back to Tuitions</Link>
      </div>
    );
  if (!t) return <DetailSkeleton />;

  const reviews = t.reviews || [];
  const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
  const canReview = role === "student" && myApp?.status === "accepted";

  // Apply button logic
  let action;
  if (authLoading) action = <div className="skeleton h-12 w-full rounded-full" />;
  else if (!user)
    action = <Link href="/sign-in" className="btn btn-primary w-full rounded-full">Sign in to Apply</Link>;
  else if (role !== "student")
    action = (
      <>
        <button disabled className="btn w-full rounded-full">Apply Now</button>
        <p className="mt-2 text-center text-xs text-warning">Only students can apply for tuitions.</p>
      </>
    );
  else if (myApp)
    action = (
      <>
        <button disabled className="btn w-full rounded-full">Already Applied</button>
        <p className="mt-2 text-center text-xs opacity-70">Status: <span className="font-semibold capitalize">{myApp.status}</span></p>
      </>
    );
  else
    action = <button onClick={() => setOpen(true)} className="btn btn-primary w-full rounded-full">Apply for Tuition</button>;

  const info = [
    { Icon: t.mode === "Online" ? FiMonitor : FiMapPin, label: "Mode", value: t.mode },
    { Icon: FiMapPin, label: "Location", value: t.location },
    { Icon: FiCalendar, label: "Schedule", value: `${t.daysPerWeek} days / week` },
    { Icon: FiClock, label: "Class Level", value: t.classLevel },
  ];

  return (
    <section className="container-x py-10">
      <nav className="mb-6 text-sm opacity-70">
        <Link href="/tuitions" className="hover:text-primary">Tuitions</Link> / <span>{t.subject}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <img
            src={t.bannerImage || `https://picsum.photos/seed/${t._id}/1200/600`}
            alt={t.title}
            className="h-64 w-full rounded-3xl object-cover shadow-md sm:h-96"
          />
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="badge badge-primary badge-soft">{t.subject}</span>
            <span className="badge badge-ghost">{t.classLevel}</span>
            {avg && <span className="badge badge-warning badge-soft gap-1"><FaStar /> {avg} ({reviews.length})</span>}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{t.title}</h1>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {info.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-base-300 bg-base-100 p-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Icon /></span>
                <div>
                  <p className="text-xs opacity-60">{label}</p>
                  <p className="font-semibold">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="mt-8 text-xl font-bold">About this tuition</h2>
          <p className="mt-2 whitespace-pre-line leading-relaxed opacity-80">{t.description}</p>

          {/* Reviews */}
          <h2 className="mb-4 mt-10 text-xl font-bold">Student Reviews</h2>
          {canReview && <div className="mb-5"><ReviewForm tuitionId={id} onDone={loadTuition} /></div>}
          {reviews.length === 0 ? (
            <p className="opacity-60">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r.studentEmail} className="rounded-2xl border border-base-300 bg-base-100 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{r.studentName}</p>
                    <span className="flex gap-0.5 text-accent">
                      {Array.from({ length: r.rating }).map((_, i) => <FaStar key={i} />)}
                    </span>
                  </div>
                  {r.feedback && <p className="mt-2 text-sm opacity-75">{r.feedback}</p>}
                  <p className="mt-1 text-xs opacity-50">{fmtDate(r.createdAt)}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-lg">
            <p className="text-sm opacity-60">Monthly Fee</p>
            <p className="text-4xl font-extrabold text-primary">{money(t.monthlyFee)}</p>
            <div className="mt-5">{action}</div>
            {role === "student" && (
              <button onClick={toggleBookmark} className={`btn mt-3 w-full rounded-full ${bookmarked ? "btn-secondary" : "btn-outline"}`}>
                <FiBookmark className={bookmarked ? "fill-current" : ""} /> {bookmarked ? "Saved" : "Save for later"}
              </button>
            )}
          </div>

          <div className="rounded-3xl border border-base-300 bg-base-100 p-6">
            <p className="mb-4 text-sm font-bold uppercase tracking-wide opacity-60">Tutor</p>
            <div className="flex items-center gap-3">
              <Avatar user={{ name: t.tutor?.name || t.tutorName, image: t.tutor?.image }} size="w-14" />
              <div className="min-w-0">
                <p className="truncate font-bold">{t.tutor?.name || t.tutorName}</p>
                {t.tutor?.plan === "pro" && (
                  <span className="badge badge-success badge-soft badge-sm gap-1"><FiShield /> Verified Pro</span>
                )}
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed opacity-75">{t.tutor?.bio || "This tutor has not added a bio yet."}</p>
          </div>
        </aside>
      </div>

      <ApplyModal tuition={t} open={open} onClose={() => setOpen(false)} onApplied={loadMine} />
    </section>
  );
}