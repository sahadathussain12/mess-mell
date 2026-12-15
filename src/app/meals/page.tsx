"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { getToken, getMessId } from "../../lib/api";
import { getMyMesses } from "../../lib/mess";
import { getMembers } from "../../lib/members";
import { getMeals, addMeal, deleteMeal } from "../../lib/meals";
import { MealEntry, Member, Mess } from "../../types";

export default function MealsPage() {
  const [mess, setMess] = useState<Mess | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [memberId, setMemberId] = useState("");
  const [date, setDate] = useState("");
  const [count, setCount] = useState("1");
  const input = "border border-teal-200 rounded-lg px-3 py-2 w-full bg-white";

  async function load() {
    const list = await getMyMesses();
    const m = list.find((x) => x._id === getMessId()) || list[0];
    if (m) {
      setMess(m);
      const mem = await getMembers(m._id); setMembers(mem);
      if (mem[0]) setMemberId(mem[0]._id);
      setMeals(await getMeals(m._id));
    }
  }
  useEffect(() => { setDate(new Date().toISOString().slice(0, 10)); if (getToken()) load().catch((e) => toast.error(e.message)); }, []);

  if (!getToken()) return <p className="text-center py-10">Age <Link href="/login" className="underline font-semibold">login</Link> koro</p>;
  if (!mess) return <p className="text-center py-10">Age <Link href="/" className="underline font-semibold">dashboard</Link> theke mess create ba join koro</p>;
  const nameOf = (id: string) => members.find((m) => m._id === id)?.name || "Member";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try { await addMeal(mess!._id, memberId, date, Number(count)); toast.success("Meal jog hoyeche!"); load(); }
    catch (err: any) { toast.error(err.message); }
  }
  async function remove(meal: MealEntry) {
    if (!confirm("Ei meal delete korbe?")) return;
    try { await deleteMeal(mess!._id, meal._id); toast.success("Meal delete hoyeche"); load(); }
    catch (err: any) { toast.error(err.message); }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">🍽️ Meals — {mess.name}</h1>
      <p className="text-sm mb-5">{mess.isManager ? "Tumi manager, meal add/delete korte parbe 👑" : "Tumi member, sudhu dekhte parbe"}</p>
      {mess.isManager && (
        <form onSubmit={submit} className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 p-5 grid sm:grid-cols-4 gap-3 mb-6">
          <select className={input} value={memberId} onChange={(e) => setMemberId(e.target.value)} required>
            {members.map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
          </select>
          <input className={input} type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          <input className={input} type="number" step="0.5" min="0.5" placeholder="Koy meal" value={count} onChange={(e) => setCount(e.target.value)} required />
          <button className="bg-teal-700 text-white px-4 py-2 rounded-lg font-semibold">Meal Jog Koro</button>
        </form>
      )}
      <div className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="bg-teal-50 text-left"><th className="p-3">Date</th><th className="p-3">Name</th><th className="p-3">Meal</th><th className="p-3"></th></tr></thead>
          <tbody>
            {meals.map((meal) => (
              <tr key={meal._id} className="border-t">
                <td className="p-3">{meal.date}</td><td className="p-3 font-semibold">{nameOf(meal.memberId)}</td><td className="p-3">{meal.meals}</td>
                <td className="p-3">{mess.isManager && <button onClick={() => remove(meal)} className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold">Delete</button>}</td>
              </tr>
            ))}
            {meals.length === 0 && <tr><td className="p-3" colSpan={4}>Ekhono meal nai</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
