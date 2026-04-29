⚡ DEPLOY FLAVORTOWN IN 10 MINUTES

This is the fastest path to go live globally. Follow these exact steps.

---

## STEP 1: Update Backend Config (2 min)

```bash
cd server

# Your new .env file with PostgreSQL
# DATABASE_URL will be provided by hosting service
cat > .env << 'EOF'
DATABASE_URL="postgresql://user:password@host:5432/flavortown"
JWT_SECRET="generate_random_32_char_string_here"
PORT=10000
NODE_ENV="production"
CORS_ORIGIN="https://yourdomain.vercel.app"
EOF
```

Generate JWT_SECRET:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## STEP 2: Create PostgreSQL Database (3 min)

### Option A: Render (Recommended)
1. https://render.com
2. Sign up (use GitHub)
3. "New +" → "PostgreSQL"
4. Create database
5. Copy connection string
6. Paste as DATABASE_URL in your .env

### Option B: Railway
1. https://railway.app
2. Create new project
3. Add PostgreSQL plugin
4. Copy connection string

### Option C: Supabase (Free tier)
1. https://supabase.com
2. Create project
3. Copy PostgreSQL connection string

---

## STEP 3: Deploy Backend (2 min)

### On Render:
1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repo
4. Set root directory: `server`
5. Build command: `npm install`
6. Start command: `node index.js`
7. Add environment variables from your .env
8. Click "Deploy"
9. Copy your backend URL: `https://your-backend.onrender.com`

Backend will be live in 2-3 minutes.

---

## STEP 4: Set Up Database Tables (1 min)

After backend deploys:

```bash
# Create tables
npx prisma migrate deploy

# Seed recipes
npx node seed.js

# Verify (optional)
npx prisma studio
```

---

## STEP 5: Deploy Frontend (2 min)

### On Vercel:
1. https://vercel.com
2. "Import Project" → GitHub
3. Select your client/ folder
4. Set environment variable:
   - Name: `VITE_API_URL`
   - Value: `https://your-backend.onrender.com` (from Step 3)
5. Click "Deploy"
6. Get your frontend URL: `https://your-app.vercel.app`

Frontend will be live in 1-2 minutes.

---

## STEP 6: Test Everything (1 min)

1. Visit https://your-app.vercel.app
2. See 10 recipes ✓
3. Click recipe, see details ✓
4. Login with demo@flavortown.com / password123 ✓
5. Leave a review ✓
6. Review appears ✓

**You're live! 🎉**

---

## Optional: Add Custom Domain (2 min)

1. Buy domain at Namecheap or Cloudflare
2. In Vercel: Settings → Domains → Add
3. Follow DNS setup
4. Wait 5-30 minutes for DNS
5. Your domain now points to your app!

---

## URLs You Now Have

| What | URL |
|------|-----|
| Frontend | https://your-app.vercel.app |
| Backend API | https://your-backend.onrender.com |
| Database | (managed by Render) |
| Custom Domain | https://yourdomain.com (optional) |

---

## Share Your App!

Your FlavorTown is now on the internet!
- Send URL to friends
- Post on social media
- Add to portfolio
- Show off! 🍊

---

## Troubleshooting

### "Cannot connect to API"
- Did you set VITE_API_URL in Vercel?
- Did you wait 2 min for backend to start?
- Check backend URL is correct

### "Recipes not showing"
- Did you run `npx node seed.js`?
- Check database connection string
- Look at Render logs for errors

### "Login doesn't work"
- Is backend running? (check Render dashboard)
- Is database migrated? (run `npx prisma migrate deploy`)
- Check JWT_SECRET is set

### "Error: Cannot read property 'map' of undefined"
- Database wasn't seeded
- Run `npx node seed.js`

---

## ✅ You're Done!

Your app is live, backed up, scaled, and accessible worldwide.

Next: Add custom domain, share with friends, enjoy! 🚀

---

**Questions?** Read DEPLOY.md for detailed guide
**Local dev?** See SETUP.md
