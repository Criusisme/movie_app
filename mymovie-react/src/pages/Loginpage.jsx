import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { User, Lock, ArrowRight, Film, Popcorn, Clapperboard, Eye, EyeOff } from 'lucide-react';
import bgImage from '../assets/img/dan.jpg';

export default function LoginPage() {
  const [form, setForm] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!form.username.trim() || !form.password.trim()) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    try {
      const res = await API.post('/auth/signin', form);

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('roles', JSON.stringify(res.data.roles || []));
      localStorage.setItem('username', res.data.username || '');

      navigate('/movies');
    } catch (err) {
      const serverError =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (typeof err.response?.data === 'string'
          ? err.response.data
          : 'Login failed. Please check your credentials.');
      setError(serverError);
    } finally {
      setIsLoading(false);
    }
  };

  // Floating icons (white glow) - matching signup page
  const floatingElements = [
    { icon: <Film className="w-6 h-6" />, delay: 0 },
    { icon: <Clapperboard className="w-6 h-6" />, delay: 2 },
    { icon: <Popcorn className="w-5 h-5" />, delay: 3 },
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Floating Icons */}
      <div className="absolute inset-0">
        {floatingElements.map((element, index) => (
          <motion.div
            key={index}
            className="absolute text-white opacity-20"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight 
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 12 + index * 3,
              repeat: Infinity,
              delay: element.delay,
              ease: "easeInOut"
            }}
          >
            {element.icon}
          </motion.div>
        ))}
      </div>

      {/* Background Image with Black Overlay */}
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <img
          src={bgImage}
          alt="MovieFlix background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </motion.div>

      {/* Login Container */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          {/* MovieFlix Title */}
          <div className="text-center mb-8">
            <h2 className="text-5xl font-extrabold text-white drop-shadow-md">
              Movie<span className="text-red-500">Flix</span>
            </h2>
            <p className="text-gray-400 mt-2">
              Welcome back to your world of movies.
            </p>
          </div>

          {/* Login Box */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-zinc-900/90 backdrop-blur-md rounded-2xl p-8 
                       border border-white/10 shadow-xl"
          >
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/20 border border-red-500/40 
                             text-red-200 px-4 py-3 rounded-lg mb-6 text-sm"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Username */}
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  name="username"
                  placeholder="Username"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-black/40 
                             border border-white/20 text-white placeholder-gray-500 
                             focus:outline-none focus:border-red-500 transition"
                  onChange={handleChange}
                  value={form.username}
                  disabled={isLoading}
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  className="w-full pl-10 pr-12 py-3 rounded-lg bg-black/40 
                             border border-white/20 text-white placeholder-gray-500 
                             focus:outline-none focus:border-red-500 transition"
                  onChange={handleChange}
                  value={form.password}
                  disabled={isLoading}
                />
                <motion.button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </motion.button>
              </div>

              {/* Remember Me & Help */}
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" className="sr-only" />
                    <div className="w-4 h-4 border border-gray-600 rounded-sm group-hover:border-white transition-colors duration-200 flex items-center justify-center">
                      <motion.svg 
                        className="w-3 h-3 text-white opacity-0"
                        whileHover={{ opacity: 1 }}
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </motion.svg>
                    </div>
                  </div>
                  <span className="text-gray-400 group-hover:text-white transition">Remember me</span>
                </label>
                
                <span className="text-gray-400 hover:text-white cursor-pointer transition">
                  Need help?
                </span>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-red-600 hover:bg-red-700 
                           text-white rounded-lg font-bold transition disabled:opacity-50 
                           flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Signup link */}
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">
                New to MovieFlix?{' '}
                <span
                  className="text-red-500 hover:text-red-400 cursor-pointer font-medium transition"
                  onClick={() => navigate('/signup')}
                >
                  Sign up now
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}