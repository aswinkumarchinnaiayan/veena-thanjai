import React from "react";
import {
  Hammer,
  Award,
  Trees,
  Music,
  ShieldCheck,
  Package,
  Sparkles,
  Heart,
  Scale,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Hammer className="w-6 h-6 text-gold" />,
      title: "100% Handmade",
      description: "Absolutely zero automated mass machinery. Every curve is carved by highly gifted physical luthiers.",
    },
    {
      icon: <Award className="w-6 h-6 text-gold" />,
      title: "Traditional Craftsmanship",
      description: "Adhering strictly to ancestral acoustic parameters and historic Tanjavur design manuals.",
    },
    {
      icon: <Trees className="w-6 h-6 text-gold" />,
      title: "Premium Seasoned Jackwood",
      description: "Ethically selected mature trees. Natural wood seasoning for decades achieves maximum resonant density.",
    },
    {
      icon: <Music className="w-6 h-6 text-gold" />,
      title: "Rich Spiritual Resonance",
      description: "Provides a deep, rich, and lingering baseline pitch (Nada) that commercial models fail to deliver.",
    },
    {
      icon: <Scale className="w-6 h-6 text-gold" />,
      title: "Perfect Intonation & Tuning",
      description: "Brass frets perfectly aligned on natural beeswax beds, meticulously checked by professional vocalists.",
    },
    {
      icon: <Package className="w-6 h-6 text-gold" />,
      title: "Safe Double-Vault Packing",
      description: "Shipped in thick, custom shock-absorbent flight cases lined with velvet, preventing any shipping impact.",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-gold" />,
      title: "Custom Bespoke Designs",
      description: "Tailor the length, fretboard alignment, and order custom carvings representing your artistic identity.",
    },
    {
      icon: <Heart className="w-6 h-6 text-gold" />,
      title: "Lifetime Artisan Guidance",
      description: "We remain your luthiers forever, providing support for retuning, rewaxing, and seasonal adjustments.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-rosewood relative overflow-hidden">
      {/* Aesthetic geometric elements to represent sonic alignment */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-wood/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Acoustic Sovereignty
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ivory font-serif italic leading-tight">
            Why Scholars & Virtuosos Choose Sri Saraswati
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto rounded-full" />
          <p className="text-clay/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
            Every Saraswati Veena we produce is handled as a sacred physical temple of sound. Our dedication to pure traditional methods ensures each piece remains a physical heirloom.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-[#4a2404]/50 border border-gold/20 hover:border-gold/60 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gold font-serif">
                  {feature.title}
                </h3>
                <p className="text-clay/85 text-xs font-sans leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
