"use client";
import Link from "next/link";
import { FiCheckCircle, FiClock, FiFileText, FiStar } from "react-icons/fi";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import DataState from "@/components/dashboard/DataState";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/hooks/useAuth";

export default function StudentOverview() {
  const { user } = useAuth();
  const { data, loading, error } = useApi("/api/applications/stats/student");

  return (
    <>
      <PageHeader title={`Welcome back, ${user.name.split(" ")[0]} 👋`} sub="Here is a quick summary of your tuition journey." />
      <DataState loading={loading} error={error}>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard Icon={FiFileText} label="Total Applied Tuitions" value={data?.total} />
          <StatCard Icon={FiCheckCircle} label="Accepted Applications" value={data?.accepted} tone="success" />
          <StatCard Icon={FiClock} label="Pending Applications" value={data?.pending} tone="warning" />
          <StatCard Icon={FiStar} label="Current Plan" value={data?.plan === "pro" ? "Pro" : "Free"} tone="secondary" />
        </div>
      </DataState>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/tuitions" className="btn btn-primary rounded-full">Browse Tuitions</Link>
        <Link href="/dashboard/student/my-applications" className="btn btn-outline rounded-full">My Applications</Link>
        {data?.plan !== "pro" && <Link href="/pricing" className="btn btn-accent rounded-full">Upgrade to Pro</Link>}
      </div>
    </>
  );
}