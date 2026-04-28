// Reviews routes - create, fetch, and delete reviews
import express from "express";
import { PrismaClient } from "@prisma/client";
import { verifyToken } from "./auth.js";

const router = express.Router();
const prisma = new PrismaClient();

// POST /reviews - Create new review (requires authentication)
router.post("/", verifyToken, async (req, res) => {
  try {
    const { recipeId, rating, text } = req.body;
    
    // Validate rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Rating must be 1-5" });
    }
    
    // Check if recipe exists
    const recipe = await prisma.recipe.findUnique({
      where: { id: parseInt(recipeId) }
    });
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });
    
    // Create review
    const review = await prisma.review.create({
      data: {
        rating: parseInt(rating),
        text: text || null,
        userId: req.userId,
        recipeId: parseInt(recipeId)
      },
      include: { user: { select: { username: true } } }
    });
    
    res.json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /reviews/:recipeId - Get all reviews for a recipe
router.get("/:recipeId", async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { recipeId: parseInt(req.params.recipeId) },
      include: { user: { select: { username: true } } },
      orderBy: { createdAt: "desc" }
    });
    
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /reviews/:id - Delete own review
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const review = await prisma.review.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    
    if (!review) return res.status(404).json({ error: "Review not found" });
    if (review.userId !== req.userId) {
      return res.status(403).json({ error: "Cannot delete other user's review" });
    }
    
    await prisma.review.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
