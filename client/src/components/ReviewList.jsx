// Review list component - Display all reviews for a recipe
export default function ReviewList({ reviews }) {
  if (reviews.length === 0) {
    return (
      <div className="card p-6 text-center">
        <p className="text-gray-500 text-sm">No reviews yet. Be the first to review!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="font-syne font-bold text-lg text-accent">
        Chef Reviews ({reviews.length})
      </h3>
      {reviews.map((review) => (
        <div key={review.id} className="card p-4">
          <div className="flex justify-between items-start mb-2">
            <div className="font-bold text-sm">{review.user.username}</div>
            <div className="flex gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < review.rating ? "text-amber-400" : "text-gray-300"}>
                  ★
                </span>
              ))}
            </div>
          </div>
          {review.text && (
            <p className="text-sm text-gray-700">{review.text}</p>
          )}
        </div>
      ))}
    </div>
  );
}
