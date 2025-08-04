import { Link, useLocation } from "react-router-dom";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SignOutButton } from "../SignOutButton";
import { ShoppingCart, User, Menu, X, Smartphone, Plus, Camera } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const userProfile = useQuery(api.users.getCurrentUserProfile);
  const cartItems = useQuery(api.cart.getCartItems);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAddDeviceOptions, setShowAddDeviceOptions] = useState(false);

  const cartItemCount = cartItems?.length || 0;

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/devices", label: "Phones" },
    { path: "/policies", label: "Policies" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  // Only show dashboard if user has added a device or is admin
  const canAccessDashboard = userProfile?.profile?.hasAddedDevice || userProfile?.profile?.role === "admin";

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Smartphone className="text-white w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-bold text-slate-900">Rent Fone</span>
              <p className="text-xs text-pink-500 font-medium">Premium Rentals</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? "text-white bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Add Device Button for providers */}
            {userProfile?.profile?.role === "provider" && (
              <div className="relative">
                <button
                  onClick={() => setShowAddDeviceOptions(!showAddDeviceOptions)}
                  className="p-3 text-slate-600 hover:text-pink-500 transition-colors rounded-lg hover:bg-slate-100"
                >
                  <Plus className="w-6 h-6" />
                </button>
                
                {showAddDeviceOptions && (
                  <div className="absolute top-12 right-0 bg-white rounded-xl shadow-lg border border-slate-200 py-2 min-w-48">
                    <Link
                      to="/dashboard?tab=add-device"
                      onClick={() => setShowAddDeviceOptions(false)}
                      className="flex items-center px-4 py-2 text-slate-900 hover:bg-slate-100 transition-colors"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Device (Form)
                    </Link>
                    <Link
                      to="/dashboard?tab=add-device"
                      onClick={() => setShowAddDeviceOptions(false)}
                      className="flex items-center px-4 py-2 text-slate-900 hover:bg-slate-100 transition-colors"
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Add Device (Camera)
                    </Link>
                  </div>
                )}
              </div>
            )}

            <Link
              to="/cart"
              className="relative p-3 text-slate-600 hover:text-pink-500 transition-colors rounded-lg hover:bg-slate-100"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {canAccessDashboard && (
              <Link
                to="/dashboard"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive("/dashboard")
                    ? "text-white bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                Dashboard
              </Link>
            )}

            <Link
              to="/profile"
              className="p-3 text-slate-600 hover:text-pink-500 transition-colors rounded-lg hover:bg-slate-100"
            >
              <User className="w-6 h-6" />
            </Link>

            <SignOutButton />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-pink-500 transition-colors rounded-lg"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                    isActive(link.path)
                      ? "text-white bg-gradient-to-r from-pink-500 to-purple-600"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                to="/cart"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              >
                <ShoppingCart className="w-5 h-5 mr-3" />
                Cart {cartItemCount > 0 && `(${cartItemCount})`}
              </Link>

              {canAccessDashboard && (
                <Link
                  to="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                    isActive("/dashboard")
                      ? "text-white bg-gradient-to-r from-pink-500 to-purple-600"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  Dashboard
                </Link>
              )}

              <Link
                to="/profile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              >
                <User className="w-5 h-5 mr-3" />
                Profile
              </Link>

              <div className="px-4 py-3">
                <SignOutButton />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
