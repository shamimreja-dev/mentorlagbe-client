export default function PageLoader({ className = "min-h-[60vh]" }) {
  return (
    <div className={`grid place-items-center ${className}`}>
      <div className="flex flex-col items-center gap-3">
        <span className="loading loading-spinner loading-lg text-primary" />
        <p className="text-sm opacity-60">Loading...</p>
      </div>
    </div>
  );
}