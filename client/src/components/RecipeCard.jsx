// Recipe card component - Display recipe preview
import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipe/${recipe.id}`}>
      <div className="card hover:shadow-lg hover:border-accent transition-all h-full cursor-pointer overflow-hidden group">
        {/* Image */}
        <div className="relative overflow-hidden h-48 bg-gray-200">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover group-hover:scale-105 transition"
          />
          <div className="absolute top-3 right-3 bg-accent text-white px-3 py-1 rounded-full text-sm font-bold">
            ⏱️ {recipe.cookTime} min
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-syne font-bold text-text mb-2 line-clamp-2">
            {recipe.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {recipe.description}
          </p>

          {/* Meta */}
          <div className="flex gap-2 mb-3 text-xs font-semibold">
            <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">
              {recipe.category}
            </span>
            <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">
              {recipe.difficulty}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center justify-between pt-3 border-t border-amber-100">
            <div className="flex items-center gap-1">
              <span className="text-lg">⭐</span>
              <span className="font-bold text-accent">{recipe.avgRating}</span>
              <span className="text-xs text-gray-500">({recipe.reviewCount})</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
