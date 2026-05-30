"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCart, User, Heart, Search } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-brand-dark text-brand-gold py-2 px-4 text-center text-xs md:text-sm tracking-widest font-semibold">
        FREE SHIPPING ON ORDERS ABOVE ₹2,499 &middot; USE CODE <span className="text-white">ELEGANCE10</span> FOR 10% OFF &middot; NEW ARRIVALS EVERY FRIDAY
      </div>
      
      {/* Main Navbar */}
      <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-12">
          <div className="flex h-20 items-center justify-between">
            {/* Logo area */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2">
                {/* Fallback stylized text logo if logo.png is missing */}
                <span className="text-3xl font-serif text-gray-900 tracking-tight">
                  GD <span className="text-brand-gold font-serif">Fashion</span>
                </span>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="hidden flex-1 items-center justify-center px-8 md:flex">
              <form onSubmit={handleSearch} className="w-full max-w-xl relative">
                <input
                  type="text"
                  placeholder="Search collections, brands..."
                  className="w-full rounded-sm border border-gray-200 bg-gray-50 py-2.5 pl-4 pr-10 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold transition-colors"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-gold transition-colors">
                  <Search className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-5 sm:gap-8">
              <button className="text-gray-600 hover:text-brand-gold transition-colors">
                <Heart className="h-5 w-5 font-light" strokeWidth={1.5} />
              </button>
              <button className="text-gray-600 hover:text-brand-gold transition-colors">
                <User className="h-5 w-5 font-light" strokeWidth={1.5} />
              </button>
              <button className="text-gray-600 hover:text-brand-gold transition-colors relative">
                <ShoppingCart className="h-5 w-5 font-light" strokeWidth={1.5} />
                <span className="absolute -top-2 -right-2 bg-brand-gold text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="pb-4 md:hidden">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full rounded-sm border border-gray-200 bg-gray-50 py-2 pl-4 pr-10 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </header>
    </>
  );
}
