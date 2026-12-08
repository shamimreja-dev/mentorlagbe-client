const tones = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  info: "bg-info/10 text-info",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error: "bg-error/10 text-error",
};

export default function StatCard({ Icon, label, value, tone = "primary" }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-2xl ${tones[tone]}`}>
        <Icon />
      </span>
      <div className="min-w-0">
        <p className="text-sm opacity-60">{label}</p>
        <p className="truncate text-2xl font-extrabold">{value}</p>
      </div>
    </div>
  );
}