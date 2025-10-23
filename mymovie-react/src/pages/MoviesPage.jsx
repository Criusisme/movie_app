import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";
import { Play, Plus, Star, Search } from "lucide-react";
import themask from '../assets/img/cover.jpg';
import dan from '../assets/img/dan.jpg';

// ✅ Sample movie data
const sampleMovies = [
  { id: 1, title: "The Dark Knight", genre: "Action, Crime, Drama", rating: 9.0, releaseYear: 2008, posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: 2, title: "Inception", genre: "Sci-Fi, Action, Adventure", rating: 8.8, releaseYear: 2010, posterUrl: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg" },
  { id: 3, title: "Interstellar", genre: "Sci-Fi, Drama, Adventure", rating: 8.6, releaseYear: 2014, posterUrl: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
  { id: 4, title: "The Godfather", genre: "Crime, Drama", rating: 9.2, releaseYear: 1972, posterUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg" },
  { id: 5, title: "The Shawshank Redemption", genre: "Drama, Crime", rating: 9.3, releaseYear: 1994, posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" },
  { id: 6, title: "Fight Club", genre: "Drama", rating: 8.8, releaseYear: 1999, posterUrl: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg" },
  { id: 7, title: "Pulp Fiction", genre: "Crime, Drama", rating: 8.9, releaseYear: 1994, posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" },
  { id: 8, title: "Gladiator", genre: "Action, Adventure, Drama", rating: 8.5, releaseYear: 2000, posterUrl: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" },
  { id: 9, title: "The Matrix", genre: "Sci-Fi, Action", rating: 8.7, releaseYear: 1999, posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { id: 10, title: "The Lord of the Rings: The Fellowship of the Ring", genre: "Adventure, Fantasy", rating: 8.8, releaseYear: 2001, posterUrl: "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg" },
  {id: 11, title: "The Lord of the Rings: The Two Towers", genre: "Adventure, Fantasy", rating: 8.7, releaseYear: 2002, posterUrl: "https://image.tmdb.org/t/p/w500/rrGlNlzFTrXFNGXsD7NNlxq4BPb.jpg" },
  { id: 12, title: "Forrest Gump", genre: "Drama, Romance", rating: 8.8, releaseYear: 1994, posterUrl: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg" },
  { id: 13, title: "The Lion King", genre: "Animation, Adventure, Drama", rating: 8.5, releaseYear: 1994, posterUrl: "https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg" },
  {id: 14, title: "The Green Mile", genre: "Crime, Drama, Fantasy", rating: 8.6, releaseYear: 1999, posterUrl: "https://image.tmdb.org/t/p/w500/velWPhVMQeQKcxggNEU8YmIo52R.jpg" },
  {id: 15, title: "Se7en", genre: "Crime, Drama, Mystery", rating: 8.6, releaseYear: 1995, posterUrl: "https://image.tmdb.org/t/p/w500/69Sns8WoET6CfaYlIkHbla4l7nC.jpg" },
  {id: 16, title: "The Silence of the Lambs", genre: "Crime, Drama, Thriller", rating: 8.6, releaseYear: 1991, posterUrl: "https://image.tmdb.org/t/p/w500/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg" },
  {id: 17, title: "Schindler's List", genre: "Drama, History, War", rating: 8.9, releaseYear: 1993, posterUrl: "https://image.tmdb.org/t/p/w500/c8Ass7acuOe4za6DhSattE359gr.jpg" },
  {id: 18, title: "No Way Home", genre: "Action, Adventure, Sci-Fi", rating: 8.3, releaseYear: 2021, posterUrl: "https://image.tmdb.org/t/p/w500/uJYYizSuA9Y3DCs0qS4qWvHfZg4.jpg" },
  {id: 19, title: "Avengers: Endgame", genre: "Action, Adventure, Drama", rating: 8.4, releaseYear: 2019, posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
  {id: 20, title: "Titanic", genre: "Drama, Romance", rating: 7.8, releaseYear: 1997, posterUrl: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg" }


];

export default function MoviesPage() {
  const [movies, setMovies] = useState(sampleMovies);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [profileImage, setProfileImage] = useState(dan); // Default image
  const navigate = useNavigate();

  const userRoles = JSON.parse(localStorage.getItem('roles') || '[]');
  const isAdmin = userRoles.includes('ROLE_ADMIN');
  const isLoggedIn = !!localStorage.getItem('token');

  // Get user data from localStorage and check for profile image
  const getUserData = () => {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        return user;
      }
      
      const token = localStorage.getItem('token');
      const username = localStorage.getItem('username');
      
      if (username) {
        return { name: username, username: username };
      }
      
      return { name: 'User', username: 'user' };
    } catch (error) {
      console.error('Error parsing user data:', error);
      return { name: 'User', username: 'user' };
    }
  };

  // Load profile image from localStorage when component mounts
  useEffect(() => {
    const loadProfileImage = () => {
      const savedProfileImage = localStorage.getItem('profileImage');
      if (savedProfileImage) {
        setProfileImage(savedProfileImage);
      } else {
        // Check if there's a profile image in user data
        const userData = getUserData();
        if (userData && userData.profileImage) {
          setProfileImage(userData.profileImage);
          localStorage.setItem('profileImage', userData.profileImage);
        }
      }
    };

    loadProfileImage();

    // Listen for storage changes (if profile image is updated in another tab)
    const handleStorageChange = (e) => {
      if (e.key === 'profileImage') {
        setProfileImage(e.newValue || dan);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const userData = getUserData();
  const userName = userData.name || userData.username || 'User';

  const genres = ["All", "Action", "Drama", "Sci-Fi", "Crime", "Adventure", "Fantasy"];
  const sortOptions = [
    { value: "rating", label: "Highest Rating" },
    { value: "title", label: "Title A-Z" },
    { value: "year", label: "Newest First" }
  ];

  // Get top 7 movies by rating
  const topMovies = [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 7);

  const filteredMovies = movies
    .filter(movie => {
      if (filter === "all") return true;
      return movie.genre?.toLowerCase().includes(filter.toLowerCase());
    })
    .filter(movie => {
      if (!searchQuery) return true;
      return movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
             movie.genre?.toLowerCase().includes(searchQuery.toLowerCase());
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "year" && a.releaseYear && b.releaseYear) return b.releaseYear - a.releaseYear;
      return 0;
    });

  const goToMovie = (id) => navigate(`/movies/${id}`);
  const goToProfile = () => navigate('/profile');

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* Header with Dynamic User Profile */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-6 cursor-pointer"
             onClick={goToProfile}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.img
              src={profileImage}
              alt="Profile"
              className="w-16 h-16 rounded-full border-2 border-blue-400 shadow-lg object-cover"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              onError={(e) => {
                // If profile image fails to load, fallback to default image
                e.target.src = dan;
              }}
            />
          </motion.div>
          <div>
            <motion.h1 
              className="text-2xl font-bold"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Welcome back, {userName}!
            </motion.h1>
            <motion.p 
              className="text-gray-300 mt-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              {isAdmin ? 'Admin dashboard ready!' : 'Ready to discover your next favorite movie?'}
            </motion.p>
          </div>
        </div>
      </div>

      {/* ✅ Fixed Netflix-Style Hero Section with Intelligent UI */}
      <div className="relative w-full h-[70vh] flex items-center justify-center">
        {/* Background Image */}
        <img
          src={themask}
          alt="Hero Background"
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        />

        {/* Dark Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-10"></div>

        {/* Content */}
        <div className="relative z-20 text-center text-white max-w-2xl px-4">
          {!isLoggedIn ? (
            <>
              <h1 className="text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                Unlimited Movies, TV Shows, and More
              </h1>
              <p className="text-lg text-gray-200 mb-6">
                Starts at <span className="font-bold text-white">$2.99</span>. Cancel anytime.
              </p>
              <button
                onClick={() => navigate('/signup')}
                className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold text-lg shadow-lg transition-transform transform hover:scale-105"
              >
                Finish Sign-Up →
              </button>
            </>
          ) : (
            <>
              <h1 className="text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                Welcome back, {userName}!
              </h1>
              <p className="text-lg text-gray-200 mb-6">
                Continue your movie journey with personalized recommendations
              </p>
              <button
                onClick={() => navigate('/movies')}
                className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold text-lg shadow-lg transition-transform transform hover:scale-105"
              >
                Start Watching →
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* ✅ Top 7 Movies Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span className="bg-gradient-to-r from-red-600 to-red-800 px-3 py-1 rounded-lg">Top 7</span>
            Trending Now on MovieFlix
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {topMovies.map((movie, index) => (
              <motion.div
                key={movie.id}
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group cursor-pointer relative"
                onClick={() => goToMovie(movie.id)}
              >
                {/* Number Badge */}
                <div className="absolute -top-2 -left-2 z-20 bg-gradient-to-br from-red-600 to-red-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg shadow-lg border-2 border-white">
                  {index + 1}
                </div>
                
                <div className="relative rounded-lg overflow-hidden bg-gray-800 shadow-xl">
                  <img 
                    src={movie.posterUrl} 
                    alt={movie.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                      <Play size={20} fill="currentColor" />
                    </button>
                  </div>
                  <div className="absolute top-2 right-2 bg-yellow-600 text-white px-2 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star size={12} className="fill-current" />
                    {movie.rating}
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <h3 className="font-bold text-white text-sm truncate">{movie.title}</h3>
                  <div className="flex justify-center items-center mt-1 text-xs text-gray-400">
                    <span className="text-red-400">#{index + 1} Top Rated</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-blue-500"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {genres.map(g => (
              <button
                key={g}
                onClick={() => setFilter(g.toLowerCase())}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  filter === g.toLowerCase()
                    ? "bg-blue-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="mb-6 text-gray-300">
          Showing {filteredMovies.length} movies
          {filter !== "all" && ` in ${filter}`}
          {searchQuery && ` for "${searchQuery}"`}
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredMovies.map(movie => (
            <motion.div
              key={movie.id}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group cursor-pointer"
              onClick={() => goToMovie(movie.id)}
            >
              <div className="relative rounded-lg overflow-hidden bg-gray-800 shadow-lg">
                <img 
                  src={movie.posterUrl} 
                  alt={movie.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                    <Play size={20} fill="currentColor" />
                  </button>
                </div>
                <div className="absolute top-2 right-2 bg-yellow-600 text-white px-2 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star size={12} className="fill-current" />
                  {movie.rating}
                </div>
              </div>
              <div className="mt-3">
                <h3 className="font-semibold text-white truncate">{movie.title}</h3>
                <div className="flex justify-between items-center mt-1 text-sm text-gray-400">
                  <span>{movie.releaseYear}</span>
                  <span className="text-blue-400">{movie.genre.split(',')[0]}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMovies.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg">No movies found</div>
            <p className="text-gray-500 mt-2">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Admin Add Movie Button */}
        {isAdmin && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/admin/add-movie')}
            className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 p-4 rounded-full shadow-lg z-50"
          >
            <Plus size={24} />
          </motion.button>
        )}

        {/* ✅ Fixed Signup CTA - Only show if not logged in */}
        {!isLoggedIn && (
          <div className="text-center mt-12 p-8 bg-gray-800 rounded-lg">
            <h3 className="text-xl font-bold mb-2">Join MovieFlix Today!</h3>
            <p className="text-gray-400 mb-4">
              Sign up to save your favorites and get personalized recommendations
            </p>
            <button
              onClick={() => navigate('/signup')}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold"
            >
              Create Account
            </button>
          </div>
        )}
      </div>
    </div>
  );
}