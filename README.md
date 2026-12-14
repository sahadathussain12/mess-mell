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
- 🔐 Login with Better Auth, manager-only add/edit/delete
- 📱 Fully responsive design

## 🛠️ Tech Stack

Next.js · TypeScript · React · Tailwind CSS · Node.js · Express.js · MongoDB · Better Auth

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Create a `.env.local` file with `NEXT_PUBLIC_BACKEND_API` pointing to the server before running.

---

Built by [Sahadat Hussain](https://github.com/sahadathussain12) — MERN Stack Developer
