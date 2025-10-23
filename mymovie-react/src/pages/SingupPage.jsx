import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Film, Popcorn, Clapperboard } from 'lucide-react';
import cover from '../assets/img/dan.jpg';

export default function SignupPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    role: []
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validateForm = () => {
    if (!form.firstName.trim()) return 'First Name is required';
    if (!form.lastName.trim()) return 'Last Name is required';
    if (!form.email.trim()) return 'Email is required';
    if (!form.username.trim()) return 'Username is required';
    if (!form.password.trim()) return 'Password is required';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setIsLoading(false);
      return;
    }

    try {
      await API.post('/auth/signup', form);
      navigate('/login');
    } catch (err) {
      const serverError =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (typeof err.response?.data === 'string'
          ? err.response.data
          : 'Signup failed');
      setError(serverError);
    } finally {
      setIsLoading(false);
    }
  };

  // Floating icons (white glow)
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
          src={cover}
          alt="MovieFlix background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </motion.div>

      {/* Signup Container */}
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
              Your world of movies, reimagined.
            </p>
          </div>

          {/* Signup Box */}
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

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* First + Last Name */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    name="firstName"
                    placeholder="First Name"
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-black/40 
                               border border-white/20 text-white placeholder-gray-500 
                               focus:outline-none focus:border-red-500 transition"
                    onChange={handleChange}
                    value={form.firstName}
                  />
                </div>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    name="lastName"
                    placeholder="Last Name"
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-black/40 
                               border border-white/20 text-white placeholder-gray-500 
                               focus:outline-none focus:border-red-500 transition"
                    onChange={handleChange}
                    value={form.lastName}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-black/40 
                             border border-white/20 text-white placeholder-gray-500 
                             focus:outline-none focus:border-red-500 transition"
                  onChange={handleChange}
                  value={form.email}
                />
              </div>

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
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-black/40 
                             border border-white/20 text-white placeholder-gray-500 
                             focus:outline-none focus:border-red-500 transition"
                  onChange={handleChange}
                  value={form.password}
                />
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
                    Create Account
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Login link */}
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">
                Already have an account?{' '}
                <span
                  className="text-red-500 hover:text-red-400 cursor-pointer font-medium transition"
                  onClick={() => navigate('/login')}
                >
                  Sign in now
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
