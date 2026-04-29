# Database migration from SQLite to PostgreSQL
# This file documents the migration process

## Prerequisites
- PostgreSQL database created (via Render, Railway, or Supabase)
- Connection string ready

## Steps to Migrate

### 1. Update Prisma Schema
The schema.prisma has been updated to use PostgreSQL:
- Changed provider from "sqlite" to "postgresql"
- Added database indexes for performance
- Added unique constraint on (userId, recipeId) for reviews

### 2. Create Migration
```bash
cd server
npx prisma migrate dev --name init_postgres
```

This will:
- Create the migration file
- Apply it to your PostgreSQL database
- Generate Prisma Client

### 3. Update Environment Variables
```bash
# Update DATABASE_URL in .env
DATABASE_URL="postgresql://user:password@host:5432/flavortown"
```

### 4. Re-seed Database (Optional)
```bash
npx node seed.js
```

This populates the 10 mock recipes into PostgreSQL.

### 5. Verify Connection
```bash
npx prisma studio
# Opens GUI to inspect database
```

## Differences from SQLite
| Feature | SQLite | PostgreSQL |
|---------|--------|-----------|
| File | Local file | Remote server |
| Scaling | Single user | Thousands of users |
| Backups | Manual | Automatic |
| Performance | Slow with concurrent users | Fast & scalable |
| Hosting | Any | Dedicated services |

## Connection String Format
```
postgresql://[user[:password]@][host][:port][/database]
```

Example:
```
postgresql://flavortown_user:MySecurePass123@db.render.com:5432/flavortown
```

## Rollback (If Needed)
```bash
npx prisma migrate resolve --rolled-back init_postgres
npx prisma migrate dev
```
