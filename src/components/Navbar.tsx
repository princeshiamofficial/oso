'use client';

import React from 'react';
import Link from 'next/link';
import { Search, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'HOME', href: '/' },
  { name: 'ABOUT', href: '/about' },
  { name: 'PRODUCTS', href: '#products' },
  { name: 'CONTACT US', href: '#contact' },
];

const Navbar = () => {
  const pathname = usePathname();
  const [cartCount, setCartCount] = React.useState(0);

  React.useEffect(() => {
    const handleCartUpdate = (e: any) => {
      setCartCount(prev => prev + (e.detail?.quantity || 1));
    };
    window.addEventListener('cart-updated', handleCartUpdate);
    return () => window.removeEventListener('cart-updated', handleCartUpdate);
  }, []);

  return (
    <nav className="flex items-center justify-between px-6 lg:px-16 pt-6 lg:pt-8 pb-0 bg-[#FEFBF0] sticky top-0 z-50">
      {/* Logo Section */}
      <Link href="/" className="flex items-center gap-0 group">
        <div className="relative w-12 h-10 flex items-center justify-center">
          <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="translate-y-1">
            {/* Red ray - left */}
            <path 
              d="M14 18L8 14L12 10L14 18Z" 
              fill="#E31B23" 
              transform="rotate(-15 14 18)"
            />
            {/* Top Yellow ray */}
            <path 
              d="M20 12L15 4H25L20 12Z" 
              fill="#FFB800" 
            />
            {/* Right Yellow ray */}
            <path 
              d="M26 18L32 14L28 10L26 18Z" 
              fill="#FFB800" 
              transform="rotate(15 26 18)"
            />
          </svg>
        </div>
        <span className="font-logo text-[32px] lg:text-[46px] leading-none text-[#1A1A1A] -ml-1 select-none italic font-medium">MenuSnap</span>
      </Link>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-2 bg-zinc-100/50 p-1 rounded-full border border-zinc-200/50">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`relative px-6 py-2.5 text-[11px] font-black tracking-[0.2em] transition-colors duration-300 ${
                isActive ? 'text-black' : 'text-[#555555] hover:text-[#1A1A1A]'
              }`}
            >
              <span className="relative z-10">{link.name}</span>
              {isActive && (
                <motion.div
                  layoutId="activeNavPill"
                  className="absolute inset-0 bg-white rounded-full shadow-sm border border-zinc-200"
                  transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                />
              )}
            </Link>
          );
        })}
      </div>

      {/* Search & Cart Pill */}
      <div className="flex items-center bg-black rounded-full pl-4 lg:pl-6 pr-3 lg:pr-4 py-2 lg:py-3 text-white gap-3 lg:gap-5 shadow-sm">
        <div className="flex items-center gap-2 lg:gap-3 pr-3 lg:pr-5 border-r border-zinc-800">
          <Search size={18} strokeWidth={3} className="text-zinc-300" />
          <span className="text-[11px] lg:text-[13px] font-black text-white uppercase tracking-wider">Search</span>
        </div>
        
        <div className="relative">
          <ShoppingBag size={20} strokeWidth={2.5} className="text-white" />
          {cartCount > 0 && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-3 -right-3 lg:-top-3.5 lg:-right-3.5 bg-black text-white text-[9px] font-black w-[16px] h-[16px] lg:w-[18px] lg:h-[18px] flex items-center justify-center rounded-full border-2 border-zinc-800"
            >
              {cartCount}
            </motion.div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
