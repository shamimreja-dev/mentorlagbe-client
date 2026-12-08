"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { FiGrid, FiLogOut, FiMenu, FiUser } from "react-icons/fi";
import Logo from "./Logo";
import Avatar from "./Avatar";
import RoleBadge from "./RoleBadge";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { dashboardPath } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/tuitions", label: "Browse Tuitions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works", label: "How It Works" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const closeMenu = () => document.activeElement?.blur();

  const handleSignOut = async () => {
    await authClient.signOut();
    clearToken();
    toast.success("Signed out successfully");
    router.replace("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          {/* Mobile menu */}
          <div className="dropdown lg:hidden">
            <button tabIndex={0} className="btn btn-ghost btn-square" aria-label="Open menu">
              <FiMenu size={22} />
            </button>
            <ul
              tabIndex={0}
              onClick={closeMenu}
              className="menu dropdown-content z-10 mt-3 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
            >
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={isActive(l.href) ? "menu-active" : ""}>
                    {l.label}
                  </Link>
                </li>
              ))}
              {!user && !loading && (
                <>
                  <li><Link href="/sign-in">Sign In</Link></li>
                  <li><Link href="/sign-up">Sign Up</Link></li>
                </>
              )}
            </ul>
          </div>
          <Logo />
        </div>

        {/* Desktop links */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-base-200 ${
                    isActive(l.href) ? "bg-primary/10 text-primary" : ""
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {loading ? (
            <div className="skeleton h-10 w-28 rounded-full" />
          ) : user ? (
            <>
              <Link href={dashboardPath(user.role)} className="btn btn-primary btn-sm hidden rounded-full xl:inline-flex">
                Dashboard
              </Link>
              <div className="dropdown dropdown-end">
                <button
                  tabIndex={0}
                  className="flex items-center gap-3 rounded-full py-1 pl-1 pr-2 transition hover:bg-base-200 lg:pr-4"
                  aria-label="Account menu"
                >
                  <Avatar user={user} />
                  <div className="hidden text-left leading-tight lg:block">
                    <p className="max-w-32 truncate text-sm font-semibold">{user.name}</p>
                    <RoleBadge role={user.role} />
                  </div>
                </button>
                <ul
                  tabIndex={0}
                  onClick={closeMenu}
                  className="menu dropdown-content z-10 mt-3 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
                >
                  <li className="pointer-events-none px-3 py-2">
                    <div className="flex flex-col items-start gap-1 p-0">
                      <span className="max-w-full truncate font-semibold">{user.name}</span>
                      <span className="max-w-full truncate text-xs opacity-60">{user.email}</span>
                      <RoleBadge role={user.role} />
                    </div>
                  </li>
                  <li><Link href={dashboardPath(user.role)}><FiGrid /> Dashboard</Link></li>
                  <li><Link href="/dashboard/profile"><FiUser /> Update Profile</Link></li>
                  <li>
                    <button onClick={handleSignOut} className="text-error">
                      <FiLogOut /> Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/sign-in" className="btn btn-ghost btn-sm rounded-full">Sign In</Link>
              <Link href="/sign-up" className="btn btn-primary btn-sm rounded-full">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}