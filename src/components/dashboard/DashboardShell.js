"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { FaGraduationCap } from "react-icons/fa6";
import { FiHome, FiLogOut, FiMenu, FiUser, FiX } from "react-icons/fi";
import Logo from "../Logo";
import Avatar from "../Avatar";
import RoleBadge from "../RoleBadge";
import ThemeToggle from "../ThemeToggle";
import PageLoader from "../PageLoader";
import { useAuth } from "@/hooks/useAuth";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { menus } from "@/lib/menus";

export default function DashboardShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, role, plan, loading } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Private route protection: redirect ONLY after session check finished,
  // so reload never throws a logged-in user to /sign-in.
  useEffect(() => {
    if (!loading && !user) router.replace("/sign-in");
  }, [loading, user, router]);

  useEffect(() => setMobileOpen(false), [pathname]);

  if (loading || !user) return <PageLoader className="min-h-screen" />;

  const items = menus[role] || [];
  const isActive = (m) => (m.exact ? pathname === m.href : pathname.startsWith(m.href));
  const hideLabel = collapsed ? "lg:hidden" : "";

  const signOut = async () => {
    await authClient.signOut();
    clearToken();
    toast.success("Signed out successfully");
    router.replace("/");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-base-200">
      {mobileOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-base-300 bg-base-100 transition-all duration-300
          lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          ${collapsed ? "lg:w-20" : "lg:w-64"}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-base-300 px-4">
          <div className={hideLabel}><Logo /></div>
          {collapsed && <FaGraduationCap className="mx-auto hidden text-3xl text-primary lg:block" />}
          <button className="btn btn-ghost btn-sm btn-square lg:hidden" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <FiX size={20} />
          </button>
        </div>

        {/* Profile summary */}
        <div className="m-3 rounded-2xl bg-base-200 p-3">
          <div className={`flex items-center gap-3 ${collapsed ? "lg:justify-center" : ""}`}>
            <Avatar user={user} />
            <div className={`min-w-0 ${hideLabel}`}>
              <p className="truncate text-sm font-bold">{user.name}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <RoleBadge role={role} />
                {role !== "admin" && (
                  <span className={`badge badge-sm font-semibold uppercase ${plan === "pro" ? "badge-success" : "badge-ghost"}`}>{plan}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {items.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              title={m.label}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                isActive(m) ? "bg-primary text-primary-content shadow" : "hover:bg-base-200"
              } ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
            >
              <m.Icon size={20} className="shrink-0" />
              <span className={hideLabel}>{m.label}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-base-300 p-3">
          <button onClick={signOut} className={`btn btn-ghost btn-sm w-full justify-start text-error ${collapsed ? "lg:justify-center" : ""}`}>
            <FiLogOut size={18} /> <span className={hideLabel}>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-base-300 bg-base-100/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost btn-square lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <FiMenu size={22} />
            </button>
            <button className="btn btn-ghost btn-square hidden lg:inline-flex" onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar">
              <FiMenu size={22} />
            </button>
            <p className="hidden text-sm font-semibold capitalize opacity-70 sm:block">{role} Dashboard</p>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="btn btn-ghost btn-sm hidden rounded-full sm:inline-flex"><FiHome /> Home</Link>
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="rounded-full" aria-label="Account menu"><Avatar user={user} /></button>
              <ul tabIndex={0} className="menu dropdown-content z-10 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
                <li className="pointer-events-none px-3 py-2">
                  <div className="flex flex-col items-start gap-1 p-0">
                    <span className="max-w-full truncate font-semibold">{user.name}</span>
                    <span className="max-w-full truncate text-xs opacity-60">{user.email}</span>
                  </div>
                </li>
                <li><Link href="/dashboard/profile"><FiUser /> Update Profile</Link></li>
                <li><button onClick={signOut} className="text-error"><FiLogOut /> Sign Out</button></li>
              </ul>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}