import { useState, useEffect } from 'react';
import API from '../api/axios';
import { BarChart3, Users, Film, Star, TrendingUp, Edit3, Trash2, 
         Eye, X, Search, Plus, UserPlus, UserMinus, RefreshCw, Video, 
         Upload, Download, Image } from 'lucide-react';


import AddMovieModal from '../components/AddMovieModal';

// StatCard Component
const StatCard = ({ icon, title, value, color }) => (
  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <div className="flex items-center justify-between">
      <div className={`p-3 rounded-xl ${color} bg-opacity-20`}>
        {icon}
      </div>
      <div className="text-right">
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-gray-400 text-sm mt-1">{title}</p>
      </div>
    </div>
  </div>
);

// Helper functions
const formatStatus = (status) => status || 'active';
const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString() : 'N/A';
const isAdminUser = (user) => {
  if (!user.roles) return false;
  return user.roles.some(role => 
    typeof role === 'string' ? role === 'ROLE_ADMIN' : role.name === 'ROLE_ADMIN'
  );
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalUsers: 0,
    activeUsers: 0,
    averageRating: 0,
  });
  const [movies, setMovies] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [editingMovie, setEditingMovie] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [editingTrailer, setEditingTrailer] = useState(null);
  const [trailerUrl, setTrailerUrl] = useState('');
  const [uploadingTrailer, setUploadingTrailer] = useState(false);
  const [videoFile, setVideoFile] = useState(null);
  const [editingPoster, setEditingPoster] = useState(null);
  const [uploadingPoster, setUploadingPoster] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [showAddMovieModal, setShowAddMovieModal] = useState(false);

  useEffect(() => {
    const userRoles = JSON.parse(localStorage.getItem('roles') || '[]');
    const isAdmin = userRoles.includes('ROLE_ADMIN');
    
    if (isAdmin) {
      fetchDashboardData();
    } else {
      console.error('User does not have admin role!');
      alert('Access denied. Admin role required.');
    }
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const moviesRes = await API.get('/movies');
      const moviesData = moviesRes.data;
      
      let usersData = [];
      try {
        const usersRes = await API.get('/admin/users');
        usersData = usersRes.data;
      } catch (userError) {
        console.error('Failed to fetch users:', userError);
        usersData = [];
      }

      setMovies(moviesData);
      setAllUsers(usersData);

      const totalMovies = moviesData.length;
      const totalUsers = usersData.length;
      const activeUsers = usersData.filter(user => formatStatus(user.status) === 'active').length;
      const averageRating = moviesData.reduce((sum, movie) => sum + (movie.rating || 0), 0) / totalMovies || 0;

      setStats({
        totalMovies,
        totalUsers,
        activeUsers,
        averageRating: averageRating.toFixed(1),
      });

    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  // User management functions
  const handleDeleteUser = async (userId, username) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"?`)) return;
    
    try {
      await API.delete(`/admin/users/${userId}`);
      setAllUsers(allUsers.filter(user => user.id !== userId));
      alert('User deleted successfully!');
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to delete user:', err);
      alert('Failed to delete user. Please try again.');
    }
  };

  const handleToggleUserStatus = async (userId, currentStatus) => {
    const newStatus = formatStatus(currentStatus) === 'active' ? 'inactive' : 'active';
    
    try {
      await API.put(`/admin/users/${userId}/status`, `"${newStatus}"`, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      setAllUsers(allUsers.map(user => 
        user.id === userId ? { ...user, status: newStatus } : user
      ));
      alert(`User status updated to ${newStatus}`);
    } catch (err) {
      console.error('Failed to update user status:', err);
      alert('Failed to update user status. Please try again.');
    }
  };

  // Movie management functions
  const handleDeleteMovie = async (movieId) => {
    if (!window.confirm('Are you sure you want to delete this movie?')) return;
    
    try {
      await API.delete(`/movies/${movieId}`);
      setMovies(movies.filter(movie => movie.id !== movieId));
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to delete movie:', err);
      alert('Failed to delete movie');
    }
  };

  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setEditForm({
      title: movie.title || '',
      description: movie.description || '',
      genre: movie.genre || '',
      releaseDate: movie.releaseDate || '',
      rating: movie.rating || '',
      posterUrl: movie.posterUrl || '',
      trailerUrl: movie.trailerUrl || ''
    });
  };

  const handleUpdateMovie = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put(`/movies/${editingMovie.id}`, {
        ...editForm,
        rating: parseFloat(editForm.rating)
      });
      setMovies(movies.map(movie => movie.id === editingMovie.id ? res.data : movie));
      setEditingMovie(null);
      setEditForm({});
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to update movie:', err);
      alert('Failed to update movie');
    }
  };

  // Trailer management functions
  const handleEditTrailer = (movie) => {
    setEditingTrailer(movie);
    setTrailerUrl(movie.trailerUrl || '');
  };

  const handleSaveTrailer = async () => {
    try {
      await API.put(`/movies/${editingTrailer.id}/trailer`, trailerUrl, {
        headers: {
          'Content-Type': 'text/plain'
        }
      });
      alert("Trailer URL updated successfully!");
      setEditingTrailer(null);
      setTrailerUrl('');
      fetchDashboardData();
    } catch (error) {
      console.error("Error updating trailer:", error);
      alert("Error updating trailer URL");
    }
  };

  const handleVideoUpload = async (movieId) => {
    if (!videoFile) {
      alert('Please select a video file first');
      return;
    }

    setUploadingTrailer(true);
    
    try {
      const formData = new FormData();
      formData.append('video', videoFile);
      formData.append('movieId', movieId);

      const response = await API.post('/movies/upload-trailer', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Trailer uploaded successfully!');
      setVideoFile(null);
      setEditingTrailer(null);
      fetchDashboardData();
    } catch (error) {
      console.error('Error uploading trailer:', error);
      alert('Failed to upload trailer');
    } finally {
      setUploadingTrailer(false);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('video/')) {
        alert('Please select a video file (MP4, WebM, etc.)');
        return;
      }
      
      if (file.size > 100 * 1024 * 1024) {
        alert('File size must be less than 100MB');
        return;
      }
      
      setVideoFile(file);
    }
  };

  // Poster management functions
  const handleEditPoster = (movie) => {
    setEditingPoster(movie);
    setImageFile(null);
  };

  const handleImageUpload = async (movieId) => {
    if (!imageFile) {
      alert('Please select an image file first');
      return;
    }

    setUploadingPoster(true);
    
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('movieId', movieId.toString());

      const response = await API.post('/movies/upload-poster', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Poster uploaded successfully!');
      setImageFile(null);
      setEditingPoster(null);
      fetchDashboardData();
    } catch (error) {
      console.error('Error uploading poster:', error);
      alert('Failed to upload poster');
    } finally {
      setUploadingPoster(false);
    }
  };

  const handleImageFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (JPG, PNG, etc.)');
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB');
        return;
      }
      
      setImageFile(file);
    }
  };

  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-red-600 mb-4"></div>
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Admin Dashboard</h1>
          <p className="text-gray-400">Manage your MovieFlix platform</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search movies..."
            className="bg-gray-900 border border-gray-700 rounded-full pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-red-600"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-1 mb-8 bg-gray-900 p-1 rounded-xl w-max border border-gray-800">
        {['overview', 'movies', 'users', 'trailers', 'analytics'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-semibold transition-all duration-200 rounded-xl ${
              activeTab === tab
                ? 'bg-red-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              icon={<Film className="w-6 h-6 text-blue-400" />}
              title="Total Movies"
              value={stats.totalMovies}
              color="text-blue-400"
            />
            <StatCard
              icon={<Users className="w-6 h-6 text-green-400" />}
              title="Total Users"
              value={stats.totalUsers}
              color="text-green-400"
            />
            <StatCard
              icon={<Star className="w-6 h-6 text-yellow-400" />}
              title="Avg Rating"
              value={stats.averageRating}
              color="text-yellow-400"
            />
            <StatCard
              icon={<TrendingUp className="w-6 h-6 text-purple-400" />}
              title="Active Users"
              value={stats.activeUsers}
              color="text-purple-400"
            />
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-800">
              <h2 className="text-xl font-bold mb-6">Recent Movies</h2>
              <div className="space-y-4">
                {movies.slice(-5).reverse().map(movie => (
                  <div key={movie.id} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg border border-gray-700">
                    <div className="flex items-center gap-4">
                      <img
                        src={movie.posterUrl?.startsWith('/') ? `http://localhost:8080${movie.posterUrl}` : movie.posterUrl}
                        alt={movie.title}
                        className="w-12 h-16 object-cover rounded"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/48x64/1a1a1a/ffffff?text=🎬';
                        }}
                      />
                      <div>
                        <h3 className="font-semibold">{movie.title}</h3>
                        <p className="text-sm text-gray-400">{movie.genre}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-yellow-400 font-semibold">{movie.rating}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-800">
              <h2 className="text-xl font-bold mb-6">Recent Users</h2>
              <div className="space-y-4">
                {allUsers.slice(-5).reverse().map(user => (
                  <div key={user.id} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg border border-gray-700">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        {user.username?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <div>
                        <h3 className="font-semibold">{user.username}</h3>
                        <p className="text-sm text-gray-400">{user.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded text-xs ${
                        formatStatus(user.status) === 'active' ? 'bg-green-600' : 'bg-red-600'
                      }`}>
                        {formatStatus(user.status)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Movies Management Tab */}
      {activeTab === 'movies' && (
        <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-800">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Movies Management</h2>
            <div className="flex items-center gap-4">
              <span className="text-gray-400">{movies.length} movies total</span>
             <button 
  onClick={() => setShowAddMovieModal(true)}
  className="flex items-center bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
>
  <Plus className="w-5 h-5 mr-1" /> Add Movie
</button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-700">
            <table className="w-full">
              <thead className="bg-gray-850">
                <tr>
                  <th className="text-left p-4">Movie</th>
                  <th className="text-left p-4">Genre</th>
                  <th className="text-left p-4">Rating</th>
                  <th className="text-left p-4">Release Date</th>
                  <th className="text-left p-4">Poster</th>
                  <th className="text-left p-4">Trailer</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMovies.map(movie => (
                  <tr key={movie.id} className="border-t border-gray-700 hover:bg-gray-800 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={movie.posterUrl?.startsWith('/') ? `http://localhost:8080${movie.posterUrl}` : movie.posterUrl}
                          alt={movie.title}
                          className="w-12 h-16 object-cover rounded"
                          onError={(e) => {
                         e.target.src = '/uploads/images/zarni.jpg';

                          }}
                        />
                        <div>
                          <div className="font-semibold">{movie.title}</div>
                          <div className="text-sm text-gray-400 line-clamp-1 max-w-xs">
                            {movie.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                        {movie.genre}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{movie.rating}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {new Date(movie.releaseDate).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      {movie.posterUrl ? (
                        <a 
                          href={movie.posterUrl?.startsWith('/') ? `http://localhost:8080${movie.posterUrl}` : movie.posterUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 text-sm"
                        >
                          View Poster
                        </a>
                      ) : (
                        <span className="text-gray-500 text-sm">✗ Missing</span>
                      )}
                    </td>
                    <td className="p-4">
                      {movie.trailerUrl ? (
                        <a 
                          href={movie.trailerUrl?.startsWith('/') ? `http://localhost:8080${movie.trailerUrl}` : movie.trailerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 text-sm"
                        >
                          Watch Trailer
                        </a>
                      ) : (
                        <span className="text-gray-500 text-sm">✗ Missing</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditMovie(movie)}
                          className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                          title="Edit Movie"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEditPoster(movie)}
                          className="p-2 bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                          title="Edit Poster"
                        >
                          <Image className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEditTrailer(movie)}
                          className="p-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors"
                          title="Edit Trailer"
                        >
                          <Video className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMovie(movie.id)}
                          className="p-2 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Management Tab */}
      {activeTab === 'users' && (
        <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-800">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Users Management</h2>
            <div className="flex items-center gap-4">
              <span className="text-gray-400">{allUsers.length} users total</span>
              <button
                onClick={fetchDashboardData}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors flex items-center"
              >
                <RefreshCw className="w-4 h-4 mr-1" /> Refresh
              </button>
            </div>
          </div>

          {allUsers.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👥</div>
              <h3 className="text-xl font-semibold mb-2">No Users Found</h3>
              <p className="text-gray-400">Try refreshing the page or check the console for errors.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-gray-700">
              <table className="w-full">
                <thead className="bg-gray-850">
                  <tr>
                    <th className="text-left p-4">Username</th>
                    <th className="text-left p-4">Email</th>
                    <th className="text-left p-4">Role</th>
                    <th className="text-left p-4">Status</th>
                    <th className="text-left p-4">Joined Date</th>
                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers.map(user => (
                    <tr key={user.id} className="border-t border-gray-700 hover:bg-gray-800 transition-colors">
                      <td className="p-4 font-semibold">{user.username}</td>
                      <td className="p-4 text-gray-400">{user.email}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          isAdminUser(user) ? 'bg-purple-600' : 'bg-gray-600'
                        }`}>
                          {isAdminUser(user) ? 'Admin' : 'User'}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          formatStatus(user.status) === 'active' ? 'bg-green-600' : 'bg-red-600'
                        }`}>
                          {formatStatus(user.status)}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-gray-400">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleToggleUserStatus(user.id, user.status)}
                            className={`p-2 rounded-lg transition-colors ${
                              formatStatus(user.status) === 'active' 
                                ? 'bg-red-600 hover:bg-red-700' 
                                : 'bg-green-600 hover:bg-green-700'
                            }`}
                            title={formatStatus(user.status) === 'active' ? 'Deactivate' : 'Activate'}
                          >
                            {formatStatus(user.status) === 'active' ? 
                              <UserMinus className="w-4 h-4" /> : 
                              <UserPlus className="w-4 h-4" />
                            }
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id, user.username)}
                            className="p-2 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                            title="Delete User"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Trailers Management Tab */}
      {activeTab === 'trailers' && (
        <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-800">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Trailers Management</h2>
            <div className="flex items-center gap-4">
              <span className="text-gray-400">
                {movies.filter(m => m.trailerUrl).length} of {movies.length} movies have trailers
              </span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-700">
            <table className="w-full">
              <thead className="bg-gray-850">
                <tr>
                  <th className="text-left p-4">Movie</th>
                  <th className="text-left p-4">Current Trailer</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {movies.map(movie => (
                  <tr key={movie.id} className="border-t border-gray-700 hover:bg-gray-800 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={movie.posterUrl?.startsWith('/') ? `http://localhost:8080${movie.posterUrl}` : movie.posterUrl}
                          alt={movie.title}
                          className="w-12 h-16 object-cover rounded"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/48x64/1a1a1a/ffffff?text=🎬';
                          }}
                        />
                        <div>
                          <div className="font-semibold">{movie.title}</div>
                          <div className="text-sm text-gray-400">{movie.genre}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {movie.trailerUrl ? (
                        <a 
                          href={movie.trailerUrl?.startsWith('/') ? `http://localhost:8080${movie.trailerUrl}` : movie.trailerUrl}
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
                        >
                          <Eye className="w-4 h-4" /> View Trailer
                        </a>
                      ) : (
                        <span className="text-gray-500">No trailer</span>
                      )}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleEditTrailer(movie)}
                        className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1"
                        title="Edit Trailer"
                      >
                        <Video className="w-4 h-4" /> Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-800">
          <h2 className="text-xl font-bold mb-6">Platform Analytics</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="font-semibold mb-4">Movies by Genre</h3>
              <div className="space-y-4">
                {Array.from(
                  new Set(movies.flatMap(m => m.genre.split(',').map(g => g.trim())))
                ).map(genre => {
                  const count = movies.filter(m => m.genre.includes(genre)).length;
                  const percentage = (count / movies.length) * 100;
                  return (
                    <div key={genre} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">{genre}</span>
                        <span className="text-sm font-semibold">{count} ({percentage.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-red-600 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="font-semibold mb-4">Rating Distribution</h3>
              <div className="space-y-4">
                {[9, 8, 7, 6, 5].map(rating => {
                  const count = movies.filter(m => Math.floor(m.rating) === rating).length;
                  const percentage = (count / movies.length) * 100;
                  return (
                    <div key={rating} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                          {rating}+ Stars
                        </span>
                        <span className="text-sm font-semibold">{count} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-yellow-500 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Movie Modal */}
      {editingMovie && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Edit Movie</h2>
              <button
                onClick={() => setEditingMovie(null)}
                className="p-2 hover:bg-gray-700 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleUpdateMovie} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={editForm.title}
                    onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                    className="w-full p-3 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Genre *
                  </label>
                  <input
                    type="text"
                    name="genre"
                    value={editForm.genre}
                    onChange={(e) => setEditForm({...editForm, genre: e.target.value})}
                    placeholder="Action, Drama, Comedy"
                    className="w-full p-3 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Release Date *
                  </label>
                  <input
                    type="date"
                    name="releaseDate"
                    value={editForm.releaseDate}
                    onChange={(e) => setEditForm({...editForm, releaseDate: e.target.value})}
                    className="w-full p-3 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Rating (0-10) *
                  </label>
                  <input
                    type="number"
                    name="rating"
                    min="0"
                    max="10"
                    step="0.1"
                    value={editForm.rating}
                    onChange={(e) => setEditForm({...editForm, rating: e.target.value})}
                    className="w-full p-3 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Poster URL *
                </label>
                <input
                  type="url"
                  name="posterUrl"
                  value={editForm.posterUrl}
                  onChange={(e) => setEditForm({...editForm, posterUrl: e.target.value})}
                  placeholder="https://example.com/poster.jpg"
                  className="w-full p-3 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Trailer URL
                </label>
                <input
                  type="url"
                  name="trailerUrl"
                  value={editForm.trailerUrl}
                  onChange={(e) => setEditForm({...editForm, trailerUrl: e.target.value})}
                  placeholder="https://www.youtube.com/embed/..."
                  className="w-full p-3 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                  rows="4"
                  className="w-full p-3 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingMovie(null)}
                  className="flex-1 p-3 bg-gray-700 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 p-3 bg-red-600 rounded-lg font-semibold hover:bg-red-500 transition-colors"
                >
                  Update Movie
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Trailer Modal */}
      {editingTrailer && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 w-full max-w-md border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Manage Trailer</h2>
              <button
                onClick={() => {
                  setEditingTrailer(null);
                  setVideoFile(null);
                }}
                className="p-2 hover:bg-gray-700 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={editingTrailer.posterUrl?.startsWith('/') ? `http://localhost:8080${editingTrailer.posterUrl}` : editingTrailer.posterUrl}
                  alt={editingTrailer.title}
                  className="w-16 h-20 object-cover rounded"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/64x80/1a1a1a/ffffff?text=🎬';
                  }}
                />
                <div>
                  <h3 className="font-semibold">{editingTrailer.title}</h3>
                  <p className="text-sm text-gray-400">{editingTrailer.genre}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {/* Current Trailer Section */}
              {editingTrailer.trailerUrl && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">Current Trailer</h4>
                  <div className="relative pb-[56.25%] h-0 rounded-lg overflow-hidden border border-gray-600 bg-black">
                    <video
                      src={editingTrailer.trailerUrl?.startsWith('/') ? `http://localhost:8080${editingTrailer.trailerUrl}` : editingTrailer.trailerUrl}
                      controls
                      className="absolute top-0 left-0 w-full h-full"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <a
                      href={editingTrailer.trailerUrl?.startsWith('/') ? `http://localhost:8080${editingTrailer.trailerUrl}` : editingTrailer.trailerUrl}
                      download
                      className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
                    >
                      <Download className="w-4 h-4" /> Download
                    </a>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to remove this trailer?')) {
                          handleSaveTrailer('');
                        }
                      }}
                      className="flex items-center gap-1 text-red-400 hover:text-red-300 text-sm"
                    >
                      <Trash2 className="w-4 h-4" /> Remove
                    </button>
                  </div>
                </div>
              )}

              {/* Upload New Trailer Section */}
              <div>
                <h4 className="text-sm font-medium text-gray-300 mb-2">
                  {editingTrailer.trailerUrl ? 'Replace Trailer' : 'Upload New Trailer'}
                </h4>
                
                <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
                  <input
                    type="file"
                    id="trailer-upload"
                    accept="video/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  
                  {!videoFile ? (
                    <label htmlFor="trailer-upload" className="cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-400">
                        Click to select a video file (MP4, WebM, MOV)
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Max 100MB</p>
                    </label>
                  ) : (
                    <div>
                      <p className="text-green-400 text-sm mb-2">
                        ✓ Selected: {videoFile.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        Size: {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  )}
                </div>

                {videoFile && (
                  <div className="mt-4">
                    <video
                      src={URL.createObjectURL(videoFile)}
                      controls
                      className="w-full rounded-lg border border-gray-600"
                      style={{ maxHeight: '200px' }}
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}

                {videoFile && (
                  <button
                    onClick={() => handleVideoUpload(editingTrailer.id)}
                    disabled={uploadingTrailer}
                    className="w-full mt-4 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
                  >
                    {uploadingTrailer ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Trailer
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Alternative: Direct URL input (fallback) */}
              <div className="pt-4 border-t border-gray-700">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Or use direct video URL</h4>
                <input
                  type="url"
                  value={trailerUrl}
                  onChange={(e) => setTrailerUrl(e.target.value)}
                  placeholder="https://www.youtube.com/embed/..."
                  className="w-full p-2 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600 text-sm"
                />
                <button
                  onClick={() => handleSaveTrailer(trailerUrl)}
                  className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Save URL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Poster Modal */}
      {editingPoster && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl p-6 w-full max-w-md border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Upload Poster</h2>
              <button
                onClick={() => setEditingPoster(null)}
                className="p-2 hover:bg-gray-700 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Current Poster:</h3>
              <img 
                src={editingPoster.posterUrl?.startsWith('/') ? `http://localhost:8080${editingPoster.posterUrl}` : editingPoster.posterUrl} 
                alt={editingPoster.title} 
                className="w-32 h-48 object-cover rounded mx-auto"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/128x192/1a1a1a/ffffff?text=No+Poster';
                }}
              />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Select New Poster</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="w-full p-2 border border-gray-600 rounded bg-gray-700"
                />
              </div>

              {imageFile && (
                <div>
                  <p className="text-green-400 text-sm">Selected: {imageFile.name}</p>
                  <img src={URL.createObjectURL(imageFile)} alt="Preview" className="mt-2 w-32 h-48 object-cover rounded mx-auto" />
                </div>
              )}

              <button
                onClick={() => handleImageUpload(editingPoster.id)}
                disabled={!imageFile || uploadingPoster}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white py-2 px-4 rounded transition-colors"
              >
                {uploadingPoster ? 'Uploading...' : 'Upload Poster'}
              </button>
            </div>
          </div>
        </div>
      )}


       {showAddMovieModal && (
      <AddMovieModal 
        onClose={() => setShowAddMovieModal(false)}
        onMovieAdded={(newMovie) => {
          setMovies([...movies, newMovie]);
          fetchDashboardData();
          setShowAddMovieModal(false);
        }}
      />
    )}
    </div>
  );
}