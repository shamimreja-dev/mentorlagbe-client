import Link from "next/link";
import { FaGraduationCap } from "react-icons/fa6";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
      <span
        className={`grid h-9 w-9 place-items-center rounded-xl text-lg ${
          light ? "bg-white/20 text-white" : "bg-primary text-primary-content"
        }`}
      >
        <FaGraduationCap />
      </span>
      <span className={light ? "text-white" : ""}>
        Mentor<span className={light ? "text-accent" : "text-primary"}>Lagbe</span>
      </span>
    </Link>
  );
}