// Recipes routes - fetch all recipes, get by ID, filter and search
import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// GET /recipes - Fetch all recipes with optional filters
router.get("/", async (req, res) => {
  try {
    const { category, difficulty, maxTime, search } = req.query;
    
    // Build filter object dynamically
    const where = {};
    if (category && category !== "All") where.category = category;
    if (difficulty && difficulty !== "All") where.difficulty = difficulty;
    if (maxTime) where.cookTime = { lte: parseInt(maxTime) };
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { category: { contains: search, mode: "insensitive" } }
      ];
    }
    
    // Fetch recipes with average rating
    const recipes = await prisma.recipe.findMany({
      where,
      include: {
        reviews: {
          select: { rating: true }
        }
      }
    });
    
    // Calculate average rating for each recipe
    const recipesWithRatings = recipes.map((recipe) => {
      const avgRating = recipe.reviews.length
        ? (recipe.reviews.reduce((sum, r) => sum + r.rating, 0) / recipe.reviews.length).toFixed(1)
        : 0;
      
      return {
        ...recipe,
        avgRating: parseFloat(avgRating),
        reviewCount: recipe.reviews.length,
        reviews: undefined
      };
    });
    
    res.json(recipesWithRatings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /recipes/:id - Get single recipe with all reviews
router.get("/:id", async (req, res) => {
  try {
    const recipe = await prisma.recipe.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        reviews: {
          include: { user: { select: { username: true } } }
        }
      }
    });
    
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });
    
    // Calculate average rating
    const avgRating = recipe.reviews.length
      ? (recipe.reviews.reduce((sum, r) => sum + r.rating, 0) / recipe.reviews.length).toFixed(1)
      : 0;
    
    res.json({
      ...recipe,
      avgRating: parseFloat(avgRating),
      ingredients: JSON.parse(recipe.ingredients),
      steps: JSON.parse(recipe.steps)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
