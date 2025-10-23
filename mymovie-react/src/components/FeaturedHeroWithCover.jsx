// src/components/FeaturedHeroWithCover.jsx
import React from 'react';
import { getImageUrl, getTrailerUrl } from '../utils/urlUtils';

const FeaturedHeroWithCover = ({ movie, onWatch }) => {
  // Use utility functions
  const imageUrl = getImageUrl(movie.posterUrl);
  const trailerUrl = getTrailerUrl(movie.trailerUrl);

  return (
    <div className="relative h-96 md:h-[500px] lg:h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <img
        src={imageUrl}
        alt={movie.title}
        className="w-full h-full object-cover absolute inset-0"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/1200x600/1a1a1a/ffffff?text=Featured+Movie";
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {movie.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">
              ★ {movie.rating}
            </span>
            <span className="text-gray-300">{movie.genre}</span>
            <span className="text-gray-300">{movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : 'N/A'}</span>
          </div>

          <p className="text-gray-200 mb-6 line-clamp-3 max-w-2xl">
            {movie.description}
          </p>

          <div className="flex gap-4">
            <button
              onClick={onWatch}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Watch Now
            </button>
            
            {trailerUrl && (
              <button
                onClick={() => window.open(trailerUrl, '_blank')}
                className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-semibold backdrop-blur-sm transition-all duration-200"
              >
                ▶ Watch Trailer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedHeroWithCover; 