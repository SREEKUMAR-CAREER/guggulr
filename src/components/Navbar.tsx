import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Gift, Info, Phone, ShoppingBag, Package, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCategory } from '@/context/CategoryContext';
import { useToast } from '@/components/ui/use-toast';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { activeCategory, setActiveCategory } = useCategory();
  const { toast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/', icon: <Home className="h-5 w-5" /> },
    { name: 'Products', path: '/products', icon: <Package className="h-5 w-5" /> },
    { name: 'Gifting', path: '/gifting', icon: <Gift className="h-5 w-5" /> },
    { name: 'About', path: '/about', icon: <Info className="h-5 w-5" /> },
    { name: 'Contact', path: '/contact', icon: <Phone className="h-5 w-5" /> },
  ];

  const isActive = (path: string): boolean => location.pathname === path;
  const showCategoryToggle = location.pathname === '/products';

  const handleGetQuote = (): void => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <>
      {/* Top Navbar (Desktop) */}
      <nav className="hidden md:block sticky top-0 z-50 glass-effect border-b border-orange-200/20 bg-white/80 backdrop-blur-lg transition-all duration-300 hover:bg-white/90 shadow-sm">
        <div className="max-w-7xl mx-auto container-responsive transition-all duration-300">
          <div className="flex justify-between items-center h-16 lg:h-20 xl:h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 hover-scale group focus-ring-enhanced">
              <div className="relative w-20 h-8 sm:w-24 sm:h-10 lg:w-28 lg:h-12 xl:w-32 xl:h-14 transition-all duration-300 group-hover:scale-105">
                <img
                  alt="Guggulr Logo"
                  src="/logo.png"
                  className="absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 group-hover:brightness-110 group-hover:drop-shadow-lg"
                />
                {/* Logo glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10" />
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-responsive">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative px-3 py-2 text-sm lg:text-base xl:text-lg font-medium transition-all duration-300 nav-item group focus-ring-enhanced ${
                    isActive(item.path)
                      ? 'text-orange-600 scale-105'
                      : 'text-gray-700 hover:text-orange-600 hover:scale-105'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="hidden xl:block">{item.icon}</span>
                    {item.name}
                  </span>
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-sm"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                </Link>
              ))}
            </div>

            {/* Category Toggle (Desktop) */}
            {showCategoryToggle && (
              <div className="flex items-center glass-effect rounded-full p-1 mx-2 lg:mx-4 xl:mx-6 shadow-md border border-orange-200/30">
                {['spices', 'nuts'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3 lg:px-4 xl:px-5 py-1.5 xl:py-2 rounded-full text-sm lg:text-base font-medium transition-all duration-300 hover-scale focus-ring-enhanced ${
                      activeCategory === category
                        ? 'text-white'
                        : 'text-gray-600 hover:text-orange-600'
                    }`}
                  >
                    {activeCategory === category && (
                      <motion.div
                        layoutId="category-highlight"
                        className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg border border-orange-400/30"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 capitalize font-semibold">{category}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Get Quote Button */}
            <div className="flex items-center">
              <Button
                onClick={handleGetQuote}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white btn-professional btn-hover-lift shadow-lg hover:shadow-xl text-sm lg:text-base xl:text-lg px-4 lg:px-6 xl:px-8 py-2 lg:py-2.5 xl:py-3 group focus-ring-enhanced"
              >
                <ShoppingBag className="w-4 h-4 lg:w-5 lg:h-5 mr-1 lg:mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />
                Get Quote
              </Button>
            </div>
          </div>
        </div>
      </nav>

<<<<<<< HEAD
      {/* Mobile Navbar */}
      <nav className="md:hidden sticky top-0 z-50 bg-white/90 border-b border-orange-200/20 shadow-sm">
        <div className="flex justify-between items-center px-4 py-2">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img
              alt="Guggulr Logo"
              src="/logo.png"
              className="w-16 h-8 object-contain"
            />
          </Link>
          {/* Hamburger Toggle */}
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="bg-white border-t border-orange-200/20 shadow-md">
            <div className="flex flex-col gap-2 px-4 py-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? 'text-orange-600 bg-orange-50'
                      : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
              {showCategoryToggle && (
                <div className="flex gap-2 mt-2">
                  {['spices', 'nuts'].map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setActiveCategory(category);
                        setMobileOpen(false);
                      }}
                      className={`flex-1 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCategory === category
                          ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                          : 'bg-orange-50 text-gray-700 hover:bg-orange-100 hover:text-orange-600'
                      }`}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                  ))}
                </div>
              )}
              <Button
                onClick={() => {
                  handleGetQuote();
                  setMobileOpen(false);
                }}
                className="mt-3 bg-gradient-to-r from-orange-500 to-red-500 text-white w-full"
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Get Quote
              </Button>
            </div>
          </div>
        )}
      </nav>
=======
      {/* Mobile Category Toggle (Only on /products) */}
      {showCategoryToggle && (
        <div className="md:hidden flex justify-center gap-3 sm:gap-4 py-3 sm:py-4 bg-white/90 backdrop-blur-md border-b border-orange-200/20 shadow-sm">
          {['spices', 'nuts'].map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium transition-all duration-300 hover-scale focus-ring-enhanced interactive-element ${
                activeCategory === category
                  ? 'text-white'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              {activeCategory === category && (
                <motion.div
                  layoutId="category-highlight"
                  className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-md border border-orange-400/30"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10 capitalize font-semibold">{category}</span>
            </button>
          ))}
        </div>
      )}

      {/* Bottom Navbar (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="glass-effect backdrop-professional bg-white/90 border-t border-orange-200/30 flex justify-around items-center py-2 sm:py-3 shadow-xl">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              aria-label={item.name}
              className={`flex flex-col items-center text-xs sm:text-sm transition-all duration-300 hover-scale p-2 sm:p-2.5 rounded-lg interactive-element focus-ring-enhanced ${
                isActive(item.path) ? 'text-orange-600' : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              <div className="transition-transform duration-300 hover:scale-110 hover:rotate-3 relative">
                {item.icon}
                {/* Active indicator glow */}
                {isActive(item.path) && (
                  <div className="absolute inset-0 bg-orange-500/20 rounded-full blur-sm animate-pulse" />
                )}
              </div>
              <span className="mt-1 font-medium tracking-wide">{item.name}</span>
              {isActive(item.path) && (
                <motion.div
                  layoutId="mobileActiveTab"
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full shadow-sm"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          ))}
          <Button
            size="icon"
            className="rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg btn-professional btn-hover-lift w-10 h-10 sm:w-12 sm:h-12 group focus-ring-enhanced interactive-element"
            onClick={handleGetQuote}
            aria-label="Get Quote"
          >
            <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur-sm" />
          </Button>
        </div>
        {/* Safe area for mobile devices with home indicator */}
        <div className="h-4 sm:h-6 bg-white/80 backdrop-blur-md" />
      </div>
>>>>>>> 0a3580764529c9668cb7b8eb6c6a8eefe7d94610
    </>
  );
};

export default Navbar;