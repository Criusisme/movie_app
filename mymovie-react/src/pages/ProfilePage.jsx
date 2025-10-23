import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { Camera, Upload, X, Sun, Moon } from 'lucide-react';

const BACKEND_URL = "http://localhost:8080"; // ✅ backend base URL

export default function ProfilePage() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [darkMode, setDarkMode] = useState(true); // 🌙 Dark/Light mode
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const res = await API.get('/auth/me');
      const user = res.data;
      let profileImage = user.profileImage
        ? `${BACKEND_URL}${user.profileImage}`
        : localStorage.getItem('profileImage');

      setUserData({
        ...user,
        profileImage,
        joinDate: new Date(user.createdAt || Date.now()).toLocaleDateString(),
      });

      if (profileImage) setImagePreview(profileImage);
    } catch (err) {
      console.error('Failed to fetch profile:', err);
      const username = localStorage.getItem('username');
      const email = localStorage.getItem('email');
      const roles = JSON.parse(localStorage.getItem('roles') || '[]');
      const profileImage = localStorage.getItem('profileImage');

      setUserData({
        username,
        email: email || `${username}@example.com`,
        roles,
        profileImage,
        joinDate: new Date().toLocaleDateString(),
      });

      if (profileImage) setImagePreview(profileImage);
    } finally {
      setLoading(false);
    }
  };

  const handleImageSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (JPG, PNG, etc.)');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = async () => {
    if (!selectedImage) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', selectedImage);

      const response = await API.post('/users/upload-profile-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const imageUrl = `${BACKEND_URL}${response.data.url}`;
      setUserData((prev) => ({ ...prev, profileImage: imageUrl }));
      localStorage.setItem('profileImage', imageUrl);
      setImagePreview(imageUrl);

      alert('Profile image updated successfully!');
      setSelectedImage(null);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const removeProfileImage = async () => {
    if (!window.confirm('Are you sure you want to remove your profile image?')) return;
    try {
      await API.delete('/users/remove-profile-image');
      setUserData((prev) => ({ ...prev, profileImage: null }));
      localStorage.removeItem('profileImage');
      setImagePreview('');
      alert('Profile image removed successfully!');
    } catch (error) {
      console.error('Error removing image:', error);
      alert('Failed to remove image. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // 🦴 Skeleton Loader
  if (loading) {
    return (
      <div
        className={`min-h-screen ${
          darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
        } flex items-center justify-center px-6`}
      >
        <div className="max-w-4xl w-full animate-pulse space-y-6">
          <div className="flex justify-center">
            <div className="w-32 h-32 rounded-full bg-gray-700"></div>
          </div>
          <div className="h-6 w-48 bg-gray-700 rounded mx-auto"></div>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="h-32 bg-gray-700 rounded"></div>
            <div className="h-32 bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${
        darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
      } min-h-screen py-12 transition-colors`}
    >
      <div className="max-w-4xl mx-auto px-6 relative">
        {/* 🌙 Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-700 hover:bg-gray-600"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <h1 className="text-4xl font-bold mb-8 text-center">My Profile</h1>

        <div
          className={`${
            darkMode ? 'bg-gray-800' : 'bg-gray-100'
          } rounded-2xl p-8 shadow-2xl`}
        >
          {/* Profile Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-4">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-600">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-4xl">
                    {userData?.username?.charAt(0).toUpperCase() || 'U'}
                  </div>
                )}
              </div>

              <label className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full cursor-pointer hover:bg-blue-700">
                <Camera className="w-5 h-5" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </label>

              {imagePreview && (
                <button
                  onClick={removeProfileImage}
                  className="absolute top-0 right-0 bg-red-600 p-2 rounded-full hover:bg-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <h2 className="text-2xl font-bold">{userData?.username}</h2>
            <p className="text-gray-400">{userData?.email}</p>

            {selectedImage && (
              <div className="mt-4 space-y-2">
                <p className="text-sm text-green-400">
                  Selected: {selectedImage.name}
                </p>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={handleImageUpload}
                    disabled={uploading}
                    className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-gray-600 flex items-center"
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-1" /> Save Image
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      setImagePreview(userData.profileImage || '');
                    }}
                    className="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Info */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div
              className={`${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              } rounded-xl p-6`}
            >
              <h3 className="text-lg font-semibold mb-4">Account Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Username:</span>
                  <span className="font-medium">{userData?.username}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Email:</span>
                  <span className="font-medium">{userData?.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Member since:</span>
                  <span className="font-medium">{userData?.joinDate}</span>
                </div>
              </div>
            </div>

            <div
              className={`${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              } rounded-xl p-6`}
            >
              <h3 className="text-lg font-semibold mb-4">Roles & Permissions</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Account Type:</span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      userData?.roles?.includes('ROLE_ADMIN')
                        ? 'bg-purple-600'
                        : 'bg-green-600'
                    }`}
                  >
                    {userData?.roles?.includes('ROLE_ADMIN')
                      ? 'Administrator'
                      : 'Standard User'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Permissions:</span>
                  <div className="flex flex-wrap gap-2">
                    {userData?.roles?.map((role) => (
                      <span
                        key={role}
                        className="bg-blue-600 px-2 py-1 rounded text-xs"
                      >
                        {role.replace('ROLE_', '')}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 justify-center">
            <button
  onClick={() => navigate('/settings')}
  className="px-6 py-3 bg-yellow-600 rounded-lg hover:bg-yellow-700 transition-colors"
>
  Account Settings
</button>

            <button
              onClick={() => navigate('/movies')}
              className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Movies
            </button>
            <button
              onClick={handleLogout}
              className="px-6 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
