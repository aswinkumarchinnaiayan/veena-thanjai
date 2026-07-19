import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, Phone, MessageCircle, Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Collection", href: "#collection" },
    { name: "Craftsmanship", href: "#craftsmanship" },
    { name: "Gallery", href: "#gallery" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQs", href: "#faqs" },
    { name: "Contact", href: "#contact" },
  ];

  const handleWhatsAppEnquiry = () => {
    const phoneNumber = "919876543210"; // Sample authentic manufacturer phone number
    const message = encodeURIComponent(
      "Namaste, I am visiting your Sri Saraswati Veena Works website and would like to enquire about your handcrafted Saraswati Veenas."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const handleCallEnquiry = () => {
    window.location.href = "tel:+919876543210";
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-clay py-4 shadow-md"
          : "bg-ivory/80 backdrop-blur-md border-b border-clay/30 py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo and Business Name */}
        <a href="#home" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-lg bg-rosewood flex items-center justify-center text-gold text-2xl font-serif font-bold transition-transform duration-300 group-hover:rotate-12">
            S
          </div>
          <div>
            <span className="block text-base sm:text-lg font-bold tracking-tight text-rosewood font-serif">
              SRI SARASWATI
            </span>
            <span className="block text-[9px] tracking-[0.2em] text-wood font-sans uppercase font-bold">
              VEENA WORKS
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold tracking-widest uppercase text-rosewood/80 hover:text-gold transition-colors duration-300 font-sans relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:height-[1px] after:bg-gold hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            id="nav-wa-btn"
            onClick={handleWhatsAppEnquiry}
            className="flex items-center space-x-2 border border-clay px-5 py-2 rounded-full font-sans text-xs font-semibold hover:bg-sand/40 text-rosewood transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </button>
          <button
            id="nav-call-btn"
            onClick={handleCallEnquiry}
            className="gold-gradient text-white px-6 py-2 rounded-full font-sans text-xs font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </button>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-rosewood hover:text-gold transition-colors duration-300 focus:outline-none"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-ivory border-b border-clay overflow-hidden shadow-lg"
          >
            <div className="px-6 py-8 flex flex-col space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();

                    const target = document.querySelector(link.href);

                    setIsMobileMenuOpen(false);

                    setTimeout(() => {
                      target?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }, 300); // Wait for menu close animation
                  }}
                  className="text-base font-bold text-rosewood hover:text-gold transition-colors duration-300 py-1"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-6 border-t border-clay/50 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <button
                  id="mobile-nav-call-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleCallEnquiry();
                  }}
                  className="flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-rosewood text-white text-sm font-semibold uppercase tracking-wider hover:bg-rosewood/90 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </button>
                <button
                  id="mobile-nav-wa-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleWhatsAppEnquiry();
                  }}
                  className="flex items-center justify-center space-x-2 px-6 py-3 rounded-full border border-clay text-rosewood text-sm font-semibold uppercase tracking-wider hover:bg-sand/30 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
