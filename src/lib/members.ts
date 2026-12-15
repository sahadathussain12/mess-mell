import { api } from "./api";
import { Member } from "../types";
export const getMembers = (messId: string): Promise<Member[]> => api(`/members?messId=${messId}`);
export const addMember = (messId: string, name: string, deposit: number) =>
  api("/members", { method: "POST", body: JSON.stringify({ messId, name, deposit }) });
export const updateMember = (messId: string, id: string, data: Partial<Member>) =>
  api(`/members/${id}`, { method: "PUT", body: JSON.stringify({ messId, ...data }) });
export const addDeposit = (messId: string, id: string, amount: number) =>
  api(`/members/${id}/deposit`, { method: "POST", body: JSON.stringify({ messId, amount }) });
export const deleteMember = (messId: string, id: string) =>
  api(`/members/${id}?messId=${messId}`, { method: "DELETE" });
