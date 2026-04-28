// Home page - Browse recipes with search and filters
import { useState, useEffect } from "react";
import { recipesAPI } from "../api";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    difficulty: "All",
    maxTime: "",
  });

  // Fetch recipes whenever filters change
  useEffect(() => {
    const loadRecipes = async () => {
      setLoading(true);
      try {
        const params = {};
        if (filters.search) params.search = filters.search;
        if (filters.category !== "All") params.category = filters.category;
        if (filters.difficulty !== "All") params.difficulty = filters.difficulty;
        if (filters.maxTime) params.maxTime = filters.maxTime;
        
        const { data } = await recipesAPI.getAll(params);
        setRecipes(data);
      } catch (error) {
        console.error("Error loading recipes:", error);
      }
      setLoading(false);
    };
    
    loadRecipes();
  }, [filters]);

  return (
    <div className="flex gap-8">
      {/* Sidebar with filters */}
      <aside className="w-64 flex-shrink-0">
        <FilterSidebar filters={filters} setFilters={setFilters} />
      </aside>

      {/* Main content */}
      <section className="flex-1">
        <SearchBar 
          value={filters.search}
          onChange={(search) => setFilters({ ...filters, search })}
        />
        
        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-500">Loading recipes...</p>
          </div>
        ) : recipes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-500">No recipes found. Try adjusting your filters!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
