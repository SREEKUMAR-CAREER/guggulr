import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

// Memoized social icon component for better performance
const SocialIcon = memo(({ Icon, label }) => (
  <div className="group relative">
    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 hover:text-orange-400 cursor-pointer transition-all duration-300 hover:scale-110 hover:rotate-3 group-hover:drop-shadow-lg icon-hover" />
    {/* Hover tooltip */}
    <div className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-lg transform scale-95 group-hover:scale-100">
      {label}
    </div>
  </div>
));

// Memoized contact item component
const ContactItem = memo(({ Icon, children }) => (
  <div className="flex items-center space-x-3 group hover:bg-white/5 rounded-lg p-2 -m-2 transition-all duration-300 hover:scale-105">
    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 group-hover:text-orange-300 transition-all duration-300 group-hover:scale-110" />
    <span className="text-sm sm:text-base group-hover:text-gray-300 transition-colors duration-300">
      {children}
    </span>
  </div>
));

// Memoized category item component
const CategoryItem = memo(({ children }) => (
  <div className="block text-gray-400 hover:text-orange-400 transition-all duration-300 cursor-pointer hover:translate-x-2 hover:drop-shadow-sm relative group hover:scale-105">
    {children}
    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 inline-block ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
  </div>
));

const Footer = () => {
  // Memoized data to prevent re-creation on each render
  const quickLinks = React.useMemo(() => [
    { label: "Home", to: "/" },
    { label: "Products", to: "/products" },
    { label: "Gifting", to: "/gifting" },
    { label: "About Us", to: "/about" },
  ], []);

  const socialIcons = React.useMemo(() => [
    { Icon: Facebook, label: "Facebook" },
    { Icon: Instagram, label: "Instagram" },
    { Icon: Twitter, label: "Twitter" },
  ], []);

  const categories = React.useMemo(() => [
    "Premium Nuts",
    "Dry Fruits", 
    "Exotic Spices",
    "Gift Hampers"
  ], []);

  return (
    <footer className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white relative overflow-hidden mt-auto">
      {/* Enhanced decorative gradient blobs with animation */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-12 sm:-top-24 lg:-top-32 -left-12 sm:-left-24 lg:-left-32 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-orange-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-16 sm:-bottom-32 lg:-bottom-40 -right-16 sm:-right-32 lg:-right-40 w-56 sm:w-80 lg:w-[24rem] h-56 sm:h-80 lg:h-[24rem] bg-red-500/20 rounded-full blur-3xl animate-float-soft" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 sm:w-64 lg:w-80 h-40 sm:h-64 lg:h-80 bg-purple-500/10 rounded-full blur-3xl animate-float-gentle" />
      </div>

      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}
      />

      <div className="relative max-w-7xl mx-auto container-responsive py-12 sm:py-16 lg:py-20">
        <div className="responsive-grid-auto gap-8 sm:gap-10 lg:gap-12 xl:gap-16">
          
          {/* Enhanced Brand Section */}
          <div className="space-y-4 sm:space-y-6 lg:space-y-8 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3 lg:space-x-4 group hover-scale interactive-element">
              <div className="relative overflow-hidden rounded-xl">
                <img 
                  src="logo.jpg" 
                  alt="Guggulr Logo" 
                  className="w-20 h-10 sm:w-24 sm:h-12 lg:w-28 lg:h-14 xl:w-32 xl:h-16 rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300 object-contain"
                  loading="lazy"
                />
                {/* Subtle glow effect on logo */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
            
            <p className="body-text text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-sm lg:max-w-md">
              Premium nuts, dry fruits, and exotic spices sourced globally for your 
              <span className="text-orange-400 font-medium"> health and happiness</span>.
            </p>
            
            {/* Enhanced social icons */}
            <div className="flex space-x-4 sm:space-x-6 lg:space-x-8">
              {socialIcons.map(({ Icon, label }, idx) => (
                <SocialIcon key={idx} Icon={Icon} label={label} />
              ))}
            </div>

            {/* Newsletter signup hint */}
            <div className="mt-4 sm:mt-6 lg:mt-8 p-3 sm:p-4 lg:p-5 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-lg lg:rounded-xl border border-orange-500/20 hover:border-orange-500/30 transition-colors duration-300 card-hover-float">
              <p className="text-xs sm:text-sm lg:text-base text-orange-200 mb-2">Stay updated with our latest offers!</p>
              <div className="flex items-center space-x-2">
                <Mail className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-orange-400" />
                <span className="caption-text text-xs sm:text-sm lg:text-base text-gray-400">Subscribe to our newsletter</span>
              </div>
            </div>
          </div>

          {/* Enhanced Quick Links */}
          <div className="space-y-4 lg:space-y-6">
            <h3 className="heading-secondary font-bold text-lg sm:text-xl lg:text-2xl mb-4 sm:mb-6 lg:mb-8 text-white relative">
              Quick Links
              <div className="absolute -bottom-1 sm:-bottom-2 lg:-bottom-3 left-0 w-10 sm:w-12 lg:w-16 h-0.5 lg:h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-sm" />
            </h3>
            <nav className="space-y-2 sm:space-y-3 lg:space-y-4">
              {quickLinks.map((link, idx) => (
                <Link
                  key={idx}
                  to={link.to}
                  className="block text-gray-400 hover:text-orange-400 transition-all duration-300 hover:translate-x-2 relative group text-sm sm:text-base lg:text-lg hover-scale link-hover-slide interactive-element focus-ring-enhanced"
                >
                  <span className="relative z-10">{link.label}</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 inline-block ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
                  {/* Subtle background highlight on hover */}
                  <div className="absolute inset-0 bg-white/5 rounded-lg lg:rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Enhanced Categories */}
          <div className="space-y-4 lg:space-y-6">
            <h3 className="heading-secondary font-bold text-lg sm:text-xl lg:text-2xl mb-4 sm:mb-6 lg:mb-8 text-white relative">
              Categories
              <div className="absolute -bottom-1 sm:-bottom-2 lg:-bottom-3 left-0 w-10 sm:w-12 lg:w-16 h-0.5 lg:h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-sm" />
            </h3>
            <div className="space-y-2 sm:space-y-3 lg:space-y-4">
              {categories.map((category, idx) => (
                <div key={idx} className="text-sm sm:text-base lg:text-lg">
                  <CategoryItem>{category}</CategoryItem>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Contact Info */}
          <div className="space-y-4 lg:space-y-6">
            <h3 className="heading-secondary font-bold text-lg sm:text-xl lg:text-2xl mb-4 sm:mb-6 lg:mb-8 text-white relative">
              Contact
              <div className="absolute -bottom-1 sm:-bottom-2 lg:-bottom-3 left-0 w-10 sm:w-12 lg:w-16 h-0.5 lg:h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-sm" />
            </h3>
            <div className="space-y-3 sm:space-y-4 lg:space-y-5">
              <ContactItem Icon={Phone}>
                +1 (555) 123-4567
              </ContactItem>
              
              <ContactItem Icon={Mail}>
                hello@guggulr.com
              </ContactItem>
              
              <div className="flex items-start space-x-3 lg:space-x-4 group hover:bg-white/5 rounded-lg lg:rounded-xl p-2 lg:p-3 -m-2 lg:-m-3 transition-all duration-300 hover:scale-105 interactive-element">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-orange-400 group-hover:text-orange-300 transition-all duration-300 mt-1 flex-shrink-0 group-hover:scale-110" />
                <span className="body-text text-sm sm:text-base lg:text-lg group-hover:text-gray-300 transition-colors duration-300 max-w-xs lg:max-w-sm">
                  123 Spice Street, Global Foods District
                </span>
              </div>
            </div>

            {/* Business hours */}
            <div className="mt-4 sm:mt-6 lg:mt-8 p-3 sm:p-4 lg:p-5 bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-lg lg:rounded-xl border border-gray-600/30 hover:border-gray-500/40 transition-colors duration-300 card-hover-float">
              <p className="text-xs sm:text-sm lg:text-base text-gray-300 mb-1 lg:mb-2 font-medium">Business Hours</p>
              <p className="caption-text text-xs sm:text-sm lg:text-base text-gray-400">Mon - Fri: 9AM - 6PM EST</p>
            </div>
          </div>
        </div>

        {/* Enhanced Bottom bar */}
        <div className="border-t border-gray-700/50 mt-12 sm:mt-16 lg:mt-20 pt-6 sm:pt-8 lg:pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 gap-4 lg:gap-6">
            <p className="body-text text-gray-500 text-xs sm:text-sm lg:text-base tracking-wide text-center md:text-left">
              © 2024 Guggulr Global Foods. All rights reserved.
            </p>
            
            {/* Additional links */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 text-xs sm:text-sm lg:text-base text-gray-500">
              <span className="hover:text-orange-400 cursor-pointer transition-all duration-300 hover:scale-105">
                Privacy Policy
              </span>
              <span className="hover:text-orange-400 cursor-pointer transition-all duration-300 hover:scale-105">
                Terms of Service
              </span>
              <span className="hover:text-orange-400 cursor-pointer transition-all duration-300 hover:scale-105">
                Cookie Policy
              </span>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center mt-4 sm:mt-6 lg:mt-8 gap-4 sm:gap-6 lg:gap-8 opacity-60">
            <div className="caption-text text-xs sm:text-sm lg:text-base text-gray-500 flex items-center space-x-1 lg:space-x-2 hover:opacity-100 transition-opacity duration-300 interactive-element">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>Secure Payments</span>
            </div>
            <div className="caption-text text-xs sm:text-sm lg:text-base text-gray-500 flex items-center space-x-1 lg:space-x-2 hover:opacity-100 transition-opacity duration-300 interactive-element">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse [animation-delay:1s]" />
              <span>Fast Shipping</span>
            </div>
            <div className="caption-text text-xs sm:text-sm lg:text-base text-gray-500 flex items-center space-x-1 lg:space-x-2 hover:opacity-100 transition-opacity duration-300 interactive-element">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse [animation-delay:2s]" />
              <span>Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile safe area */}
      <div className="h-4 sm:h-6 md:h-0" />
    </footer>
  );
};

// Add display name for debugging
Footer.displayName = 'Footer';

export default memo(Footer);