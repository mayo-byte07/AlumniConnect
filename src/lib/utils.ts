import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export async function apiFetch<T>(path: string, options: { method?: HttpMethod; body?: unknown; token?: string } = {}): Promise<T> {
  const method = options.method ?? "GET";
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = options.token ?? localStorage.getItem("access_token") ?? "";
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${getBackendBaseUrl()}${path}`, {
    method,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }
  return (await res.json()) as T;
}

export function getBackendBaseUrl(): string {
  const url = (import.meta as any).env?.VITE_API_BASE_URL || "http://127.0.0.1:5000";
  return url;
}

export async function registerAndLogin(email: string, password: string, role: string = "ALUMNI"): Promise<string> {
  const base = getBackendBaseUrl();
  const params = new URLSearchParams({ email, password, role });
  const reg = await fetch(`${base}/api/auth/register?${params.toString()}`, { method: "POST" });
  if (!reg.ok && reg.status !== 409) {
    throw new Error(await reg.text());
  }
  const loginForm = new URLSearchParams({ username: email, password });
  const res = await fetch(`${base}/api/auth/login`, { method: "POST", body: loginForm, headers: { "Content-Type": "application/x-www-form-urlencoded" } });
  if (!res.ok) throw new Error(await res.text());
  const json = await res.json();
  const token = json.access_token as string;
  if (token) localStorage.setItem("access_token", token);
  return token;
}

export async function loginAndStoreToken(email: string, password: string): Promise<string> {
  const base = getBackendBaseUrl();
  const loginForm = new URLSearchParams({ username: email, password });
  const res = await fetch(`${base}/api/auth/login`, { method: "POST", body: loginForm, headers: { "Content-Type": "application/x-www-form-urlencoded" } });
  if (!res.ok) throw new Error(await res.text());
  const json = await res.json();
  const token = json.access_token as string;
  if (token) localStorage.setItem("access_token", token);
  return token;
}