// Login page - Authentication
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI, storage } from "../api";

export default function Login() {
  const [email, setEmail] = useState("demo@flavortown.com");
  const [password, setPassword] = useState("password123");
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let response;
      if (isLogin) {
        response = await authAPI.login(email, password);
      } else {
        response = await authAPI.register(email, username, password);
      }

      // Save auth data
      storage.setToken(response.data.token);
      storage.setUser(response.data.user);
      
      // Redirect to home
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Authentication failed");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card p-8">
        <h1 className="text-3xl mb-6 text-center text-accent">
          {isLogin ? "Welcome Back! 👋" : "Join FlavorTown! 🍊"}
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            required
          />

          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          )}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Loading..." : isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          {isLogin ? "New to FlavorTown?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-accent font-bold hover:underline"
          >
            {isLogin ? "Sign up" : "Login"}
          </button>
        </p>

        <p className="text-center mt-6 text-xs text-gray-500">
          🧪 Demo: demo@flavortown.com / password123
        </p>
      </div>
    </div>
  );
}
