"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiRotateCcw, FiSearch } from "react-icons/fi";
import TuitionCard from "@/components/TuitionCard";
import CardSkeleton from "@/components/CardSkeleton";
import { api } from "@/lib/api";

const LIMIT = 9;

function Browse() {
  const sp = useSearchParams();
  const [filters, setFilters] = useState({
    search: sp.get("search") || "",
    subject: sp.get("subject") || "",
    classLevel: sp.get("classLevel") || "",
    mode: sp.get("mode") || "",
  });
  const [debounced, setDebounced] = useState(filters.search);
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [meta, setMeta] = useState({ subjects: [], classLevels: [] });

  useEffect(() => {
    api("/api/tuitions/meta/filters").then(setMeta).catch(() => {});
  }, []);

  // debounce search typing
  useEffect(() => {
    const id = setTimeout(() => setDebounced(filters.search), 400);
    return () => clearTimeout(id);
  }, [filters.search]);

  // server-side fetch
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const qs = new URLSearchParams({ page, limit: LIMIT });
    if (debounced.trim()) qs.set("search", debounced.trim());
    if (filters.subject) qs.set("subject", filters.subject);
    if (filters.classLevel) qs.set("classLevel", filters.classLevel);
    if (filters.mode) qs.set("mode", filters.mode);

    api(`/api/tuitions?${qs}`)
      .then((d) => !cancelled && (setData(d), setError("")))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [debounced, filters.subject, filters.classLevel, filters.mode, page]);

  const update = (k, v) => {
    setFilters((f) => ({ ...f, [k]: v }));
    setPage(1);
  };
  const reset = () => {
    setFilters({ search: "", subject: "", classLevel: "", mode: "" });
    setDebounced("");
    setPage(1);
  };

  const totalPages = data?.totalPages || 1;
  const from = Math.max(1, page - 2);
  const to = Math.min(totalPages, page + 2);
  const pages = Array.from({ length: to - from + 1 }, (_, i) => from + i);

  return (
    <>
      <section className="bg-linear-to-br from-primary/10 via-base-100 to-secondary/10 py-12">
        <div className="container-x text-center">
          <h1 className="section-title">Browse Tuitions</h1>
          <p className="section-sub mx-auto">Search and filter approved tuition batches and mentorships.</p>
        </div>
      </section>

      <section className="container-x py-10">
        {/* Filters */}
        <div className="grid gap-3 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm md:grid-cols-2 lg:grid-cols-5">
          <label className="input w-full lg:col-span-2">
            <FiSearch className="opacity-60" />
            <input value={filters.search} onChange={(e) => update("search", e.target.value)} placeholder="Search by title or subject" />
          </label>
          <select className="select w-full" value={filters.subject} onChange={(e) => update("subject", e.target.value)}>
            <option value="">All Subjects</option>
            {meta.subjects.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select className="select w-full" value={filters.classLevel} onChange={(e) => update("classLevel", e.target.value)}>
            <option value="">All Class Levels</option>
            {meta.classLevels.map((s) => <option key={s}>{s}</option>)}
          </select>
          <div className="flex gap-2">
            <select className="select w-full" value={filters.mode} onChange={(e) => update("mode", e.target.value)}>
              <option value="">Online / Offline</option>
              <option>Online</option>
              <option>Offline</option>
            </select>
            <button onClick={reset} className="btn btn-square btn-ghost" aria-label="Reset filters" title="Reset">
              <FiRotateCcw />
            </button>
          </div>
        </div>

        <p className="my-6 text-sm opacity-70">
          {loading ? "Searching..." : `${data?.total ?? 0} tuition${data?.total === 1 ? "" : "s"} found`}
        </p>

        {error ? (
          <p className="py-16 text-center text-error">{error}</p>
        ) : loading ? (
          <CardSkeleton count={LIMIT} />
        ) : data?.items?.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((t) => <TuitionCard key={t._id} t={t} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-base-300 py-20 text-center">
            <p className="text-xl font-bold">No tuitions match your search</p>
            <p className="mt-1 opacity-70">Try different keywords or clear the filters.</p>
            <button onClick={reset} className="btn btn-primary mt-5 rounded-full">Clear Filters</button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex justify-center">
            <div className="join">
              <button className="btn join-item" disabled={page === 1} onClick={() => setPage(page - 1)}>« Previous</button>
              {from > 1 && <button className="btn join-item" onClick={() => setPage(1)}>1</button>}
              {from > 2 && <button className="btn join-item btn-disabled">…</button>}
              {pages.map((p) => (
                <button key={p} onClick={() => setPage(p)} className={`btn join-item ${p === page ? "btn-primary" : ""}`}>{p}</button>
              ))}
              {to < totalPages - 1 && <button className="btn join-item btn-disabled">…</button>}
              {to < totalPages && <button className="btn join-item" onClick={() => setPage(totalPages)}>{totalPages}</button>}
              <button className="btn join-item" disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next »</button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default function TuitionsPage() {
  return (
    <Suspense fallback={<div className="container-x py-20"><CardSkeleton /></div>}>
      <Browse />
    </Suspense>
  );
}