import React, { useState, useEffect } from "react";
import {
  Search,
  Menu,
  X,
  ShoppingCart,
  User,
  Heart,
  Palette,
} from "lucide-react";
import { MdMessage } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useAuth } from "../auth/AuthProvider";
import Sidebar from "./Sidebar.jsx";
const Navbar = ({ onMessageClick, onLoginClick, cartItemCount = 3 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const [open, setOpen] = useState(false);

  const { user } = useAuth();
  function getInitials(name) {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0].toUpperCase())
      .slice(0, 2)
      .join("");
  }
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navItems = [
    { id: "/", label: "Explore" },
    { id: "/browse", label: "Browse Artists" },
    { id: "/courses", label: "Courses" },
    { id: "/artistDashboard", label: "Sell Art" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/frontpage" className="flex items-center space-x-2">
            <Palette className="w-6 h-6 text-purple-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ColorOstrich
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item.id)
                    ? "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 shadow-sm"
                    : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Search */}
            {/* <div className="flex-1 max-w-md mx-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search artworks, artists..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border-0 backdrop-blur-sm bg-white/30 placeholder:text-gray-500 focus:bg-white/40 rounded-xl transition-all duration-200"
                />
              </div>
            </div> */}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Messages */}
            <Button
              onClick={onMessageClick}
              variant="ghost"
              size="icon"
              className="hover:bg-white/20 rounded-xl"
            >
              <MdMessage className="w-5 h-5 text-gray-700" />
            </Button>

            {/* Wishlist */}
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-white/20 rounded-xl"
            >
              <Heart className="w-5 h-5 text-gray-700" />
            </Button>

            {/* Cart */}
            <Link to="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-white/20 rounded-xl"
              >
                <ShoppingCart className="w-5 h-5 text-gray-700" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center p-0">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Login */}
            {!user ? (
              <Button
                onClick={onLoginClick}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl px-4 py-2 shadow-lg shadow-purple-200/30 hover:shadow-xl hover:shadow-purple-200/40 transition-all duration-300 flex items-center"
              >
                <User className="w-4 h-4 mr-2" />
                Login
              </Button>
            ) : (
              <>
                {/* Avatar button */}
                <button
                  onClick={() => setOpen((v) => !v)}
                  className="w-10 h-10 rounded-full flex items-center justify-center ring-4 ring-white shadow-lg focus:outline-none"
                  aria-haspopup="true"
                  aria-expanded={open}
                  aria-label="Open user menu"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={`${user.name} avatar`}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    // gradient circle with initials
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center text-white font-semibold">
                      {getInitials(user.name)}
                    </div>
                  )}
                </button>

                {/* Sidebar (rendered when open) */}
                <Sidebar
                  open={open}
                  onClose={() => setOpen(false)}
                  user={user}
                  onLogout={() => {
                    logout();
                    setOpen(false);
                  }}
                />
              </>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-white/20 rounded-xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-gray-700" />
              ) : (
                <Menu className="w-5 h-5 text-gray-700" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.id}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-base font-medium transition-all duration-200 ${
                    isActive(item.id)
                      ? "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700"
                      : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Mobile Search */}
            <div className="px-2 pt-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search artworks, artists..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border-0 backdrop-blur-sm bg-white/30 placeholder:text-gray-500 focus:bg-white/40 rounded-xl transition-all duration-200"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
