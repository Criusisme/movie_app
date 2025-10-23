export default function FeaturedHero({ movie, onWatch }) {
  return (
    <div className="relative h-auto min-h-[500px] md:min-h-[600px] w-full bg-gray-800">
      {/* Simple background without causing scroll issues */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      
      <div className="relative z-10 container mx-auto px-6 py-16 md:py-24">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
            {movie.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-6 flex-wrap">
            <div className="flex items-center">
              <span className="text-yellow-400 mr-1">★</span>
              <span className="text-lg">{movie.rating}</span>
            </div>
            <span className="text-gray-300">•</span>
            <span className="text-gray-300">{movie.genre}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-300">
              {movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : 'N/A'}
            </span>
          </div>

          <p className="text-lg md:text-xl text-gray-300 mb-8 line-clamp-3 max-w-3xl">
            {movie.description}
          </p>

          <div className="flex gap-4 flex-wrap">
            <button
              onClick={onWatch}
              className="px-8 py-3 bg-white text-black rounded-lg font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-all duration-200"
            >
              <span>▶</span>
              Watch Now
            </button>
            <button className="px-8 py-3 bg-gray-600 bg-opacity-70 rounded-lg font-semibold flex items-center gap-2 hover:bg-opacity-80 transition-all duration-200">
              <span>ⓘ</span>
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}