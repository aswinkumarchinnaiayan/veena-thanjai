import React from "react";
import { Hammer, Trees, ShieldCheck, Heart, Sparkles, Headphones } from "lucide-react";

export default function TrustBar() {
  const trustFactors = [
    { icon: <Trees className="w-5 h-5 text-gold" />, label: "Premium Jackwood" },
    { icon: <Hammer className="w-5 h-5 text-gold" />, label: "Traditional Handmade" },
    { icon: <Sparkles className="w-5 h-5 text-gold" />, label: "Authentic Classical Tone" },
    { icon: <Heart className="w-5 h-5 text-gold" />, label: "Expert Craftsmanship" },
    { icon: <ShieldCheck className="w-5 h-5 text-gold" />, label: "Safe Global Delivery" },
    { icon: <Headphones className="w-5 h-5 text-gold" />, label: "Customer Support" },
  ];

  return (
    <div className="bg-[#FAF7F2] border-y border-clay/40 py-8 relative overflow-hidden">
      {/* Light decorative horizontal strip */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 items-center text-center">
          {trustFactors.map((factor, idx) => (
            <div
              key={factor.label}
              className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3 group"
            >
              <div className="p-2 rounded-xl bg-white border border-clay/30 hero-shadow transition-transform duration-300 group-hover:scale-110">
                {factor.icon}
              </div>
              <span className="text-[11px] font-bold tracking-[0.15em] text-charcoal uppercase font-sans">
                {factor.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
