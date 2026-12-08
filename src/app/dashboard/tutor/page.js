"use client";
import Link from "next/link";
import { FiCheckSquare, FiList, FiStar, FiUsers } from "react-icons/fi";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import DataState from "@/components/dashboard/DataState";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/hooks/useAuth";

export default function TutorOverview() {
  const { user } = useAuth();
  const { data, loading, error } = useApi("/api/applications/stats/tutor");

  return (
    <>
      <PageHeader title={`Welcome, ${user.name.split(" ")[0]} 👋`} sub="Overview of your tuition posts and applicants." />
      <DataState loading={loading} error={error}>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard Icon={FiList} label="Total Tuitions Posted" value={data?.totalTuitions} />
          <StatCard Icon={FiCheckSquare} label="Active / Approved Tuitions" value={data?.activeApproved} tone="success" />
          <StatCard Icon={FiUsers} label="Total Applicants Received" value={data?.totalApplicants} tone="info" />
          <StatCard Icon={FiStar} label="Current Plan" value={data?.plan === "pro" ? "Pro" : "Free"} tone="secondary" />
        </div>
      </DataState>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/dashboard/tutor/post-tuition" className="btn btn-primary rounded-full">Post a Tuition</Link>
        <Link href="/dashboard/tutor/applicants" className="btn btn-outline rounded-full">View Applicants</Link>
        {data?.plan !== "pro" && <Link href="/pricing" className="btn btn-accent rounded-full">Upgrade to Pro</Link>}
      </div>
    </>
  );
}