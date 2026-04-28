// Filter sidebar component - Filter by category, difficulty, cook time
export default function FilterSidebar({ filters, setFilters }) {
  const categories = ["All", "Italian", "BBQ", "Vegan", "Thai"];
  const difficulties = ["All", "Easy", "Medium", "Hard"];
  const times = ["", 15, 30, 60, 120];

  return (
    <div className="space-y-6">
      {/* Category filter */}
      <div className="card p-4">
        <h3 className="font-syne font-bold text-lg mb-3 text-accent">Category</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center cursor-pointer gap-2">
              <input
                type="radio"
                name="category"
                value={cat}
                checked={filters.category === cat}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-4 h-4 accent-accent"
              />
              <span className="text-sm">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Difficulty filter */}
      <div className="card p-4">
        <h3 className="font-syne font-bold text-lg mb-3 text-accent">Difficulty</h3>
        <div className="space-y-2">
          {difficulties.map((diff) => (
            <label key={diff} className="flex items-center cursor-pointer gap-2">
              <input
                type="radio"
                name="difficulty"
                value={diff}
                checked={filters.difficulty === diff}
                onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
                className="w-4 h-4 accent-accent"
              />
              <span className="text-sm">{diff}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Cook time filter */}
      <div className="card p-4">
        <h3 className="font-syne font-bold text-lg mb-3 text-accent">Max Cook Time</h3>
        <div className="space-y-2">
          {times.map((time) => (
            <label key={time} className="flex items-center cursor-pointer gap-2">
              <input
                type="radio"
                name="maxTime"
                value={time}
                checked={filters.maxTime === String(time)}
                onChange={(e) => setFilters({ ...filters, maxTime: e.target.value })}
                className="w-4 h-4 accent-accent"
              />
              <span className="text-sm">{time ? `${time} min` : "Any"}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset button */}
      <button
        onClick={() => setFilters({
          search: "",
          category: "All",
          difficulty: "All",
          maxTime: "",
        })}
        className="btn-secondary w-full text-sm"
      >
        Reset Filters
      </button>
    </div>
  );
}
