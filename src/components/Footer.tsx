import React from "react";
import { Music, ArrowUp, Send, Facebook, Instagram, Youtube, Heart } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleWhatsAppSocial = (platform: string) => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      `Namaste, I am visiting your Sri Saraswati Veena Works website and would like to stay updated with your classical music works.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <footer className="bg-rosewood text-clay/90 pt-16 pb-12 relative overflow-hidden border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        {/* Brand Column */}
        <div className="space-y-4 text-left">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center">
              <Music className="w-5 h-5 text-gold" />
            </div>
            <div>
              <span className="block text-lg font-bold tracking-wider text-ivory font-serif">
                Sri Saraswati
              </span>
              <span className="block text-[10px] tracking-[0.15em] text-gold font-sans uppercase">
                Veena Works
              </span>
            </div>
          </div>
          <p className="text-xs text-clay/70 leading-relaxed font-sans font-light pt-2">
            Preserving classical Indian acoustic legacy since generations in Thanjavur. Every single instrument is hand-carved out of seasoned Jackwood with absolute spiritual devotion.
          </p>

          {/* Social Icons */}
          <div className="flex items-center space-x-3 pt-3">
            <button
              onClick={() => handleWhatsAppSocial("Facebook")}
              className="w-8 h-8 rounded-lg border border-clay/25 hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
            >
              <Facebook className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleWhatsAppSocial("Instagram")}
              className="w-8 h-8 rounded-lg border border-clay/25 hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleWhatsAppSocial("YouTube")}
              className="w-8 h-8 rounded-lg border border-clay/25 hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
            >
              <Youtube className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4 text-left">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold font-sans">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs font-sans font-light">
            <li>
              <a href="#home" className="hover:text-gold transition-colors block">
                Home / Studio
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-gold transition-colors block">
                Our Story & Lineage
              </a>
            </li>
            <li>
              <a href="#craftsmanship" className="hover:text-gold transition-colors block">
                The 8-Stage Process
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-gold transition-colors block">
                Workshop Gallery
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-gold transition-colors block">
                Patron Reviews
              </a>
            </li>
            <li>
              <a href="#faqs" className="hover:text-gold transition-colors block">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Collections Column */}
        <div className="space-y-4 text-left">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold font-sans">
            The Collections
          </h4>
          <ul className="space-y-2 text-xs font-sans font-light">
            <li>
              <a href="#collection" className="hover:text-gold transition-colors block">
                Saraswati Veena (Ekanda)
              </a>
            </li>
            <li>
              <a href="#collection" className="hover:text-gold transition-colors block">
                Student Veena
              </a>
            </li>
            <li>
              <a href="#collection" className="hover:text-gold transition-colors block">
                Professional Concert Veena
              </a>
            </li>
            <li>
              <a href="#collection" className="hover:text-gold transition-colors block">
                Custom Handmade Veena
              </a>
            </li>
            <li>
              <a href="#collection" className="hover:text-gold transition-colors block">
                Decorative Veena
              </a>
            </li>
            <li>
              <a href="#collection" className="hover:text-gold transition-colors block">
                Temple Veena
              </a>
            </li>
          </ul>
        </div>

        {/* Contacts column */}
        <div className="space-y-4 text-left">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold font-sans">
            The Workshop
          </h4>
          <p className="text-xs text-clay/70 leading-relaxed font-sans font-light">
            14, South Main Street, near Brihadeeswara Big Temple, Thanjavur, Tamil Nadu - 613009, India
          </p>
          <div className="pt-2 text-xs font-mono text-gold space-y-1">
            <span className="block">Tel: +91 98765 43210</span>
            <span className="block">Email: enquiry@saraswativeenaworks.com</span>
          </div>
        </div>
      </div>

      {/* Sub Footer with copyrights and dynamic top arrow */}
      <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between text-xs text-clay/50 relative z-10 gap-4">
        <p className="font-sans font-light text-center sm:text-left">
          &copy; {new Date().getFullYear()} Sri Saraswati Veena Works. All Rights Reserved. Crafted with devotion for Carnatic Classical Music.
        </p>
        <button
          id="back-to-top-btn"
          onClick={scrollToTop}
          className="flex items-center space-x-2 px-5 py-2 rounded-xl border border-clay/25 hover:border-gold hover:text-gold text-[10px] font-bold uppercase tracking-[0.15em] transition-all duration-300 focus:outline-none cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
