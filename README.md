# FlavorTown 🍊 - Recipe Recommendation Web App

A clean, beginner-friendly recipe discovery platform built with React, Node.js, and SQLite. Search recipes, filter by theme, and leave star reviews!

## ✨ Features

- 🔍 **Search** - Find recipes by theme ("Italian", "BBQ") or name
- 🎨 **Recipe Cards** - See images, difficulty, cook time, and ratings at a glance
- ⭐ **Reviews** - Leave star ratings (1-5) and text reviews when logged in
- 📖 **Recipe Details** - Full ingredients list, step-by-step instructions, and all reviews
- 🔧 **Smart Filters** - Filter by category, difficulty level, and max cook time
- 🔐 **User Auth** - JWT-based login/registration with localStorage persistence
- 🎯 **10 Mock Recipes** - Pre-loaded with delicious recipe ideas

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite + React Router |
| **Styling** | Tailwind CSS + Custom CSS |
| **Backend** | Node.js + Express.js |
| **Database** | SQLite (via Prisma ORM) |
| **Auth** | JWT (stored in localStorage) |
| **API** | REST with axios |

## 📁 Project Structure

```
flavortown/
├── client/                    # React frontend
│   ├── src/
│   │   ├── pages/            # Home, RecipeDetail, Login
│   │   ├── components/       # SearchBar, RecipeCard, ReviewForm, etc.
│   │   ├── api.js           # Axios wrapper + storage helpers
│   │   ├── App.jsx          # Router & layout
│   │   └── index.css        # Global Tailwind + brand styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
└── server/                    # Express backend
    ├── routes/
    │   ├── auth.js          # Login, register, JWT verify
    │   ├── recipes.js       # Get all, get by ID, search/filter
    │   └── reviews.js       # Create, fetch, delete reviews
    ├── prisma/
    │   ├── schema.prisma    # Database models (User, Recipe, Review)
    │   └── dev.db           # SQLite database (auto-generated)
    ├── seed.js              # Populate with 10 mock recipes
    ├── index.js             # Main server file
    ├── package.json
    └── .env                 # JWT_SECRET, DATABASE_URL, PORT
```

## 🎨 Design System

### Colors (Warm & Inviting)
- **Background**: `#FFFBF5` (cream)
- **Accent**: `#EF9F27` (orange)
- **CTA**: `#E24B4A` (red)
- **Text**: `#2C2C2A` (dark brown)

### Fonts
- **Headings**: Syne (bold, modern)
- **Body**: DM Sans (readable, friendly)

## 🚀 Quick Start

### Prerequisites
- **Node.js** 14+ and npm installed
- **Git** (optional, for version control)

### 1️⃣ Install Backend

```bash
cd server
npm install

# Set up database
npx prisma migrate dev --name init
npx node seed.js
```

### 2️⃣ Install Frontend

```bash
cd ../client
npm install
```

### 3️⃣ Start Both Servers

**Terminal 1 - Backend (http://localhost:5000)**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend (http://localhost:3000)**
```bash
cd client
npm run dev
```

Visit **http://localhost:3000** in your browser! 🎉

## 📝 Default Demo Account

```
Email:    demo@flavortown.com
Password: password123
```

## 🔑 Key Features Explained

### Search & Filter
- Filter by **Category** (Italian, BBQ, Vegan, Thai)
- Filter by **Difficulty** (Easy, Medium, Hard)
- Filter by **Max Cook Time** (Any, 15, 30, 60, 120+ min)
- **Search** by recipe name or theme

### Authentication
- Register new account or login
- JWT token stored in browser localStorage
- Token auto-attached to all API requests
- Logout clears session

### Reviews
- Leave **1-5 star ratings**
- Add optional text review (max 200 chars)
- View all reviews on recipe detail page
- Delete your own reviews

## 📚 API Endpoints

### Auth
```
POST   /api/auth/register    - Create account
POST   /api/auth/login       - Login & get JWT token
```

### Recipes
```
GET    /api/recipes          - Get all (with optional filters)
GET    /api/recipes/:id      - Get single recipe with reviews
```

### Reviews
```
POST   /api/reviews          - Create review (requires JWT)
GET    /api/reviews/:recipeId - Get all reviews for recipe
DELETE /api/reviews/:id      - Delete own review
```

## 🔄 Data Flow

1. **Frontend** makes request to `/api/*` endpoint
2. **Vite proxy** forwards to `http://localhost:5000`
3. **Express** handles request, queries **SQLite** via **Prisma**
4. **Response** returns to frontend, updates React state
5. **UI** re-renders with new data

## ⚙️ Environment Variables

Create `server/.env`:
```env
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="your_super_secret_jwt_key_change_in_production"
PORT=5000
NODE_ENV="development"
```

## 🗄️ Database Schema

### User
```
id, email (unique), password, username (unique), createdAt
```

### Recipe
```
id, name, category, description, image, difficulty, 
cookTime (min), servings, ingredients (JSON), 
steps (JSON), createdAt
```

### Review
```
id, rating (1-5), text (optional), userId, recipeId, createdAt
```

## 🐛 Troubleshooting

### "Cannot GET /recipe/:id"
- Make sure **backend is running** on port 5000
- Check browser console for API errors
- Verify routes in `server/routes/` are correct

### "reviews is undefined"
- Ensure recipe detail includes `reviews` in Prisma query
- Check `RecipeDetail.jsx` is properly parsing reviews

### Database locked / migration errors
- Delete `server/prisma/dev.db`
- Run `npx prisma migrate dev --name init` again

### Auth token not persisting
- Check localStorage in browser DevTools
- Verify `storage.js` functions are called on login

## 📦 Build for Production

### Backend
```bash
cd server
# Already ready - just ensure .env has proper secrets
npm start
```

### Frontend
```bash
cd client
npm run build
# Creates optimized `dist/` folder
npm run preview
```

## 🎓 Learning Points

This project teaches:
- ✅ React hooks (useState, useEffect)
- ✅ React Router for multi-page apps
- ✅ Tailwind CSS for rapid styling
- ✅ Express.js REST API design
- ✅ Prisma ORM for database queries
- ✅ JWT authentication flow
- ✅ Environment variables & .env files
- ✅ Client-server communication with Axios

## 📄 License

MIT - Free to use and modify!

## 🙌 Happy Cooking!

Build something delicious with FlavorTown! 🍽️✨

---

**Questions?** Check the code comments - every file has inline explanations!
