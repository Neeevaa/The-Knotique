import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar({ isLoggedIn }: { isLoggedIn?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-soft-cream/80 backdrop-blur-lg shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden text-deep-black"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-10 text-[13px] uppercase tracking-[0.15em]">
          <a href="#shop" className="hover:text-rosy-pink transition-colors">Shop</a>
          <a href="#collections" className="hover:text-rosy-pink transition-colors">Collections</a>
          <a href="#about" className="hover:text-rosy-pink transition-colors">Story</a>
        </nav>

        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer absolute left-1/2 -translate-x-1/2">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-deep-black/10 shadow-sm bg-white flex items-center justify-center">
            <img 
              src="/hero_logo.png" 
              alt="Logo" 
              className="w-full h-full object-cover mix-blend-multiply" 
            />
          </div>
          <span className="text-3xl font-serif font-semibold tracking-tighter">
            The Knotique.
          </span>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <button className="text-deep-black hover:text-rosy-pink transition-colors">
            <Search size={22} strokeWidth={1.5} />
          </button>
          
          {/* Sign In OR Avatar logic */}
          {isLoggedIn ? (
            <button className="w-7 h-7 rounded-full overflow-hidden border-2 border-transparent hover:border-rosy-pink transition-all shadow-sm">
              <img src="/hero_logo.png" alt="Profile" className="w-full h-full object-cover mix-blend-multiply bg-white" />
            </button>
          ) : (
            <Link to="/login" className="text-[11px] font-semibold uppercase tracking-widest text-deep-black hover:text-rosy-pink transition-colors">
              Sign In
            </Link>
          )}

          <button className="text-deep-black hover:text-rosy-pink transition-colors relative">
            <ShoppingBag size={22} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-rosy-pink text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">0</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-soft-cream border-t border-deep-black/10 mt-4 flex flex-col"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-center">
              <a href="#shop" className="text-xl font-serif hover:text-rosy-pink">Shop</a>
              <a href="#collections" className="text-xl font-serif hover:text-rosy-pink">Collections</a>
              <a href="#about" className="text-xl font-serif hover:text-rosy-pink">Our Story</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
