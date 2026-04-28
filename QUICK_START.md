# ⚡ QUICK START - Copy & Paste

## For the Impatient (TL;DR)

### ✅ First Time Setup (5 minutes)

```bash
# Terminal 1: Backend Setup
cd server
npm install
npx prisma migrate dev --name init
npx node seed.js
npm run dev

# Terminal 2: Frontend Setup
cd client
npm install
npm run dev
```

Done! Open **http://localhost:3000** 🎉

### Demo Account
```
Email: demo@flavortown.com
Password: password123
```

---

## Running Again (After First Setup)

### Terminal 1
```bash
cd server && npm run dev
```

### Terminal 2
```bash
cd client && npm run dev
```

---

## 🔥 If Something Breaks

### "Cannot find module"
```bash
# Terminal 1
cd server && rm -rf node_modules package-lock.json && npm install

# Terminal 2
cd client && rm -rf node_modules package-lock.json && npm install
```

### "Address already in use"
- Kill the process or use a different port
- Or restart your computer 😅

### Database errors
```bash
cd server
rm prisma/dev.db
npx prisma migrate dev --name init
npx node seed.js
```

### Nothing shows on screen
1. Check both terminals are running
2. Go to http://localhost:3000 (not 5000!)
3. Open browser DevTools (F12) for errors

---

## What Each Terminal Does

| Terminal | Command | Port | What It Does |
|----------|---------|------|-------------|
| 1 | `npm run dev` (server/) | 5000 | Runs Express API |
| 2 | `npm run dev` (client/) | 3000 | Runs React app |

Both MUST be running!

---

## Test It Works

- [ ] Frontend loads (http://localhost:3000)
- [ ] 10 recipes visible
- [ ] Search works
- [ ] Filters work
- [ ] Click recipe → detail page loads
- [ ] Login works (demo@flavortown.com / password123)
- [ ] Can leave a review
- [ ] Review appears instantly

---

## File Locations (For When You Edit)

```
Add new recipe?           → server/seed.js
Change colors?            → client/tailwind.config.js
Add new page?             → client/src/pages/
Add new component?        → client/src/components/
Add new API route?        → server/routes/
Change fonts?             → client/index.html + tailwind.config.js
Adjust database?          → server/prisma/schema.prisma
```

---

## Build for Production

```bash
# Frontend
cd client
npm run build
# Creates "dist" folder ready to deploy

# Backend
cd server
# Just deploy the server/ folder as-is
# Make sure to set .env variables on hosting!
```

---

## That's It! 🚀

No paid APIs. No weird setup. Just Node + React + SQLite.

**Happy hacking!** 🍊
