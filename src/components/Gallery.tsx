import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_ITEMS, GalleryItem } from "../data";
import { Maximize2, X, ChevronRight, MessageCircle } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const handleWhatsAppGallery = (title: string) => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      `Namaste, I saw your beautiful gallery photo of "${title}" and would like to receive similar visual styles or purchase details.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="gallery" className="py-24 bg-sand/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-wood font-sans">
            Visual Heritage
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-rosewood font-serif italic">
            Our Workshop & Art Gallery
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto rounded-full" />
          <p className="text-charcoal/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
            Take a look inside our workspace and classical archives, highlighting fine hand carving, varnishing, and premium stage deliveries.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-3xl overflow-hidden border-[8px] border-white hero-shadow relative cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              {/* Image with zoom effect */}
              <div className="relative h-80 w-full overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rosewood/90 via-rosewood/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
              </div>

              {/* Text metadata overlaid on normal layout to ensure constant visibility, shifting up on hover */}
              <div className="p-5 flex justify-between items-center bg-white group-hover:bg-sand/30 transition-colors duration-300 border-t border-clay/40">
                <div className="text-left">
                  <span className="text-[10px] uppercase tracking-widest text-wood font-bold">
                    {item.category}
                  </span>
                  <h4 className="text-base font-serif font-bold text-rosewood mt-0.5">
                    {item.title}
                  </h4>
                </div>
                <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-rosewood transition-all duration-300">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Photo Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rosewood/95 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-ivory border border-gold/30 rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                id="close-gallery-lightbox"
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-rosewood/80 border border-gold/30 text-gold hover:bg-gold hover:text-rosewood transition-colors duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col">
                <div className="relative h-[320px] sm:h-[450px] w-full bg-black/40">
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-4 text-left border-t border-clay/60 bg-ivory">
                  <div className="flex justify-between items-start gap-4 flex-col sm:flex-row sm:items-center">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-wood font-bold">
                        {selectedImage.category}
                      </span>
                      <h3 className="text-2xl font-serif font-bold text-rosewood mt-1">
                        {selectedImage.title}
                      </h3>
                    </div>
                    <button
                      id="gallery-enquire-btn"
                      onClick={() => handleWhatsAppGallery(selectedImage.title)}
                      className="wood-texture shrink-0 flex items-center space-x-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-white shadow-md hover:opacity-90 transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-gold" />
                      <span>Enquire on WhatsApp</span>
                    </button>
                  </div>
                  <p className="text-charcoal/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
                    This visual depicts an authentic milestone in our family-owned Tanjavur workshop. Every material, joint alignment, and decorative pattern is curated according to strict temple sculpture standards to preserve Carnatic heritage.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
