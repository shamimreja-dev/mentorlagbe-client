import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Logo from "./Logo";

const quick = [
  { href: "/", label: "Home" },
  { href: "/tuitions", label: "Browse Tuitions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/sign-up", label: "Become a Tutor" },
];

const socials = [
  { Icon: FaXTwitter, label: "X", href: "https://x.com" },
  { Icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
  { Icon: FaYoutube, label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-70">
            Smart tuition & mentorship platform. Find verified tutors by subject, class level, mode and budget, all in one place.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="btn btn-circle btn-sm border-base-300 bg-base-100 hover:bg-primary hover:text-primary-content"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="opacity-70 transition hover:text-primary hover:opacity-100">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Popular Subjects</h3>
          <ul className="space-y-2 text-sm">
            {["Math", "Physics", "Programming", "IELTS"].map((s) => (
              <li key={s}>
                <Link href={`/tuitions?subject=${s}`} className="opacity-70 transition hover:text-primary hover:opacity-100">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Contact Us</h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-start gap-3"><FiMail className="mt-0.5 shrink-0 text-primary" /> support@mentorlagbe.com</li>
            <li className="flex items-start gap-3"><FiPhone className="mt-0.5 shrink-0 text-primary" /> +880 1700-000000</li>
            <li className="flex items-start gap-3"><FiMapPin className="mt-0.5 shrink-0 text-primary" /> Dhanmondi, Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-base-300 py-5 text-center text-sm opacity-70">
        © {new Date().getFullYear()} MentorLagbe. All rights reserved.
      </div>
    </footer>
  );
}