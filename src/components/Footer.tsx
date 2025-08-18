import React, { memo } from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

// Social icon (accessible + optimized)
type SocialIconProps = {
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
};
const SocialIcon: React.FC<SocialIconProps> = memo(({ Icon, label, href }) => (
  <a
    href={href}
    aria-label={label}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex items-center justify-center"
  >
    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-orange-400 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
    <span className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg whitespace-nowrap">
      {label}
    </span>
  </a>
));
SocialIcon.displayName = "SocialIcon";

// Contact item
type ContactItemProps = {
  Icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
};
const ContactItem: React.FC<ContactItemProps> = memo(({ Icon, children }) => (
  <div className="flex items-center space-x-3 group hover:bg-white/5 rounded-lg p-2 -m-2 transition-all duration-300 hover:scale-105">
    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 group-hover:text-orange-300 transition-transform group-hover:scale-110" />
    <span className="text-sm sm:text-base group-hover:text-gray-300 transition-colors duration-300">
      {children}
    </span>
  </div>
));
ContactItem.displayName = "ContactItem";

// Category item
type CategoryItemProps = {
  children: React.ReactNode;
};
const CategoryItem: React.FC<CategoryItemProps> = memo(({ children }) => (
  <span className="block text-gray-400 hover:text-orange-400 transition-all duration-300 cursor-pointer hover:translate-x-2 relative group">
    {children}
    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 inline-block ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
  </span>
));
CategoryItem.displayName = "CategoryItem";

const Footer: React.FC = () => {
  const quickLinks = React.useMemo(
    () => [
      { label: "Home", to: "/" },
      { label: "Products", to: "/products" },
      { label: "Gifting", to: "/gifting" },
      { label: "About Us", to: "/about" },
    ],
    []
  );

  const socialIcons = React.useMemo(
    () => [
      { Icon: Facebook, label: "Facebook", href: "https://facebook.com" },
      { Icon: Instagram, label: "Instagram", href: "https://instagram.com" },
      { Icon: Twitter, label: "Twitter", href: "https://twitter.com" },
    ],
    []
  );

  const categories = React.useMemo(
    () => ["Premium Nuts", "Dry Fruits", "Exotic Spices", "Gift Hampers"],
    []
  );

  return (
    <footer className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white relative overflow-hidden mt-auto">
      {/* Decorative gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-red-500/20 rounded-full blur-3xl animate-pulse delay-300" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <section>
            <img
              src="logo.jpg"
              alt="Guggulr Logo"
              className="w-24 sm:w-28 lg:w-32 h-auto object-contain rounded-lg shadow-lg mb-6"
              loading="lazy"
            />
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm">
              Premium nuts, dry fruits, and exotic spices sourced globally for
              your{" "}
              <span className="text-orange-400 font-medium">
                health and happiness
              </span>
              .
            </p>
            <div className="flex space-x-4 mt-6">
              {socialIcons.map(({ Icon, label, href }, idx) => (
                <SocialIcon key={idx} Icon={Icon} label={label} href={href} />
              ))}
            </div>
          </section>

          {/* Quick Links */}
          <nav aria-label="Quick Links">
            <h3 className="font-bold text-lg sm:text-xl mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.to}
                    className="flex items-center justify-between text-gray-400 hover:text-orange-400 text-sm sm:text-base transition-all duration-300 group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <section>
            <h3 className="font-bold text-lg sm:text-xl mb-4">Categories</h3>
            <div className="space-y-3">
              {categories.map((category, idx) => (
                <CategoryItem key={idx}>{category}</CategoryItem>
              ))}
            </div>
          </section>

          {/* Contact */}
          <address className="not-italic">
            <h3 className="font-bold text-lg sm:text-xl mb-4">Contact</h3>
            <div className="space-y-3">
              <ContactItem Icon={Phone}>+1 (555) 123-4567</ContactItem>
              <ContactItem Icon={Mail}>hello@guggulr.com</ContactItem>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400" />
                <span className="text-sm sm:text-base text-gray-300">
                  123 Spice Street, Global Foods District
                </span>
              </div>
            </div>
          </address>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700/50 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs sm:text-sm text-center md:text-left">
            © 2024 Guggulr Global Foods. All rights reserved.
          </p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-gray-500"
          >
            <button className="hover:text-orange-400 transition">
              Privacy Policy
            </button>
            <button className="hover:text-orange-400 transition">
              Terms of Service
            </button>
            <button className="hover:text-orange-400 transition">
              Cookie Policy
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};

Footer.displayName = "Footer";

export default memo(Footer);