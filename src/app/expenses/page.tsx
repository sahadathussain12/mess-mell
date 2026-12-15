"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { getToken, getMessId } from "../../lib/api";
import { getMyMesses } from "../../lib/mess";
import { getExpenses, addExpense, deleteExpense } from "../../lib/bazer";
import { Expense, Mess } from "../../types";

export default function ExpensesPage() {
  const [mess, setMess] = useState<Mess | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const input = "border border-teal-200 rounded-lg px-3 py-2 w-full bg-white";

  async function load() {
    const list = await getMyMesses();
    const m = list.find((x) => x._id === getMessId()) || list[0];
    if (m) { setMess(m); setExpenses(await getExpenses(m._id)); }
  }
  useEffect(() => { setDate(new Date().toISOString().slice(0, 10)); if (getToken()) load().catch((e) => toast.error(e.message)); }, []);

  if (!getToken()) return <p className="text-center py-10">Age <Link href="/login" className="underline font-semibold">login</Link> koro</p>;
  if (!mess) return <p className="text-center py-10">Age <Link href="/" className="underline font-semibold">dashboard</Link> theke mess create ba join koro</p>;
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try { await addExpense(mess!._id, date, Number(amount), description); toast.success("Bazar jog hoyeche!"); setAmount(""); setDescription(""); load(); }
    catch (err: any) { toast.error(err.message); }
  }
  async function remove(exp: Expense) {
    if (!confirm("Ei bazar delete korbe?")) return;
    try { await deleteExpense(mess!._id, exp._id); toast.success("Bazar delete hoyeche"); load(); }
    catch (err: any) { toast.error(err.message); }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">🛒 Bazar — {mess.name}</h1>
      <p className="text-sm mb-5">{mess.isManager ? "Tumi manager, bazar add/delete korte parbe 👑" : "Tumi member, sudhu dekhte parbe"} · Total bazar: <b>৳{total}</b></p>
      {mess.isManager && (
        <form onSubmit={submit} className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 p-5 grid sm:grid-cols-4 gap-3 mb-6">
          <input className={input} type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          <input className={input} type="number" placeholder="Amount (taka)" value={amount} onChange={(e) => setAmount(e.target.value)} required />
          <input className={input} placeholder="Ki bazar (jemon: chal, dal)" value={description} onChange={(e) => setDescription(e.target.value)} />
          <button className="bg-teal-700 text-white px-4 py-2 rounded-lg font-semibold">Bazar Jog Koro</button>
        </form>
      )}
      <div className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="bg-teal-50 text-left"><th className="p-3">Date</th><th className="p-3">Bazar</th><th className="p-3">Amount</th><th className="p-3"></th></tr></thead>
          <tbody>
            {expenses.map((exp) => (
              <tr key={exp._id} className="border-t">
                <td className="p-3">{exp.date}</td><td className="p-3">{exp.description || "Bazar"}</td><td className="p-3 font-semibold">৳{exp.amount}</td>
                <td className="p-3">{mess.isManager && <button onClick={() => remove(exp)} className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold">Delete</button>}</td>
              </tr>
            ))}
            {expenses.length === 0 && <tr><td className="p-3" colSpan={4}>Ekhono bazar nai</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
