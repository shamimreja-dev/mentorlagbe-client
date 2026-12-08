const styles = {
  student: "badge-info",
  tutor: "badge-secondary",
  admin: "badge-accent",
};

export default function RoleBadge({ role }) {
  return (
    <span className={`badge badge-sm font-semibold capitalize ${styles[role] || "badge-ghost"}`}>
      {role || "user"}
    </span>
  );
}