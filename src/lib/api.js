const API = process.env.NEXT_PUBLIC_API_URL;

// JWT cache (re-fetch only when old)
let cache = { token: null, at: 0 };
export const clearToken = () => (cache = { token: null, at: 0 });

export async function getToken() {
  if (cache.token && Date.now() - cache.at < 5 * 60 * 1000) return cache.token;
  const { authClient } = await import("./auth-client");
  const { data } = await authClient.token();
  cache = { token: data?.token || null, at: Date.now() };
  return cache.token;
}

/**
 * api("/api/tuitions")                                   -> public GET
 * api("/api/tuitions", { method:"POST", body, auth:true }) -> protected (sends JWT)
 * api("/api/upload", { method:"POST", body: formData, auth:true, isForm:true })
 */
export async function api(path, { method = "GET", body, auth = false, isForm = false } = {}) {
  const headers = {};
  if (auth) {
    const token = await getToken();
    if (!token) throw new Error("Please sign in again");
    headers.Authorization = `Bearer ${token}`;
  }
  if (body && !isForm) headers["Content-Type"] = "application/json";

  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}