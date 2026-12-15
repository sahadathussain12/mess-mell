# 🍚 Mess Meal — মেসের খাবার হিসাব

A meal accounting web app for messes (shared student housing). The manager creates a mess and shares a join code; members join and track daily meals, bazar expenses and deposits. The app calculates the meal rate and each member's balance automatically.

🖥️ **Server repo:** https://github.com/sahadathussain12/mess-mell-server

## ✨ Features

- 🏠 Create a mess and invite members with a join code
- 👥 Member management with deposits
- 🍽️ Daily meal entry for every member
- 🛒 Bazar (grocery) expense tracking
- 🧮 Automatic meal rate = total bazar ÷ total meals
- 💰 Per-member cost and balance (deposit − cost)
- 🔐 Login/signup, manager-only add/edit/delete, toast notifications
- 📱 Fully responsive design

## 🛠️ Tech Stack

Next.js · TypeScript · React · Tailwind CSS · Node.js · Express.js · MongoDB · React Toastify

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Create a `.env.local` file (see `.env.example`):

```
NEXT_PUBLIC_BACKEND_API=http://localhost:5000
```

## 💻 VS Code e nijer moto change korte chaile

- `src/app/page.tsx` — Dashboard (mess create/join, hisab)
- `src/app/members|meals|expenses/page.tsx` — prottek page
- `src/lib/members.ts`, `meals.ts`, `bazer.ts`, `mess.ts`, `auth.ts` — API call
- `src/lib/calculate.ts` — meal rate / balance hisab
- Color change: page gulay `teal`/`emerald` class, `src/app/layout.tsx` header

Local run: `npm install` → `.env.local` e `NEXT_PUBLIC_BACKEND_API=http://localhost:5000` → `npm run dev`

## 🚀 Vercel Deploy

Vercel > Add New > Project > Import `sahadathussain12/mess-mell` > Environment Variable: `NEXT_PUBLIC_BACKEND_API` = server er live URL > Deploy.

---

Built by [Sahadat Hussain](https://github.com/sahadathussain12) — MERN Stack Developer
