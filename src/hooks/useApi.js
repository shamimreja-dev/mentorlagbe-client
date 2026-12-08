"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

export function useApi(path, { auth = true } = {}) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setError("");
      setData(await api(path, { auth }));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [path, auth]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}