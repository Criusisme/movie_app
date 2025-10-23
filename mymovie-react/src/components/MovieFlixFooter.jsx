import { Link } from 'react-router-dom';
import { Film, Heart, Github, Twitter, Facebook, Instagram, Mail } from 'lucide-react';

export default function MovieFlixFooter() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-red-600 mb-4">
              <Film className="w-8 h-8" />
              <span>MovieFlix</span>
            </Link>
            <p className="text-gray-400 mb-4">
              The ultimate destination for movie lovers. Discover, watch, and enjoy the best movies from around the world.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/movies" className="text-gray-400 hover:text-white transition-colors">Browse Movies</Link></li>
              <li><Link to="/login" className="text-gray-400 hover:text-white transition-colors">Login</Link></li>
              <li><Link to="/signup" className="text-gray-400 hover:text-white transition-colors">Sign Up</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Categories</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Action</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Comedy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Drama</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sci-Fi</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Horror</a></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Support</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5" />
                <span>support@movieflix.com</span>
              </div>
              <p className="text-gray-400 text-sm">
                24/7 Customer Support
              </p>
              <p className="text-gray-400 text-sm">
                Help Center & FAQs
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 text-gray-400 mb-4 md:mb-0">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>by MovieFlix Team</span>
          </div>
          
          <div className="flex flex-wrap gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <span>© 2024 MovieFlix. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}