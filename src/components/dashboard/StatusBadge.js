const map = {
  pending: "badge-warning",
  accepted: "badge-success",
  approved: "badge-success",
  rejected: "badge-error",
  active: "badge-success",
  closed: "badge-ghost",
};

export default function StatusBadge({ status }) {
  return <span className={`badge badge-soft font-semibold capitalize ${map[status] || "badge-ghost"}`}>{status}</span>;
}