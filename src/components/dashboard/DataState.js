export default function DataState({ loading, error, isEmpty, emptyText = "Nothing here yet.", children }) {
  if (loading)
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-14 w-full" />)}
      </div>
    );
  if (error) return <div role="alert" className="alert alert-error alert-soft">{error}</div>;
  if (isEmpty)
    return <div className="rounded-2xl border border-dashed border-base-300 py-16 text-center opacity-70">{emptyText}</div>;
  return children;
}