import { api, saveLogin } from "./api";
export async function signup(name: string, email: string, password: string) {
  const data = await api("/auth/signup", { method: "POST", body: JSON.stringify({ name, email, password }) });
  saveLogin(data.token, data.user); return data;
}
export async function login(email: string, password: string) {
  const data = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  saveLogin(data.token, data.user); return data;
}
