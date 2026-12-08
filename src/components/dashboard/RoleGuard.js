"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PageLoader from "../PageLoader";
import { useAuth } from "@/hooks/useAuth";

export default function RoleGuard({ allow, children }) {
  const router = useRouter();
  const { role } = useAuth();

  useEffect(() => {
    if (role && role !== allow) router.replace(`/dashboard/${role}`);
  }, [role, allow, router]);

  if (role !== allow) return <PageLoader />;
  return children;
}