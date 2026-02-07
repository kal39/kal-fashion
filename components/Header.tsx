'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiSearch, FiShoppingCart, FiHeart, FiMenu, FiChevronDown, FiX } from 'react-icons/fi';

interface Category {
  name: string;
  href: string;
  active?: boolean;
  hasDropdown?: boolean;
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories: Category[] = [
    { name: "HOME", href: "/", active: true },
    { name: "CATEGORIES", href: "/categories" },
    { name: "MEN'S", href: "/mens" },
    { name: "WOMEN'S", href: "/womens" },
    { name: "JEWELRY", href: "/jewelry" },
    { name: "PERFUME", href: "/perfume" },
    { name: "BLOG", href: "/blog" },
    { name: "HOT OFFERS", href: "/hot-offers" }
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 px-4 text-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>🔥 Free shipping on orders over $100</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>USD $</span>
            <span>English</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 bg-white transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">E-commerce</h1>
                <p className="text-xs text-gray-500">Premium Shopping</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {categories.map((item, index) => (
                <Link 
                  key={index}
                  href={item.href}
                  className={`px-4 py-2 font-medium text-gray-700 hover:text-blue-600 transition-colors ${
                    item.active ? 'text-blue-600' : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Enter any product name..."
                  className="w-full pl-4 pr-12 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  <FiSearch className="text-xl" />
                </button>
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button className="relative text-gray-700 hover:text-blue-600">
                <FiHeart className="text-xl" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  2
                </span>
              </button>
              <button className="relative text-gray-700 hover:text-blue-600">
                <FiShoppingCart className="text-xl" />
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </button>
              
              <button 
                className="lg:hidden text-gray-700"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden mt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter any product name..."
                className="w-full pl-4 pr-12 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                <FiSearch className="text-xl" />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-t mt-4">
              <div className="py-4">
                <div className="space-y-2">
                  {categories.map((item, index) => (
                    <Link 
                      key={index}
                      href={item.href}
                      className="block py-3 font-medium text-gray-700 hover:text-blue-600 border-b border-gray-100"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}