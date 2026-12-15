// Sob API call ekhan theke jay. Base URL .env.local theke ase.
export const API = process.env.NEXT_PUBLIC_BACKEND_API || "http://localhost:5000";

export function getToken() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("mess-token") || "";
}
export function saveLogin(token: string, user: unknown) {
  localStorage.setItem("mess-token", token);
  localStorage.setItem("mess-user", JSON.stringify(user));
}
export function logout() {
  localStorage.removeItem("mess-token");
  localStorage.removeItem("mess-user");
  localStorage.removeItem("mess-id");
}
export function getUser() {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem("mess-user") || "null"); } catch { return null; }
}
export function getMessId() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("mess-id") || "";
}
export function setMessId(id: string) { localStorage.setItem("mess-id", id); }

export async function api(path: string, options: RequestInit = {}) {
  const res = await fetch(API + path, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + getToken(), ...(options.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Kichu ekta vul hoyeche");
  return data;
}
