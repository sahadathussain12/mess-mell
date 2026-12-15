import { api, saveLogin } from "./api";
export async function signup(name: string, email: string, password: string) {
  const data = await api("/auth/signup", { method: "POST", body: JSON.stringify({ name, email, password }) });
  saveLogin(data.token, data.user); return data;
}
export async function login(email: string, password: string) {
  const data = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  saveLogin(data.token, data.user); return data;
}
// Google login: Google theke paoya credential (ID token) server e pathai,
// server verify kore same token + user ferot dey (email login er motoi)
export async function googleLogin(credential: string) {
  const data = await api("/auth/google", { method: "POST", body: JSON.stringify({ credential }) });
  saveLogin(data.token, data.user); return data;
}
