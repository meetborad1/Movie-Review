import { useState } from "react";
import '../output.css';

function Form() {
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState("");
  const [recommend, setRecommend] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const validate = () => {
    let err = {};

    if (!title.trim()) err.title = "Movie title is required";
    if (!review.trim()) err.review = "Review is required";
    else if (review.length < 10)
      err.review = "Review must be at least 10 characters";
    if (!rating) err.rating = "Rating is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted({ title, review, rating, recommend });
      setTitle("");
      setReview("");
      setRating("");
      setRecommend(false);
      setErrors({});
    }
  };
  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-[#1a1a1a] rounded-xl shadow-lg p-6 text-white">
        <h1 className="text-2xl font-bold text-yellow-400 mb-4 text-center">
          IMDb Movie Review
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Movie Title */}
          <div>
            <label className="block text-sm mb-1">Movie Title</label>
            <input
              type="text"
              className="w-full bg-[#262626] border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-yellow-400"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            {errors.title && (
              <p className="text-red-500 text-sm">{errors.title}</p>
            )}
          </div>

          {/* Review */}
          <div>
            <label className="block text-sm mb-1">Your Review</label>
            <textarea
              rows="4"
              className="w-full bg-[#262626] border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-yellow-400"
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />
            {errors.review && (
              <p className="text-red-500 text-sm">{errors.review}</p>
            )}
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm mb-1">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setRating(num)}
                  className={`px-4 py-2 rounded text-lg ${
                    rating === num
                      ? "bg-yellow-400 text-black"
                      : "bg-[#262626] text-gray-400"
                  }`}
                >
                  ⭐ {num}
                </button>
              ))}
            </div>
            {errors.rating && (
              <p className="text-red-500 text-sm">{errors.rating}</p>
            )}
          </div>

          {/* Recommend */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={recommend}
              onChange={(e) => setRecommend(e.target.checked)}
            />
            <span className="text-sm">I recommend this movie</span>
          </div>

          <button className="w-full bg-yellow-400 text-black font-semibold py-2 rounded hover:bg-yellow-300 transition">
            Submit Review
          </button>
        </form>

        {/* Submitted Review */}
        {submitted && (
          <div className="mt-6 border-t border-gray-700 pt-4">
            <h2 className="text-xl text-yellow-400 mb-2">
              User Review
            </h2>
            <p><span className="font-semibold">🎥 Title:</span> {submitted.title}</p>
            <p className="mt-1">
              <span className="font-semibold">📝 Review:</span> {submitted.review}
            </p>
            <p className="mt-1">
              <span className="font-semibold">⭐ Rating:</span>{" "}
              {submitted.rating}/5
            </p>
            <p className="mt-1">
              <span className="font-semibold">👍 Recommended:</span>{" "}
              {submitted.recommend ? "Yes" : "No"}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Form