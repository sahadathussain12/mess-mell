import Link from "next/link";
import { ToastContainer } from "react-toastify";
import "./globals.css";

export const metadata = {
  title: "Mess Meal — মেসের খাবার হিসাব",
  description: "Mess er meal, bazar ar deposit er hisab ek jaygay",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className="min-h-screen flex flex-col">
        <header className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-600 text-white shadow-lg">
          <nav className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
            <Link href="/" className="font-bold text-lg mr-auto">🍚 Mess Meal</Link>
            <Link href="/" className="hover:underline text-sm hidden md:inline">Dashboard</Link>
            <Link href="/members" className="hover:underline text-sm hidden md:inline">Members</Link>
            <Link href="/meals" className="hover:underline text-sm hidden md:inline">Meals</Link>
            <Link href="/expenses" className="hover:underline text-sm hidden md:inline">Bazar</Link>
            <Link href="/login" className="bg-amber-400 text-teal-950 px-3 py-1 rounded-full text-sm font-semibold">Login</Link>
          </nav>
        </header>
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 pb-24 md:pb-6">{children}</main>
        <footer className="text-center text-sm text-teal-800 py-4">Mess Meal — মেসের খাবার হিসাব, sohoje</footer>

        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-teal-100 shadow-lg z-50">
          <div className="grid grid-cols-4 text-center text-xs font-semibold text-teal-900">
            <Link href="/" className="py-3">🏠<br />Dashboard</Link>
            <Link href="/members" className="py-3">👥<br />Members</Link>
            <Link href="/meals" className="py-3">🍽️<br />Meals</Link>
            <Link href="/expenses" className="py-3">🛒<br />Bazar</Link>
          </div>
        </nav>
        <ToastContainer position="top-center" autoClose={3000} />
      </body>
    </html>
  );
}
