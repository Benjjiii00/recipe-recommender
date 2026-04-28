// Main Express server - FlavorTown API
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import recipeRoutes from "./routes/recipes.js";
import reviewRoutes from "./routes/reviews.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors()); // Allow requests from frontend
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "FlavorTown API is running! 🍊" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/reviews", reviewRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 FlavorTown server running on http://localhost:${PORT}`);
});
