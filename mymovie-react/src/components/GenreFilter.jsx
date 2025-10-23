export default function GenreFilter({ genres, currentFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {genres.map(genre => (
        <button
          key={genre}
          onClick={() => onFilterChange(genre)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            currentFilter === genre
              ? 'bg-red-600 text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          {genre.charAt(0).toUpperCase() + genre.slice(1)}
        </button>
      ))}
    </div>
  );
}