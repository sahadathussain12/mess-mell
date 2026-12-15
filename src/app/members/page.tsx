"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { getToken, getMessId } from "../../lib/api";
import { getMyMesses } from "../../lib/mess";
import { getMembers, addMember, addDeposit, deleteMember } from "../../lib/members";
import { Member, Mess } from "../../types";

export default function MembersPage() {
  const [mess, setMess] = useState<Mess | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [name, setName] = useState("");
  const [deposit, setDeposit] = useState("");
  const input = "border border-teal-200 rounded-lg px-3 py-2 w-full bg-white";

  async function load() {
    const list = await getMyMesses();
    const m = list.find((x) => x._id === getMessId()) || list[0];
    if (m) { setMess(m); setMembers(await getMembers(m._id)); }
  }
  useEffect(() => { if (getToken()) load().catch((e) => toast.error(e.message)); }, []);

  if (!getToken()) return <p className="text-center py-10">Age <Link href="/login" className="underline font-semibold">login</Link> koro</p>;
  if (!mess) return <p className="text-center py-10">Age <Link href="/" className="underline font-semibold">dashboard</Link> theke mess create ba join koro</p>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try { await addMember(mess!._id, name, Number(deposit) || 0); toast.success("Member jog hoyeche!"); setName(""); setDeposit(""); load(); }
    catch (err: any) { toast.error(err.message); }
  }
  async function depositAdd(m: Member) {
    const amount = prompt(m.name + " er deposit koto taka jog hobe?");
    if (!amount) return;
    try { await addDeposit(mess!._id, m._id, Number(amount)); toast.success("Deposit jog hoyeche!"); load(); }
    catch (err: any) { toast.error(err.message); }
  }
  async function remove(m: Member) {
    if (!confirm(m.name + " ke delete korbe?")) return;
    try { await deleteMember(mess!._id, m._id); toast.success("Member delete hoyeche"); load(); }
    catch (err: any) { toast.error(err.message); }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">👥 Members — {mess.name}</h1>
      <p className="text-sm mb-5">{mess.isManager ? "Tumi manager, member add/delete korte parbe 👑" : "Tumi member, sudhu dekhte parbe"}</p>
      {mess.isManager && (
        <form onSubmit={submit} className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 p-5 grid sm:grid-cols-3 gap-3 mb-6">
          <input className={input} placeholder="Member er name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className={input} type="number" placeholder="Deposit (taka)" value={deposit} onChange={(e) => setDeposit(e.target.value)} />
          <button className="bg-teal-700 text-white px-4 py-2 rounded-lg font-semibold">Member Jog Koro</button>
        </form>
      )}
      <div className="grid sm:grid-cols-2 gap-3">
        {members.map((m) => (
          <div key={m._id} className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 p-4 flex items-center gap-3">
            <div className="mr-auto">
              <p className="font-bold">{m.name} {m.role === "manager" ? "👑 Manager" : ""}</p>
              <p className="text-sm">Deposit: ৳{m.deposit}</p>
            </div>
            {mess.isManager && <button onClick={() => depositAdd(m)} className="bg-teal-50 text-teal-800 px-3 py-1 rounded-full text-sm font-semibold">+ Deposit</button>}
            {mess.isManager && m.role !== "manager" && <button onClick={() => remove(m)} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">Delete</button>}
          </div>
        ))}
      </div>
    </div>
  );
}
