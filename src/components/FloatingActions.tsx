import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleWhatsAppFloat = () => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      "Namaste, I am browsing your Saraswati Veena Works website and would like to ask a question."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const handleCallFloat = () => {
    window.location.href = "tel:+919876543210";
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center space-y-3 pointer-events-none">
      {/* Scroll to Top button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            id="float-back-to-top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleScrollToTop}
            className="pointer-events-auto p-3.5 rounded-full bg-rosewood text-gold border border-gold/30 shadow-2xl hover:bg-gold hover:text-rosewood transition-all duration-300"
            title="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Call Button */}
      <button
        id="float-call"
        onClick={handleCallFloat}
        className="pointer-events-auto p-4 rounded-full bg-ivory text-rosewood border border-clay shadow-2xl hover:border-gold hover:text-gold transition-all duration-300 flex items-center justify-center"
        title="Call Master builder"
      >
        <Phone className="w-5 h-5 text-wood" />
      </button>

      {/* Floating WhatsApp Button */}
      <button
        id="float-whatsapp"
        onClick={handleWhatsAppFloat}
        className="pointer-events-auto p-4 rounded-full bg-forest text-ivory border border-forest/50 shadow-2xl hover:bg-emerald-600 transition-all duration-300 flex items-center justify-center animate-bounce"
        style={{ animationDuration: "3s" }}
        title="WhatsApp Enquiry"
      >
        <MessageCircle className="w-6 h-6 text-white fill-white/10" />
      </button>
    </div>
  );
}
