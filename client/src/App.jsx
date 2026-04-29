// Main App component - Router and layout
import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { storage } from "./api";
import Home from "./pages/Home";
import RecipeDetail from "./pages/RecipeDetail";
import Login from "./pages/Login";
import "./index.css";

export default function App() {
  const [user, setUser] = useState(storage.getUser());

  useEffect(() => {
    const syncUser = () => setUser(storage.getUser());
    window.addEventListener("flavortown-auth-change", syncUser);
    return () => window.removeEventListener("flavortown-auth-change", syncUser);
  }, []);
  
  const handleLogout = () => {
    storage.clearAll();
  };

  return (
    <Router>
      <div className="min-h-screen bg-bg">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-amber-200">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link to="/" className="text-3xl font-syne font-bold text-cta">
              🍊 FlavorTown
            </Link>
            <div className="flex gap-4 items-center">
              {user ? (
                <>
                  <span className="text-sm text-text">Welcome, {user.username}!</span>
                  <button
                    onClick={handleLogout}
                    className="btn-primary text-sm"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn-primary">
                  Login
                </Link>
              )}
            </div>
          </nav>
        </header>

        {/* Routes */}
        <main className="max-w-6xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-amber-200 mt-12">
          <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
            <p>🍽️ FlavorTown © 2024 - Discover delicious recipes today!</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
