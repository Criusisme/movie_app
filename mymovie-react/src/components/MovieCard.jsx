// src/components/MovieCard.jsx
import React, { useState } from "react";
import { getImageUrl } from "../utils/urlUtils";
import { Play, Star } from "lucide-react";

const MovieCard = ({ movie, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const imageUrl = getImageUrl(movie.posterUrl);

  return (
    <div
      className="group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:z-10"
      onClick={onClick}
    >
      <div className="relative rounded-xl overflow-hidden shadow-2xl bg-gradient-to-b from-gray-900 to-black">
        {/* Poster Container */}
        <div className="aspect-[2/3] relative bg-gray-900">
          {/* Loading Spinner */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-red-600"></div>
            </div>
          )}

          {/* Error Placeholder */}
          {imageError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-700">
              <span className="text-white text-sm">No Image</span>
            </div>
          )}

          {/* Poster Image */}
          <img
            src={imageUrl}
            alt={movie.title}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            loading="lazy"
            onLoad={() => {
              setImageLoaded(true);
              setImageError(false);
            }}
            onError={(e) => {
              setImageError(true);
              setImageLoaded(true);
              e.target.src =
                "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=No+Image";
            }}
          />

          {/* Gradient Fade Bottom */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

          {/* Rating Badge */}
          <div className="absolute top-3 right-3 bg-black/80 px-2 py-1 rounded-full shadow-md flex items-center gap-1">
            <Star className="text-yellow-400 w-4 h-4" />
            <span className="text-white text-sm font-bold">
              {movie.rating || "N/A"}
            </span>
          </div>

          {/* Trailer Badge */}
          {movie.trailerUrl && (
            <div className="absolute top-3 left-3 bg-red-600 px-2 py-1 rounded-full shadow-md flex items-center gap-1">
              <Play className="w-3 h-3 text-white" />
              <span className="text-white text-xs">Trailer</span>
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex items-center justify-center">
            <button className="opacity-0 group-hover:opacity-100 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold transform translate-y-6 group-hover:translate-y-0 transition-all duration-500 shadow-lg">
              View Details
            </button>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-3">
          <h3 className="font-semibold text-white text-base mb-1 line-clamp-1 group-hover:text-red-500 transition">
            {movie.title}
          </h3>
          <p className="text-gray-400 text-xs mb-1">{movie.genre}</p>
          <p className="text-gray-500 text-xs">
            {movie.releaseDate
              ? new Date(movie.releaseDate).getFullYear()
              : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
