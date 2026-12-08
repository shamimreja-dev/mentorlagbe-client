import Link from "next/link";
import { FiCalendar, FiMapPin, FiMonitor, FiUser } from "react-icons/fi";
import { money } from "@/lib/utils";

export default function TuitionCard({ t }) {
  return (
    <div className="card h-full overflow-hidden border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <figure className="relative h-48 w-full shrink-0 bg-base-200">
        <img
          src={t.bannerImage || `https://picsum.photos/seed/${t._id}/800/500`}
          alt={t.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <span
          className={`badge absolute left-3 top-3 font-semibold ${
            t.mode === "Online" ? "badge-secondary" : "badge-accent"
          }`}
        >
          {t.mode === "Online" ? <FiMonitor className="mr-1" /> : <FiMapPin className="mr-1" />}
          {t.mode}
        </span>
      </figure>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2">
          <span className="badge badge-primary badge-soft">{t.subject}</span>
          <span className="badge badge-ghost">{t.classLevel}</span>
        </div>

        <h3 className="mt-3 line-clamp-2 min-h-14 text-lg font-bold leading-snug">{t.title}</h3>

        <div className="mt-2 space-y-1.5 text-sm opacity-75">
          <p className="flex items-center gap-2"><FiUser className="text-primary" /> {t.tutorName}</p>
          <p className="flex items-center gap-2"><FiCalendar className="text-primary" /> {t.daysPerWeek} days / week</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="text-xl font-extrabold text-primary">
            {money(t.monthlyFee)}
            <span className="text-xs font-medium opacity-60"> /month</span>
          </p>
          <Link href={`/tuitions/${t._id}`} className="btn btn-primary btn-sm rounded-full">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}