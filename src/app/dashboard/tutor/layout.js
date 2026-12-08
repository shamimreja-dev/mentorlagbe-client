import RoleGuard from "@/components/dashboard/RoleGuard";
export default function Layout({ children }) {
  return <RoleGuard allow="tutor">{children}</RoleGuard>;
}