🚀 DEPLOY FLAVORTOWN GLOBALLY

This guide shows how to launch FlavorTown to the world using free/cheap services.

Total time: ~30 minutes
Cost: Free tier options available (or ~$15/month for production)

---

## 🎯 QUICK DEPLOYMENT PATH

### Option A: Render (Recommended - Simplest)

**Backend on Render:**
1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +"  → "Web Service"
4. Connect your GitHub repo
5. Configure:
   - Build Command: `npm install`
   - Start Command: `node index.js`
   - Environment Variables:
     - `DATABASE_URL`: (get from PostgreSQL step below)
     - `JWT_SECRET`: (generate random string)
     - `PORT`: 10000
6. Deploy!

**PostgreSQL on Render:**
1. Click "New +"  → "PostgreSQL"
2. Create database
3. Copy connection string → paste as `DATABASE_URL` in web service
4. Run: `npx prisma migrate deploy` to create tables
5. Run: `npx node seed.js` to add recipes

**Frontend on Vercel:**
1. Go to https://vercel.com
2. Import your client/ folder
3. Set build: `npm run build`
4. Add env var:
   - `VITE_API_URL`: https://your-render-url.onrender.com
5. Deploy!
6. Get your free domain: yourdomain.vercel.app

---

### Option B: Railway (Good Alternative)

**Backend:**
1. https://railway.app
2. Create new project
3. Connect GitHub repo
4. Set root directory: `server`
5. Add PostgreSQL plugin
6. Deploy!

**Frontend:**
Same as Vercel above.

---

### Option C: Full DIY (Cheapest - VPS)

Use DigitalOcean, Linode, or Vultr ($5-10/month):
1. Create Ubuntu droplet
2. SSH in
3. Install Node & PostgreSQL
4. Clone repo
5. `cd server && npm install && npm start`
6. Use Nginx as reverse proxy
7. Get free SSL with Let's Encrypt

---

## 📋 DEPLOYMENT CHECKLIST

### Backend Setup
- [ ] Update Prisma schema to PostgreSQL (✅ Done)
- [ ] Create PostgreSQL database
- [ ] Update `.env` with:
  - [ ] DATABASE_URL (PostgreSQL connection)
  - [ ] JWT_SECRET (random strong string)
  - [ ] PORT (use 10000 or higher)
- [ ] Run `npx prisma migrate deploy`
- [ ] Run `npx node seed.js`
- [ ] Test API at /health endpoint

### Frontend Setup
- [ ] Build: `npm run build`
- [ ] Update API URL to backend URL
- [ ] Deploy to Vercel/Netlify
- [ ] Test login at yourdomain.vercel.app

### Custom Domain (Optional)
- [ ] Buy domain (Namecheap, Cloudflare)
- [ ] Connect to Vercel/Render
- [ ] Wait for DNS propagation (5 min - 48 hours)

---

## 🔑 ENVIRONMENT VARIABLES

**Backend (.env on hosting):**
```
DATABASE_URL=postgresql://user:pass@host:5432/flavortown
JWT_SECRET=your_random_string_here_32_chars_minimum
PORT=10000
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.vercel.app
```

**Frontend (.env.local in client/):**
```
VITE_API_URL=https://your-backend.onrender.com
```

---

## 💾 DATABASE SETUP

### Create PostgreSQL (Render):
1. Click "New +"  → "PostgreSQL"
2. Copy connection string
3. Format: `postgresql://user:password@host:5432/db`

### Migrate from SQLite:
```bash
# Update schema
npm install -g prisma
npx prisma migrate deploy

# Seed recipes
npx node seed.js

# Verify
npx prisma studio
```

---

## 🧪 TESTING YOUR DEPLOYMENT

1. Visit frontend URL
2. See "FlavorTown" header ✓
3. 10 recipes visible ✓
4. Click recipe → loads detail page ✓
5. Login with demo account ✓
6. Leave review ✓
7. Review appears instantly ✓

---

## 🆘 COMMON ISSUES

### "Cannot connect to API"
- Check backend URL in frontend .env
- Check CORS_ORIGIN matches frontend URL
- Check backend is running

### "Database connection failed"
- Verify DATABASE_URL in backend .env
- Check PostgreSQL is running
- Try: `psql <your-connection-string>`

### "Tables don't exist"
```bash
npx prisma migrate deploy
npx prisma db seed
```

### "SSL certificate error"
- Wait 5-10 minutes for DNS
- Clear browser cache
- Try incognito window

---

## 📊 ESTIMATED COSTS (Monthly)

| Service | Free Tier | Paid Tier |
|---------|-----------|-----------|
| Render Web | $0 (sleeps) | $7+ |
| Render DB | $0 (sleeps) | $15+ |
| Vercel Front | $0 | $20+ |
| Domain | - | $10/year |
| **Total** | **$0** | **$32+** |

Free tier suitable for hobby projects. Production needs paid tier.

---

## 🎓 WHAT'S HAPPENING

1. **Frontend (React)** deployed to Vercel
   - Static files cached globally
   - Ultra-fast loads worldwide
   - Automatic HTTPS

2. **Backend (Express)** deployed to Render
   - Runs Node.js server
   - Connects to PostgreSQL
   - Handles API requests

3. **Database (PostgreSQL)** on Render/Railway
   - All recipes stored
   - User accounts saved
   - Reviews persisted

4. **Custom Domain** (optional)
   - yourdomain.com → Vercel
   - DNS routing

---

## 🔐 SECURITY FOR PRODUCTION

Before launching publicly:
- [ ] Change JWT_SECRET to random string
- [ ] Enable HTTPS (auto on Vercel/Render)
- [ ] Set CORS_ORIGIN to your domain
- [ ] Hash passwords in auth (bcrypt ready)
- [ ] Add rate limiting (optional)
- [ ] Set DATABASE_URL to production DB

---

## ✅ NEXT STEPS AFTER DEPLOYMENT

1. Share your live URL with friends
2. Monitor performance at Render/Vercel dashboards
3. Add more recipes via database
4. Consider custom domain
5. Scale when needed (usually never for hobby project)

---

**Your app is ready for the world! 🌍🍊**

Questions? Check README.md or SETUP.md
