import { api } from "./api";
import { Mess } from "../types";
export const getMyMesses = (): Promise<Mess[]> => api("/messes/my");
export const createMess = (name: string): Promise<Mess> =>
  api("/messes", { method: "POST", body: JSON.stringify({ name }) });
export const joinMess = (joinCode: string): Promise<Mess> =>
  api("/messes/join", { method: "POST", body: JSON.stringify({ joinCode }) });
