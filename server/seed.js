// Seed script - populate database with 10 mock recipes
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const mockRecipes = [
  {
    name: "Classic Margherita Pizza",
    category: "Italian",
    description: "Traditional Italian pizza with fresh mozzarella and basil",
    image: "https://images.unsplash.com/photo-1571407477b74f6c01c0421cf60d95e1f0ddeb5fe?w=400",
    difficulty: "Medium",
    cookTime: 30,
    servings: 4,
    ingredients: JSON.stringify(["2 cups flour", "1 tbsp salt", "1 tbsp olive oil", "200g mozzarella", "200g tomato sauce", "Fresh basil"]),
    steps: JSON.stringify(["Mix dough", "Let rise 1 hour", "Spread sauce", "Add cheese", "Bake at 475°F for 15 min"])
  },
  {
    name: "Vegan Buddha Bowl",
    category: "Vegan",
    description: "Colorful bowl with quinoa, roasted veggies, and tahini dressing",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    difficulty: "Easy",
    cookTime: 20,
    servings: 2,
    ingredients: JSON.stringify(["1 cup quinoa", "Chickpeas", "Broccoli", "Sweet potato", "Tahini", "Lemon"]),
    steps: JSON.stringify(["Cook quinoa", "Roast vegetables", "Assemble bowl", "Drizzle tahini dressing"])
  },
  {
    name: "Smoky BBQ Brisket",
    category: "BBQ",
    description: "Slow-smoked brisket with smoky bark and tender meat",
    image: "https://images.unsplash.com/photo-1633103365302-118ee2773b86?w=400",
    difficulty: "Hard",
    cookTime: 480,
    servings: 8,
    ingredients: JSON.stringify(["5 lb brisket", "BBQ rub", "Wood chips", "BBQ sauce"]),
    steps: JSON.stringify(["Apply rub", "Smoke at 225°F for 8 hours", "Wrap in foil", "Rest 30 min", "Slice and serve"])
  },
  {
    name: "Thai Green Curry",
    category: "Thai",
    description: "Creamy coconut curry with green paste and fresh vegetables",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e4e31?w=400",
    difficulty: "Medium",
    cookTime: 25,
    servings: 3,
    ingredients: JSON.stringify(["1 can coconut milk", "2 tbsp green curry paste", "Chicken", "Bell peppers", "Basil"]),
    steps: JSON.stringify(["Fry curry paste", "Add coconut milk", "Add chicken", "Simmer 15 min", "Add veggies", "Garnish with basil"])
  },
  {
    name: "Classic Cheeseburger",
    category: "BBQ",
    description: "Juicy beef patty topped with cheddar and fresh toppings",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    difficulty: "Easy",
    cookTime: 10,
    servings: 1,
    ingredients: JSON.stringify(["1/4 lb ground beef", "Cheddar slice", "Bun", "Lettuce", "Tomato", "Onion"]),
    steps: JSON.stringify(["Form patty", "Grill 3-4 min per side", "Add cheese", "Toast bun", "Assemble burger"])
  },
  {
    name: "Spaghetti Carbonara",
    category: "Italian",
    description: "Creamy pasta with bacon, eggs, and Pecorino Romano",
    image: "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400",
    difficulty: "Medium",
    cookTime: 20,
    servings: 2,
    ingredients: JSON.stringify(["300g spaghetti", "200g guanciale", "4 eggs", "100g Pecorino", "Black pepper"]),
    steps: JSON.stringify(["Cook pasta", "Fry guanciale", "Mix eggs and cheese", "Toss pasta with bacon fat", "Add egg mixture", "Serve immediately"])
  },
  {
    name: "Acai Bowl",
    category: "Vegan",
    description: "Frozen acai topped with granola, berries, and coconut",
    image: "https://images.unsplash.com/photo-1537047902294-2a30a00ab4d3?w=400",
    difficulty: "Easy",
    cookTime: 5,
    servings: 1,
    ingredients: JSON.stringify(["1 acai packet", "Granola", "Mixed berries", "Coconut flakes", "Almond butter"]),
    steps: JSON.stringify(["Blend acai with milk", "Pour into bowl", "Top with granola and berries", "Drizzle almond butter", "Serve cold"])
  },
  {
    name: "Texas Pulled Pork",
    category: "BBQ",
    description: "Tender slow-cooked pork with tangy BBQ sauce",
    image: "https://images.unsplash.com/photo-1627482487260-ac1bedc10cfb?w=400",
    difficulty: "Hard",
    cookTime: 360,
    servings: 10,
    ingredients: JSON.stringify(["8 lb pork shoulder", "BBQ rub", "BBQ sauce", "Buns"]),
    steps: JSON.stringify(["Rub and smoke 6 hours", "Wrap and continue 2 hours", "Rest 30 min", "Shred", "Mix with sauce"])
  },
  {
    name: "Veggie Stir Fry",
    category: "Vegan",
    description: "Quick and colorful vegetable stir fry with soy ginger sauce",
    image: "https://images.unsplash.com/photo-1609501676725-7186f017a4b5?w=400",
    difficulty: "Easy",
    cookTime: 15,
    servings: 3,
    ingredients: JSON.stringify(["Broccoli", "Carrots", "Snap peas", "Garlic", "Soy sauce", "Ginger", "Sesame oil"]),
    steps: JSON.stringify(["Chop vegetables", "Heat wok", "Stir fry veggies", "Add sauce", "Serve over rice"])
  },
  {
    name: "Tiramisu",
    category: "Italian",
    description: "Classic Italian dessert with mascarpone and espresso",
    image: "https://images.unsplash.com/photo-1571115764595-644a12c7d435?w=400",
    difficulty: "Medium",
    cookTime: 480,
    servings: 6,
    ingredients: JSON.stringify(["6 egg yolks", "500g mascarpone", "Ladyfingers", "Strong espresso", "Cocoa powder", "Marsala wine"]),
    steps: JSON.stringify(["Whip eggs with sugar", "Fold in mascarpone", "Dip ladyfingers in espresso", "Layer in dish", "Dust cocoa", "Chill 8 hours"])
  }
];

async function main() {
  console.log("🌱 Seeding database with 10 mock recipes...");
  
  // Clear existing data
  await prisma.review.deleteMany({});
  await prisma.recipe.deleteMany({});
  await prisma.user.deleteMany({});
  
  // Create demo user
  await prisma.user.create({
    data: {
      email: "demo@flavortown.com",
      password: "hashedpassword123", // In real app, hash this!
      username: "demo_chef"
    }
  });
  
  // Create recipes
  for (const recipe of mockRecipes) {
    await prisma.recipe.create({ data: recipe });
  }
  
  console.log("✅ Database seeded! 10 recipes added.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
