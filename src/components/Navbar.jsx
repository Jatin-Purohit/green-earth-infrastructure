"use client";

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Lab Testing", path: "/lab-testing" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* Contact Bar */}
      <div className="bg-green-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm flex-col md:flex-row">
          <div className="flex items-center space-x-4">
            <span>Professional Geotechnical Services</span>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a
              href="tel:+918627090587"
              className="flex items-center space-x-1 hover:text-green-200 transition-colors"
            >
              <Phone size={14} />
              <span>+91 8627090587</span>
            </a>
            <a
              href="tel:+919123456789"
              className="flex items-center space-x-1 hover:text-green-200 transition-colors hidden md:flex"
            >
              <Phone size={14} />
              <span>+91 9814284447</span>
            </a>
            <a
              href="mailto:greenearthinfrastructure01@gmail.com"
              className="flex items-center space-x-1 hover:text-green-200 transition-colors"
            >
              <Mail size={14} />
              <span>greenearthinfrastructure01@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`sticky pt-4 pb-4 top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <img
                src="/logo.png"
                alt="logo"
                className="w-28 h-28  rounded-lg flex items-center justify-center"
              />
              {/* <span className="text-white font-bold text-lg">GI</span> */}
              {/* <img src="/logo.png" alt="" /> */}
              <span className="text-xl font-bold text-green-900">
                Green Earth Infrastructure
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-2 px-1 transition-colors duration-200 ${
                    location.pathname === link.path
                      ? "text-green-900 font-semibold"
                      : "text-gray-700 hover:text-green-900"
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-900 animate-slideIn"></div>
                  )}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t animate-fadeIn">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block py-2 px-4 transition-colors ${
                    location.pathname === link.path
                      ? "text-green-900 font-semibold bg-green-50"
                      : "text-gray-700 hover:text-green-900 hover:bg-gray-50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
