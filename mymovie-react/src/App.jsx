import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import TestPage from "./pages/TestPage";
import LoginPage from "./pages/Loginpage";
import SignupPage from "./pages/SingupPage";
import MoviesPage from "./pages/MoviesPage";
import ProfilePage from "./pages/ProfilePage";
import MovieDetailPage from "./pages/MovieDetailPage";
import AdminDashboard from "./pages/AdminDashboard";
import SettingsPage from "./pages/SettingsPage";

// Components
import Navbar from "./components/Navbar";
import MovieFlixFooter from "./components/MovieFlixFooter";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminMovieEditor from "./components/AdminMovieEditor"; // If not used yet, you can remove

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 flex flex-col">
        {/* ✅ Navigation bar on all pages */}
        <Navbar />

        {/* ✅ Main content */}
        <div className="flex-1">
          <Routes>
            {/* Test page */}
            <Route path="/test" element={<TestPage />} />

            {/* Redirect root to movies */}
            <Route path="/" element={<Navigate to="/movies" />} />

            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/movies" element={<MoviesPage />} />
            <Route path="/movies/:id" element={<MovieDetailPage />} />

            {/* Protected routes */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={["ROLE_ADMIN"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* 404 Fallback */}
            <Route
              path="*"
              element={
                <div className="flex items-center justify-center min-h-screen">
                  <h1 className="text-4xl font-bold text-white">
                    404 - Page Not Found
                  </h1>
                </div>
              }
            />
          </Routes>
        </div>

        {/* ✅ Footer on all pages */}
        <MovieFlixFooter />
      </div>
    </Router>
  );
}

export default App;
