export type User = {
  name: string;
  email: string;
};
export type FieldErrors = Partial<Record<"name" | "email" | "password", string>>;
export class ApiError extends Error {
  status: number;
  fieldErrors: FieldErrors;
  constructor(status: number, message: string, fieldErrors: FieldErrors = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}
function getCookie(name: string): string {
  const match = document.cookie.match(new RegExp("(^|; )" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[2]) : "";
}
async function request<T>(url: string, method: "GET" | "POST" = "GET", body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCookie("csrftoken"),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(res.status, data.error ?? "Etwas ist schiefgelaufen.", data.errors ?? {});
  }
  return data as T;
}
export function initCsrf() {
  return request<{ ok: boolean }>("/api/csrf");
}
export async function getMe(): Promise<User | null> {
  try {
    const data = await request<{ user: User }>("/api/me");
    return data.user;
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) return null;
    throw err;
  }
}
export async function register(name: string, email: string, password: string): Promise<User> {
  const data = await request<{ user: User }>("/api/register", "POST", { name, email, password });
  return data.user;
}
export async function login(email: string, password: string): Promise<User> {
  const data = await request<{ user: User }>("/api/login", "POST", { email, password });
  return data.user;
}
export async function logout() {
  await request("/api/logout", "POST");
}
