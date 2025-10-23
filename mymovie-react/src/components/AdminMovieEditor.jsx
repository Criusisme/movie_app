import { useState, useEffect } from "react";
import API from "../api/axios";

export default function AdminMovieEditor() {
  const [movies, setMovies] = useState([]);
  const [editingMovie, setEditingMovie] = useState(null);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await API.get("/movies");
      setMovies(response.data);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  const handleEditClick = (movie) => {
    setEditingMovie(movie);
    setTrailerUrl(movie.trailerUrl || "");
  };

  const handleSaveClick = async () => {
    try {
      await API.put(`/movies/${editingMovie.id}/trailer`, trailerUrl);
      alert("Trailer URL updated successfully!");
      setEditingMovie(null);
      fetchMovies(); // Refresh the list
    } catch (error) {
      console.error("Error updating trailer:", error);
      alert("Error updating trailer URL");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Movie Trailer Management</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">Title</th>
              <th className="py-2 px-4 border-b">Current Trailer</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id}>
                <td className="py-2 px-4 border-b">{movie.id}</td>
                <td className="py-2 px-4 border-b">{movie.title}</td>
                <td className="py-2 px-4 border-b">
                  {movie.trailerUrl ? (
                    <a href={movie.trailerUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                      View Trailer
                    </a>
                  ) : (
                    "No trailer"
                  )}
                </td>
                <td className="py-2 px-4 border-b">
                  <button
                    onClick={() => handleEditClick(movie)}
                    className="bg-blue-500 hover:bg-blue-700 text-white py-1 px-3 rounded"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingMovie && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit Trailer for: {editingMovie.title}</h2>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Trailer URL (YouTube Embed)</label>
              <input
                type="text"
                value={trailerUrl}
                onChange={(e) => setTrailerUrl(e.target.value)}
                placeholder="https://www.youtube.com/embed/..."
                className="w-full p-2 border border-gray-300 rounded"
              />
              <p className="text-sm text-gray-500 mt-1">
                Get this from YouTube: Share → Embed → Copy src URL
              </p>
            </div>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setEditingMovie(null)}
                className="bg-gray-500 hover:bg-gray-700 text-white py-2 px-4 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveClick}
                className="bg-green-500 hover:bg-green-700 text-white py-2 px-4 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}