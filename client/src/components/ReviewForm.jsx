// Review form component - Submit star rating and text review
import { useState } from "react";
import { reviewsAPI } from "../api";

export default function ReviewForm({ recipeId, onReviewAdded }) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return;

    setLoading(true);
    try {
      await reviewsAPI.create(recipeId, rating, text);
      setRating(0);
      setText("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
      onReviewAdded();
    } catch (error) {
      console.error("Error posting review:", error);
    }
    setLoading(false);
  };

  return (
    <div className="card p-6 mb-6">
      <h3 className="font-syne font-bold text-lg mb-4 text-accent">Leave a Review</h3>
      
      {success && (
        <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-sm">
          ✅ Review posted! Thanks for sharing.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Star rating */}
        <div>
          <p className="text-sm font-bold mb-2">Your Rating</p>
          <div className="stars flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-4xl transition ${
                  star <= rating ? "text-amber-400" : "text-gray-300"
                } hover:text-amber-400`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        {/* Text review */}
        <textarea
          placeholder="Share your thoughts about this recipe..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
          className="w-full p-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          rows="3"
        />

        {/* Submit button */}
        <button
          type="submit"
          disabled={rating === 0 || loading}
          className="btn-primary w-full text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Posting..." : "Post Review"}
        </button>
      </form>
    </div>
  );
}
