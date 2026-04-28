// Authentication routes - login, register, verify JWT
import express from "express";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// Middleware to verify JWT token
export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

// POST /auth/register - Create new user
router.post("/register", async (req, res) => {
  try {
    const { email, username, password } = req.body;
    
    // Check if user exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ error: "User already exists" });
    
    // In production: hash password with bcrypt!
    // For demo: store plaintext (NOT SECURE)
    const user = await prisma.user.create({
      data: { email, username, password }
    });
    
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
    res.json({ token, user: { id: user.id, email, username } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /auth/login - Authenticate user
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    
    // In production: compare hashed password with bcrypt!
    if (user.password !== password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
    res.json({ token, user: { id: user.id, email, username: user.username } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
