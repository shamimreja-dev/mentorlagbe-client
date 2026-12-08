"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PageLoader from "@/components/PageLoader";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardIndex() {
  const router = useRouter();
  const { role } = useAuth();
  useEffect(() => {
    if (role) router.replace(`/dashboard/${role}`);
  }, [role, router]);
  return <PageLoader />;
}