// Recipe detail page - Full recipe with ingredients, steps, and reviews
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { recipesAPI, storage } from "../api";
import ReviewForm from "../components/ReviewForm";
import ReviewList from "../components/ReviewList";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = storage.getUser();

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const { data } = await recipesAPI.getById(id);
        setRecipe(data);
      } catch (error) {
        console.error("Error loading recipe:", error);
        navigate("/");
      }
      setLoading(false);
    };
    loadRecipe();
  }, [id, navigate]);

  if (loading) {
    return <div className="text-center py-12 text-lg text-gray-500">Loading...</div>;
  }

  if (!recipe) {
    return <div className="text-center py-12 text-lg text-red-500">Recipe not found</div>;
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {/* Main content */}
      <div className="md:col-span-2">
        {/* Recipe header */}
        <div className="card overflow-hidden mb-8">
          <img src={recipe.image} alt={recipe.name} className="w-full h-64 object-cover" />
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-4xl font-syne font-bold text-text mb-2">
                  {recipe.name}
                </h1>
                <p className="text-gray-600 text-lg">{recipe.description}</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">{recipe.avgRating}</div>
                <div className="text-sm text-gray-600">{recipe.reviews.length} reviews</div>
              </div>
            </div>

            {/* Meta info */}
            <div className="grid grid-cols-4 gap-4 py-4 border-t border-b border-amber-200">
              <div className="text-center">
                <div className="font-bold text-accent">{recipe.difficulty}</div>
                <div className="text-xs text-gray-600">Difficulty</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-accent">{recipe.cookTime} min</div>
                <div className="text-xs text-gray-600">Cook Time</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-accent">{recipe.servings}</div>
                <div className="text-xs text-gray-600">Servings</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-accent">{recipe.category}</div>
                <div className="text-xs text-gray-600">Category</div>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="card p-6 mb-8">
          <h2 className="text-2xl font-syne font-bold mb-4 text-accent">Ingredients</h2>
          <ul className="space-y-2">
            {recipe.ingredients.map((ingredient, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="text-amber-400 text-lg">★</span>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div className="card p-6 mb-8">
          <h2 className="text-2xl font-syne font-bold mb-4 text-accent">Steps</h2>
          <ol className="space-y-3">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Sidebar - Reviews */}
      <aside className="md:col-span-1">
        {/* Review form */}
        {user ? (
          <ReviewForm recipeId={id} onReviewAdded={() => window.location.reload()} />
        ) : (
          <div className="card p-6 bg-amber-50 border-amber-300">
            <p className="text-sm text-center">
              👤 <a href="/login" className="text-accent font-bold hover:underline">Login</a> to leave a review
            </p>
          </div>
        )}

        {/* Reviews list */}
        <ReviewList reviews={recipe.reviews} />
      </aside>
    </div>
  );
}
