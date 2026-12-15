"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { getToken, getUser, getMessId, setMessId, logout } from "../lib/api";
import { getMyMesses, createMess, joinMess } from "../lib/mess";
import { getMembers } from "../lib/members";
import { getMeals } from "../lib/meals";
import { getExpenses } from "../lib/bazer";
import { calculateMealRate, calculateSummary } from "../lib/calculate";
import { Expense, MealEntry, Member, Mess } from "../types";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [messes, setMesses] = useState<Mess[]>([]);
  const [mess, setMess] = useState<Mess | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [messName, setMessName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadMess(m: Mess) {
    setMess(m); setMessId(m._id);
    const [mem, mea, exp] = await Promise.all([getMembers(m._id), getMeals(m._id), getExpenses(m._id)]);
    setMembers(mem); setMeals(mea); setExpenses(exp);
  }
  async function load() {
    if (!getToken()) { setLoading(false); return; }
    setUser(getUser());
    try {
      const list = await getMyMesses();
      setMesses(list);
      const saved = list.find((m) => m._id === getMessId()) || list[0];
      if (saved) await loadMess(saved);
    } catch (e: any) { toast.error(e.message); }
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      const m = await createMess(messName);
      toast.success("Mess create hoyeche! Join code: " + m.joinCode);
      setMessName(""); setMesses([...messes, m]); await loadMess(m);
    } catch (err: any) { toast.error(err.message); }
  }
  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    try {
      const m = await joinMess(joinCode);
      toast.success("Mess e join hoyeche!");
      setJoinCode(""); setMesses([...messes, m]); await loadMess(m);
    } catch (err: any) { toast.error(err.message); }
  }

  if (loading) return <p className="text-center py-10">Load hocche...</p>;

  if (!user) return (
    <div className="text-center py-10">
      <h1 className="text-4xl font-bold mb-3">🍚 Mess Meal</h1>
      <p className="mb-2 text-lg">মেসের খাবার হিসাব — meal, bazar, deposit sob ek jaygay।</p>
      <p className="mb-6 text-teal-800">Manager mess create kore join code debe, member ra code diye join korbe। Meal rate ar balance auto hisab hobe।</p>
      <div className="flex gap-3 justify-center">
        <Link href="/signup" className="bg-teal-700 text-white px-6 py-3 rounded-full font-semibold">Account khulo</Link>
        <Link href="/login" className="bg-white border border-teal-700 text-teal-800 px-6 py-3 rounded-full font-semibold">Login</Link>
      </div>
    </div>
  );

  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
  const totalMeals = meals.reduce((s, m) => s + m.meals, 0);
  const rate = calculateMealRate(meals, expenses);
  const summary = calculateSummary(members, meals, expenses);
  const input = "border border-teal-200 rounded-lg px-3 py-2 w-full bg-white";
  const btn = "bg-teal-700 text-white px-4 py-2 rounded-lg font-semibold w-full";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <h1 className="text-2xl font-bold mr-auto">Assalamu alaikum, {user.name} 👋</h1>
        <button onClick={() => { logout(); location.reload(); }} className="text-sm bg-white border border-teal-200 px-3 py-1 rounded-full">Logout</button>
      </div>

      {messes.length > 0 && (
        <select className={input + " mb-5"} value={mess?._id || ""} onChange={(e) => { const m = messes.find((x) => x._id === e.target.value); if (m) loadMess(m); }}>
          {messes.map((m) => <option key={m._id} value={m._id}>{m.name} {m.isManager ? "(Manager)" : "(Member)"}</option>)}
        </select>
      )}

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <form onSubmit={handleCreate} className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 p-5">
          <h2 className="font-bold mb-1">🏠 Notun Mess Create Koro</h2>
          <p className="text-sm mb-3">Tumi hobe manager. Join code pabe, member der diye dao।</p>
          <input className={input + " mb-3"} placeholder="Mess er name (jemon: Shanti Mess)" value={messName} onChange={(e) => setMessName(e.target.value)} required />
          <button className={btn}>Mess Create Koro</button>
        </form>
        <form onSubmit={handleJoin} className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 p-5">
          <h2 className="font-bold mb-1">🔑 Join Code Diye Join Koro</h2>
          <p className="text-sm mb-3">Manager er kach theke code niye ekhane bosao।</p>
          <input className={input + " mb-3 uppercase"} placeholder="Join code (jemon: A1B2C3)" value={joinCode} onChange={(e) => setJoinCode(e.target.value)} required />
          <button className={btn}>Join Koro</button>
        </form>
      </div>

      {mess && (
        <div>
          <div className="bg-gradient-to-r from-teal-800 to-emerald-600 text-white rounded-2xl shadow-lg p-5 mb-5 flex flex-wrap gap-3 items-center">
            <div className="mr-auto">
              <h2 className="text-xl font-bold">{mess.name}</h2>
              <p className="text-sm">{mess.isManager ? "Tumi ei mess er Manager 👑" : "Tumi member — sudhu hisab dekhte parbe"}</p>
            </div>
            <div className="bg-white text-teal-900 rounded-xl px-4 py-2 text-center">
              <p className="text-xs">Join Code</p>
              <p className="font-bold text-lg tracking-widest">{mess.joinCode}</p>
            </div>
            <button className="bg-amber-500 px-3 py-2 rounded-lg text-sm" onClick={() => { navigator.clipboard?.writeText(mess.joinCode); toast.success("Join code copy hoyeche!"); }}>Copy</button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 text-center">
            {[["👥 Members", members.length], ["🍽️ Total Meal", totalMeals], ["🛒 Total Bazar", "৳" + totalExpense], ["🧮 Meal Rate", "৳" + rate.toFixed(2)]].map(([label, value]) => (
              <div key={String(label)} className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 p-4">
                <p className="text-sm text-teal-700">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
              </div>
            ))}
          </div>

          <h2 className="font-bold text-lg mb-3">💰 Kar koto hisab</h2>
          <div className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-teal-50 text-left"><th className="p-3">Name</th><th className="p-3">Meal</th><th className="p-3">Deposit</th><th className="p-3">Khoroch</th><th className="p-3">Balance</th></tr></thead>
              <tbody>
                {summary.map((s) => (
                  <tr key={s.member._id} className="border-t">
                    <td className="p-3 font-semibold">{s.member.name} {s.member.role === "manager" ? "👑" : ""}</td>
                    <td className="p-3">{s.totalMeals}</td>
                    <td className="p-3">৳{s.member.deposit}</td>
                    <td className="p-3">৳{s.totalCost.toFixed(0)}</td>
                    <td className={"p-3 font-bold " + (s.balance >= 0 ? "text-teal-700" : "text-red-600")}>
                      {s.balance >= 0 ? "Pabe ৳" + s.balance.toFixed(0) : "Debe ৳" + Math.abs(s.balance).toFixed(0)}
                    </td>
                  </tr>
                ))}
                {summary.length === 0 && <tr><td className="p-3" colSpan={5}>Ekhono member nai</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex gap-3 mt-5 flex-wrap">
            <Link href="/members" className="bg-white border border-teal-700 px-4 py-2 rounded-full font-semibold text-sm">👥 Members</Link>
            <Link href="/meals" className="bg-white border border-teal-700 px-4 py-2 rounded-full font-semibold text-sm">🍽️ Meals</Link>
            <Link href="/expenses" className="bg-white border border-teal-700 px-4 py-2 rounded-full font-semibold text-sm">🛒 Bazar</Link>
          </div>
        </div>
      )}
    </div>
  );
}
