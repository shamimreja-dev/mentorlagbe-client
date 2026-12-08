"use client";
import { FiCheckCircle, FiClock, FiDollarSign, FiUserCheck, FiUsers } from "react-icons/fi";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import DataState from "@/components/dashboard/DataState";
import { useApi } from "@/hooks/useApi";

export default function AdminOverview() {
  const { data, loading, error } = useApi("/api/admin/stats");

  return (
    <>
      <PageHeader title="Admin Overview" sub="Platform statistics at a glance." />
      <DataState loading={loading} error={error}>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard Icon={FiUsers} label="Total Users" value={data?.totalUsers} />
          <StatCard Icon={FiUserCheck} label="Total Tutors" value={data?.totalTutors} tone="secondary" />
          <StatCard Icon={FiDollarSign} label="Total Stripe Revenue" value={`$${data?.totalRevenue ?? 0}`} tone="success" />
          <StatCard Icon={FiClock} label="Pending Tuitions" value={data?.pendingTuitions} tone="warning" />
          <StatCard Icon={FiCheckCircle} label="Approved Tuitions" value={data?.approvedTuitions} tone="info" />
          <StatCard Icon={FiUsers} label="Total Students" value={data?.totalStudents} tone="error" />
        </div>
      </DataState>
    </>
  );
}