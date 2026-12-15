"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { signup } from "../../lib/auth";
import GoogleButton from "../../components/GoogleButton";

export default function Page() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const input = "border border-teal-200 rounded-lg px-3 py-2 w-full bg-white mb-3";
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await signup(name, email, password);
      toast.success("Account khola hoyeche! 🎉");
      router.push("/");
    } catch (err: any) { toast.error(err.message); }
  }
  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-md ring-1 ring-teal-100 p-6 max-w-md mx-auto mt-6">
      <h1 className="text-2xl font-bold mb-4 text-center">🍚 Account Khulo</h1>
      <input className={input} placeholder="Tomar name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input className={input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className={input} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button className="bg-teal-700 text-white px-4 py-2 rounded-lg font-semibold w-full">Account Khulo</button>
      <div className="flex items-center gap-3 my-4">
        <hr className="flex-1 border-teal-100" />
        <span className="text-xs text-teal-700 font-semibold">othoba</span>
        <hr className="flex-1 border-teal-100" />
      </div>
      <GoogleButton />
      <p className="text-center text-sm mt-4">
        Agei account ache? 
        <Link href="login" className="text-teal-700 font-semibold underline">Login koro</Link>
      </p>
    </form>
  );
}
