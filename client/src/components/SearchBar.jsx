// Search bar component - Theme or recipe name search
export default function SearchBar({ value, onChange }) {
  return (
    <div className="mb-8">
      <input
        type="text"
        placeholder="Search by theme (Italian, BBQ, Vegan) or recipe name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-4 border-2 border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-white"
      />
    </div>
  );
}
