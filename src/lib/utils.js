export const dashboardPath = (role) => (role ? `/dashboard/${role}` : "/sign-in");
export const money = (n) => `৳${Number(n || 0).toLocaleString("en-US")}`;
export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";