import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Navigation() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isLoggedIn = localStorage.getItem('userEmail');

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold hover:text-gray-200">
              🏫 Academic Facility Locator
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn && (
              <>
                <Link to="/home" className="hover:text-gray-200 transition">
                  Home
                </Link>
                <Link to="/qa" className="hover:text-gray-200 transition">
                  Ask Assistant
                </Link>
                <Link to="/admin" className="hover:text-gray-200 transition">
                  Respond Questions
                </Link>
                <Link to="/contact" className="hover:text-gray-200 transition">
                  Help & Support
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-primary-dark"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && isLoggedIn && (
          <div className="md:hidden pb-4">
            <Link
              to="/home"
              className="block px-3 py-2 rounded hover:bg-secondary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/qa"
              className="block px-3 py-2 rounded hover:bg-secondary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Ask Assistant
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded hover:bg-secondary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Help & Support
            </Link>
            <button
              onClick={handleLogout}
              className="block w-full text-left px-3 py-2 rounded bg-red-600 hover:bg-red-700 mt-2 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
