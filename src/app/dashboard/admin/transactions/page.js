"use client";
import PageHeader from "@/components/dashboard/PageHeader";
import DataState from "@/components/dashboard/DataState";
import RoleBadge from "@/components/RoleBadge";
import { useApi } from "@/hooks/useApi";
import { fmtDate } from "@/lib/utils";

export default function Transactions() {
  const { data, loading, error } = useApi("/api/admin/transactions");

  return (
    <>
      <PageHeader title="Transactions" sub="All Stripe Pro plan payments." />
      <DataState loading={loading} error={error} isEmpty={!data?.length} emptyText="No payments recorded yet.">
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr><th>User</th><th>Role</th><th>Plan</th><th>Amount</th><th>Transaction ID</th><th>Date</th></tr>
            </thead>
            <tbody>
              {data?.map((p) => (
                <tr key={p._id}>
                  <td>
                    <p className="font-semibold">{p.userName}</p>
                    <p className="text-xs opacity-60">{p.userEmail}</p>
                  </td>
                  <td><RoleBadge role={p.userRole} /></td>
                  <td>{p.planName}</td>
                  <td className="font-bold text-success">${p.amount} <span className="text-xs uppercase opacity-60">{p.currency}</span></td>
                  <td className="max-w-48 truncate font-mono text-xs">{p.transactionId}</td>
                  <td className="whitespace-nowrap">{fmtDate(p.paidAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </>
  );
}