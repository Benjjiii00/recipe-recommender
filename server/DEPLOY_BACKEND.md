# Backend Deployment Configuration

## Render Deployment

### 1. Create Web Service on Render
```bash
Build Command: npm install
Start Command: node index.js
Environment Variables:
  - DATABASE_URL (from PostgreSQL service)
  - JWT_SECRET (generate: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
  - PORT: 10000
  - NODE_ENV: production
  - CORS_ORIGIN: https://yourdomain.vercel.app
```

### 2. Add PostgreSQL Database
- Create new PostgreSQL instance
- Copy connection string
- Set as DATABASE_URL in web service

### 3. Initial Setup
After deploying, run these commands:
```bash
# Create database tables
npx prisma migrate deploy

# Seed with recipes
npx node seed.js

# Verify
curl https://your-backend.onrender.com/health
```

## Environment Variables for Production

Create `.env` in server folder:

```env
# PostgreSQL Connection (from Render, Railway, Supabase, etc.)
DATABASE_URL="postgresql://user:password@host:5432/flavortown"

# Security: Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET="your_64_character_random_string_here"

# Server
PORT=10000
NODE_ENV="production"

# CORS: Allow requests from your frontend URL
CORS_ORIGIN="https://yourdomain.vercel.app"
```

## Deployment Services

### Render (Easiest)
- https://render.com
- Free tier: sleeps after 15 min inactivity
- Paid: $7+/month
- PostgreSQL: $15+/month

### Railway
- https://railway.app
- Free tier: $5 credit/month
- Simple GitHub integration

### Fly.io
- https://fly.io
- Free tier: 3 shared-cpu-1x 256MB VMs
- Good for Docker apps

### AWS/Azure/GCP
- Most complex
- Most scalable
- $0-100+/month

## Database Migration from SQLite

```bash
# 1. Update schema (already done to PostgreSQL)

# 2. Create migration
npx prisma migrate dev --name init_postgres

# 3. Run migration on production database
npx prisma migrate deploy

# 4. Seed recipes
npx node seed.js

# 5. Verify
npx prisma studio
```

## Monitoring & Logs

### Render Logs
- Dashboard → Service → Logs tab
- Real-time server output
- Error tracking

### Prisma Studio
```bash
npx prisma studio
```
Opens web UI to view/edit database (if you have access)

## Testing Production

```bash
# Test API
curl https://your-backend.onrender.com/health

# Check database connection
curl https://your-backend.onrender.com/api/recipes

# Test auth
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@flavortown.com","password":"password123"}'
```

## Common Production Issues

### "Connection timeout"
- PostgreSQL not running
- Connection string wrong
- Firewall blocking connection

### "Database locked"
- SQLite still in use
- Multiple server instances
- Solution: Use PostgreSQL!

### "CORS error"
- Frontend URL not in CORS_ORIGIN
- Update and redeploy

### "JWT validation failed"
- Different JWT_SECRET between deploys
- Use consistent value in environment

## Scaling Tips

### When You Get Busy
1. Render auto-scales
2. Add caching (Redis)
3. Optimize queries
4. Monitor performance

### Database Backups
- Render: Automatic daily
- Railway: Check dashboard
- Manual: `pg_dump` PostgreSQL

## Production Checklist

- [ ] PostgreSQL database created
- [ ] DATABASE_URL set correctly
- [ ] JWT_SECRET changed to random string
- [ ] CORS_ORIGIN set to frontend URL
- [ ] NODE_ENV set to "production"
- [ ] Prisma migrations deployed
- [ ] Database seeded with recipes
- [ ] Health check passes
- [ ] Login works
- [ ] Reviews work end-to-end
- [ ] Error logging configured
- [ ] Backups enabled
