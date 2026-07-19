import React, { useState } from "react";
import { motion } from "motion/react";
import { PRODUCTS, VeenaProduct } from "../data";
import { MessageCircle, Info, Sparkles, Star, ChevronRight } from "lucide-react";

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState<"all" | "concert" | "student" | "special">("all");

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "concert") {
      return product.id === "saraswati-veena" || product.id === "professional-concert-veena";
    }
    if (activeFilter === "student") {
      return product.id === "student-veena";
    }
    if (activeFilter === "special") {
      return product.id === "custom-handmade-veena" || product.id === "decorative-veena" || product.id === "temple-veena";
    }
    return true;
  });

  const handleWhatsAppProduct = (productName: string) => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      `Namaste, I am interested in inquiring about the "${productName}" from Sri Saraswati Veena Works. Please share pricing and photos.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="collection" className="py-24 bg-sand/30 relative">
      {/* Ornamental frame borders */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-wood">
            The Masterpieces
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-rosewood font-serif italic">
            Our Handcrafted Legacy Collection
          </h2>
          <div className="h-[2px] w-24 bg-gold mx-auto rounded-full" />
          <p className="text-charcoal/80 text-sm sm:text-base font-sans font-light">
            Every Saraswati Veena is tailored to match the specific touch, finger-length, and musical caliber of the musician. Explore our range or order a custom instrument.
          </p>

          {/* Premium Filter Controls */}
          <div className="flex flex-wrap justify-center gap-3 pt-6">
            {[
              { id: "all", label: "All Masterpieces" },
              { id: "concert", label: "Senior Concert Models" },
              { id: "student", label: "Student & Academy" },
              { id: "special", label: "Bespoke & Temple Veenas" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeFilter === tab.id
                    ? "bg-rosewood text-gold border border-gold/40 shadow-md"
                    : "bg-white text-charcoal/70 border border-clay hover:border-wood/40 hover:text-rosewood"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border-[8px] border-white hero-shadow rounded-3xl overflow-hidden flex flex-col group relative transition-transform duration-300 hover:-translate-y-1.5"
            >
              {/* Premium image container with Hover Zoom */}
              <div className="relative h-72 w-full overflow-hidden rounded-2xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rosewood/60 via-transparent to-transparent" />
                
                {/* Visual Label overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-15">
                  <span className="px-3 py-1 rounded-full bg-gold text-rosewood text-[9px] font-bold uppercase tracking-widest flex items-center space-x-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Traditional</span>
                  </span>
                  <span className="text-[10px] text-white font-semibold uppercase tracking-wider bg-rosewood/60 px-2 py-0.5 rounded">
                    {product.suitableFor}
                  </span>
                </div>
              </div>

              {/* Card Specs and Description */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-rosewood font-serif group-hover:text-wood transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-charcoal/75 leading-relaxed font-sans italic line-clamp-2">
                    "{product.description}"
                  </p>

                  <div className="pt-3 border-t border-clay/50 space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-charcoal/50 uppercase tracking-widest font-sans font-bold">WOOD SPEC:</span>
                      <span className="text-charcoal/90 font-semibold font-sans">{product.woodType}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-charcoal/50 uppercase tracking-widest font-sans font-bold">TRADITIONAL FINISH:</span>
                      <span className="text-charcoal/90 font-semibold font-sans text-right max-w-[160px] truncate">{product.finish}</span>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Enquiry Button */}
                <button
                  id={`enquire-${product.id}`}
                  onClick={() => handleWhatsAppProduct(product.name)}
                  className="wood-texture w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-white text-xs font-bold uppercase tracking-widest shadow-md hover:opacity-90 transition-all duration-300 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-gold" />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Enquiry Promo Banner */}
        <div className="mt-16 bg-rosewood border border-gold/20 rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-3 text-left relative z-10 max-w-xl">
            <div className="inline-flex items-center space-x-1 text-gold text-xs font-bold tracking-[0.2em] uppercase">
              <span>Maestro Customized Blueprints</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-ivory font-serif italic">
              Have Specific Tone & Visual Customizations?
            </h3>
            <p className="text-clay/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
              Our builders can tailor-carve specific dimensions, adjust wood densities, engrave personalized mantras, or replicate historic temple designs according to your style.
            </p>
          </div>
          <button
            id="collection-custom-btn"
            onClick={() => handleWhatsAppProduct("Bespoke Custom Hand-carved Veena")}
            className="gold-gradient text-white relative z-10 shrink-0 flex items-center space-x-2 px-8 py-4 rounded-xl font-sans text-xs font-bold tracking-widest uppercase shadow-lg hover:shadow-xl transition-all"
          >
            <MessageCircle className="w-4 h-4 text-white" />
            <span>Customize My Veena</span>
          </button>
        </div>
      </div>
    </section>
  );
}
