# 🚀 FlavorTown Setup Guide

This guide will get you up and running with FlavorTown in under 5 minutes!

## Prerequisites Check

Before starting, verify you have Node.js installed:

```bash
node --version  # Should be 14.0.0 or higher
npm --version   # Should be 6.0.0 or higher
```

If not installed, download from https://nodejs.org/

## Installation Steps

### Step 1: Backend Setup (Terminal 1)

```bash
# Navigate to server directory
cd server

# Install all dependencies
npm install

# Set up the SQLite database and run migrations
npx prisma migrate dev --name init

# Seed database with 10 mock recipes
npx node seed.js

# You should see:
# ✅ Database seeded! 10 recipes added.
```

✅ **Backend database is ready!**

### Step 2: Frontend Setup (Terminal 2)

```bash
# Navigate to client directory (from project root)
cd client

# Install all dependencies
npm install

# You should see all packages installing successfully
```

✅ **Frontend dependencies are ready!**

## Running the Application

### Terminal 1: Start Backend Server

```bash
cd server
npm run dev

# You should see:
# 🚀 FlavorTown server running on http://localhost:5000
```

Keep this terminal running!

### Terminal 2: Start Frontend Dev Server

```bash
cd client
npm run dev

# You should see:
# ➜  Local:   http://localhost:3000/
```

Keep this terminal running!

## 🎉 You're Ready!

1. Open your browser and go to **http://localhost:3000**
2. You should see the FlavorTown home page with 10 recipes!

## Testing the App

### Try These Actions:

1. **Browse Recipes**
   - Scroll through recipe cards
   - Click any recipe to see full details

2. **Search**
   - Type "Italian" or "BBQ" in the search bar
   - See recipes filtered in real-time

3. **Filter**
   - Use the sidebar to filter by difficulty
   - Try "Easy" or "Medium" difficulty

4. **Login**
   - Click "Login" in top right
   - Use demo account:
     - Email: `demo@flavortown.com`
     - Password: `password123`

5. **Leave a Review**
   - Go to any recipe detail page
   - Click 5 stars to rate
   - Add a comment and click "Post Review"
   - See your review appear instantly!

6. **Register**
   - Click "Sign up" on login page
   - Create a new account
   - You can now leave reviews!

## Common Commands Reference

### Backend

```bash
cd server

npm install              # Install dependencies
npm run dev             # Start development server (port 5000)
npx prisma studio      # Open database GUI (optional)
npx node seed.js       # Re-seed database
```

### Frontend

```bash
cd client

npm install             # Install dependencies
npm run dev            # Start dev server (port 3000)
npm run build          # Create optimized build for production
npm run preview        # Preview production build
```

## Stopping the Servers

To stop either server:
- Press `Ctrl + C` in the terminal

## File Structure Quick Reference

```
flavortown/
├── README.md           # Main documentation
├── SETUP.md            # This file
│
├── server/
│   ├── index.js        # Main Express server
│   ├── package.json    # Backend dependencies
│   ├── .env            # Environment config
│   ├── seed.js         # Database seeder
│   ├── routes/
│   │   ├── auth.js     # Login/Register endpoints
│   │   ├── recipes.js  # Recipe endpoints
│   │   └── reviews.js  # Review endpoints
│   └── prisma/
│       └── schema.prisma  # Database schema
│
└── client/
    ├── package.json    # Frontend dependencies
    ├── vite.config.js  # Vite bundler config
    ├── tailwind.config.js # Tailwind CSS config
    ├── index.html      # HTML entry point
    └── src/
        ├── api.js      # API communication
        ├── App.jsx     # Main React component
        ├── pages/      # Page components (Home, Recipe, Login)
        └── components/ # Reusable components (Cards, Forms, etc)
```

## Troubleshooting

### Port Already in Use

If you see "Address already in use":
- Change the port in `server/index.js` or `client/vite.config.js`
- Or kill the process using the port

### Database Errors

If you get Prisma errors:
```bash
cd server
rm prisma/dev.db          # Delete old database
npx prisma migrate dev --name init  # Recreate
npx node seed.js          # Re-seed
```

### Dependencies Won't Install

```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

### Backend Won't Connect

- Make sure backend is running on port 5000
- Check server terminal shows: "🚀 FlavorTown server running on http://localhost:5000"
- Try refreshing the browser

### Review Won't Post

- Make sure you're logged in
- Wait for "✅ Review posted!" message
- Refresh page if review doesn't appear

## Next Steps

After everything works:

1. **Explore the code** - All files have inline comments!
2. **Add more recipes** - Edit `server/seed.js`
3. **Customize colors** - Edit `client/tailwind.config.js`
4. **Deploy** - See README.md for production build steps

## Getting Help

1. Check the **code comments** - every file explains what it does
2. Read **README.md** for full documentation
3. Check the **API Endpoints** section in README.md

## Environment Variables

The `.env` file in `server/` contains:
- `DATABASE_URL` - Points to SQLite database
- `JWT_SECRET` - Secret key for login tokens (⚠️ Change in production!)
- `PORT` - Server port (5000)

## Happy Cooking! 🍊👨‍🍳

Your FlavorTown app is now running! Enjoy discovering and reviewing recipes!

---

**Have fun building!** 🎉
