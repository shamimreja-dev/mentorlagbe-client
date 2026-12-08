"use client";
import { useState } from "react";
import { toast } from "sonner";
import { FiSearch } from "react-icons/fi";
import PageHeader from "@/components/dashboard/PageHeader";
import DataState from "@/components/dashboard/DataState";
import Avatar from "@/components/Avatar";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { fmtDate } from "@/lib/utils";

export default function AdminUsers() {
  const { user: me } = useAuth();
  const { data, loading, error, reload } = useApi("/api/admin/users");
  const [q, setQ] = useState("");

  const list = (data || []).filter((u) =>
    `${u.name} ${u.email}`.toLowerCase().includes(q.trim().toLowerCase())
  );

  const changeRole = async (u, role) => {
    try {
      await api(`/api/admin/users/${u._id}/role`, { method: "PATCH", auth: true, body: { role } });
      toast.success(`${u.name} is now a ${role}`);
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <>
      <PageHeader
        title="User Management"
        sub="View all users and manage their roles."
        action={
          <label className="input input-sm w-64 max-w-full rounded-full">
            <FiSearch className="opacity-60" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" />
          </label>
        }
      />
      <DataState loading={loading} error={error} isEmpty={!list.length} emptyText="No users found.">
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr><th>User</th><th>Phone</th><th>Plan</th><th>Joined</th><th>Role</th></tr>
            </thead>
            <tbody>
              {list.map((u) => (
                <tr key={u._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar user={u} size="w-10" />
                      <div>
                        <p className="font-semibold">{u.name}</p>
                        <p className="text-xs opacity-60">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>{u.phone || "-"}</td>
                  <td><span className={`badge badge-soft uppercase ${u.plan === "pro" ? "badge-success" : "badge-ghost"}`}>{u.plan || "free"}</span></td>
                  <td className="whitespace-nowrap">{fmtDate(u.createdAt)}</td>
                  <td>
                    <select
                      className="select select-sm w-32"
                      value={u.role}
                      disabled={u.email === me.email}
                      title={u.email === me.email ? "You cannot change your own role" : ""}
                      onChange={(e) => changeRole(u, e.target.value)}
                    >
                      <option value="student">Student</option>
                      <option value="tutor">Tutor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </>
  );
}