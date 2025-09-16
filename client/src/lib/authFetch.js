// src/lib/authFetch.js
import { API_BASE } from "./apiBase.js";

export async function authFetch(path, opts = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    Accept: "application/json, text/plain, */*",
    "Content-Type": "application/json",
    ...(opts.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  // perform fetch and log URL (but do not break response)
  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers });

  // optional console log for debugging
  console.log("authFetch:", `${API_BASE}${path}`, "status:", res.status);

  // read text safely, then try to parse JSON
  const text = await res.text().catch(() => null);
  let body = null;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      // not JSON, keep raw text in body for callers who expect plain text
      body = text;
    }
  }

  if (!res.ok) {
    const message =
      (body && (body.message || body.error)) ||
      res.statusText ||
      `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.body = body;
    throw err;
  }

  // Prefer returning parsed JSON/object/array when available,
  // otherwise return the raw text (or null if empty).
  return body !== null ? body : null;
}
