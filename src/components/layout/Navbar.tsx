'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, User, LogOut, Plus } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();

  const isActive = (path: string) => pathname === path;

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-xl font-bold text-gray-900">PasuBazar</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/listings"
              className={`font-medium transition-colors ${
                isActive('/listings') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              Browse Livestock
            </Link>
            
            {isAuthenticated ? (
              <>
                {user?.role === 'seller' && (
                  <Link
                    href="/dashboard/my-listings"
                    className={`font-medium transition-colors ${
                      pathname?.startsWith('/dashboard') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                    }`}
                  >
                    My Listings
                  </Link>
                )}
                
                {user?.role === 'admin' && (
                  <Link
                    href="/admin"
                    className={`font-medium transition-colors ${
                      pathname?.startsWith('/admin') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                    }`}
                  >
                    Admin Panel
                  </Link>
                )}
                
                {user?.role === 'seller' && user?.verificationStatus === 'verified' && (
                  <Link href="/listings/create" className="btn-primary">
                    <Plus className="w-4 h-4 mr-2" />
                    Post Listing
                  </Link>
                )}
                
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-700 hover:text-primary-600">
                    <User className="w-5 h-5" />
                    <span className="font-medium">{user?.name}</span>
                  </button>
                  
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block">
                    <Link
                      href="/dashboard/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Profile Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="font-medium text-gray-700 hover:text-primary-600">
                  Login
                </Link>
                <Link href="/auth/register" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                href="/listings"
                onClick={() => setMobileMenuOpen(false)}
                className="font-medium text-gray-700"
              >
                Browse Livestock
              </Link>
              
              {isAuthenticated ? (
                <>
                  {user?.role === 'seller' && (
                    <>
                      <Link
                        href="/dashboard/my-listings"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-medium text-gray-700"
                      >
                        My Listings
                      </Link>
                      {user?.verificationStatus === 'verified' && (
                        <Link
                          href="/listings/create"
                          onClick={() => setMobileMenuOpen(false)}
                          className="font-medium text-gray-700"
                        >
                          Post Listing
                        </Link>
                      )}
                    </>
                  )}
                  
                  {user?.role === 'admin' && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-medium text-gray-700"
                    >
                      Admin Panel
                    </Link>
                  )}
                  
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-medium text-gray-700"
                  >
                    Profile Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left font-medium text-red-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-medium text-gray-700"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-medium text-primary-600"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
