// API client - axios wrapper for backend communication
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "/api"; // Use env var for production, proxy for dev

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
});

// Add token to all requests if logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const authAPI = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  register: (email, username, password) => 
    api.post("/auth/register", { email, username, password }),
};

// Recipes API calls
export const recipesAPI = {
  getAll: (params = {}) => api.get("/recipes", { params }),
  getById: (id) => api.get(`/recipes/${id}`),
};

// Reviews API calls
export const reviewsAPI = {
  create: (recipeId, rating, text) => 
    api.post("/reviews", { recipeId, rating, text }),
  getByRecipe: (recipeId) => api.get(`/reviews/${recipeId}`),
  delete: (reviewId) => api.delete(`/reviews/${reviewId}`),
};

// Storage helpers for auth token
export const storage = {
  setToken: (token) => {
    localStorage.setItem("token", token);
  },
  getToken: () => localStorage.getItem("token"),
  removeToken: () => localStorage.removeItem("token"),
  setUser: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    window.dispatchEvent(new Event("flavortown-auth-change"));
  },
  getUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },
  clearAll: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("flavortown-auth-change"));
  },
};

export default api;
