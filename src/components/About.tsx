import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, ChevronRight, CheckCircle, MessageCircle, Heart, Users } from "lucide-react";
import Veena from "../assets/images/Veena.png";
import small_veena from "../assets/images/Saraswathi.jpg";
export default function About() {
  const [showStoryDetail, setShowStoryDetail] = useState(false);

  const handleWhatsAppStory = () => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      "Namaste, I read your heritage story and would like to learn more about visiting your workshop or buying a custom Veena."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="about" className="py-24 bg-ivory relative">
      {/* Background floral mandala graphic outline for premium Indian atmosphere */}
      <div className="absolute right-0 top-1/4 w-96 h-96 opacity-[0.02] pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-rosewood">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <path d="M50 0 A50 50 0 0 1 100 50 A50 50 0 0 1 50 100 A50 50 0 0 1 0 50 A50 50 0 0 1 50 0" stroke="currentColor" strokeWidth="0.2" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Premium Workshop Image with double golden frames */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-[24px] overflow-hidden border-[12px] border-white hero-shadow">
              <img
                src={Veena}
                alt="Acoustic wood selection and carving workshop"
                className="w-full h-[450px] object-cover transition-transform duration-1000 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rosewood/30 to-transparent" />
            </div>

            {/* Overlapping smaller image representing artisan handcraft */}
            <div className="absolute -bottom-8 -right-8 w-60 h-44 rounded-2xl overflow-hidden border-[8px] border-white hero-shadow z-20 hidden sm:block">
              <img
                src={small_veena}
                alt="Artisan polishing seasoned jackwood"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute top-6 left-6 z-20 wood-texture text-gold px-5 py-3 rounded-xl border border-gold/30 shadow-2xl flex items-center space-x-3">
              <Award className="w-6 h-6 text-gold" />
              <div>
                <span className="block text-xs uppercase tracking-widest text-white font-bold">Heritage Builder</span>
                <span className="block text-[10px] text-white/75">Est. 1996 in Tanjavur style</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Storytelling */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-wood">
                Our Story & Lineage
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rosewood font-serif italic leading-tight">
                Generations of Devoted Luthiers Preserving Sacred <span className="text-wood not-italic">Carnatic Frequency</span>
              </h2>
            </div>

            <div className="h-[2px] w-20 bg-gold rounded-full" />

            <div className="space-y-4 text-charcoal/80 text-sm sm:text-base leading-relaxed font-sans font-light">
              <p>
                At <strong>Sri Saraswati Veena Works</strong>, we believe that a Veena is not just an instrument, but a medium through which the divine cosmic sound (<em>Nada</em>) manifests. For generations, our family has hand-carved classical Saraswati Veenas using ancient methods laid down in music scriptures.
              </p>
              <p>
                Each instrument begins its journey in our dedicated wood seasoning vaults, where pure jackwood is cured for decades. Our master artisans, holding ancestral wisdom, chisel intricate carvings and calibrate every fret with absolute acoustic devotion.
              </p>
            </div>

            {/* Quick list of values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center space-x-2 text-sm text-charcoal/80">
                <CheckCircle className="w-4 h-4 text-forest" />
                <span>Ancestral Tanjavur blueprints</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-charcoal/80">
                <CheckCircle className="w-4 h-4 text-forest" />
                <span>Perfected fretboards using wax</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-charcoal/80">
                <CheckCircle className="w-4 h-4 text-forest" />
                <span>Endorsed by Carnatic maestros</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-charcoal/80">
                <CheckCircle className="w-4 h-4 text-forest" />
                <span>Ethically sourced cured wood</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6">
              <button
                id="about-more-btn"
                onClick={() => setShowStoryDetail(!showStoryDetail)}
                className="wood-texture text-white px-6 py-3.5 rounded-xl font-sans text-xs font-bold tracking-widest uppercase hover:opacity-90 transition-all flex items-center space-x-2 shadow-md"
              >
                <span>{showStoryDetail ? "Show Less" : "Read Full Story"}</span>
                <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${showStoryDetail ? "rotate-90" : ""}`} />
              </button>

              <button
                id="about-wa-btn"
                onClick={handleWhatsAppStory}
                className="border-b-2 border-gold text-rosewood font-sans text-xs font-bold tracking-widest uppercase py-3 hover:text-gold transition-colors flex items-center space-x-2"
              >
                <MessageCircle className="w-4 h-4 text-wood" />
                <span>Inquire About Workshop</span>
              </button>
            </div>

            {/* Collapsible deeper history */}
            <AnimatePresence>
              {showStoryDetail && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-sand/30 border border-clay/50 rounded-2xl p-6 space-y-4 text-sm text-charcoal/85 mt-6"
                >
                  <h4 className="font-serif-elegant font-bold text-rosewood text-lg flex items-center space-x-2">
                    <Users className="w-5 h-5 text-gold" />
                    <span>The Artisan Lineage & Sacred Wood Curing Process</span>
                  </h4>
                  <p>
                    Historically, Tanjavur is the capital of Veena manufacturing. We hold the pure lineage of the traditional single-piece wood carving (Ekanda). Unlike commercial makers who utilize machine sanders and chemical sealants, our work is done completely with manual files, stone rubbings, and custom-formulated spirit varnishes.
                  </p>
                  <p>
                    Every fret set contains precise copper-brass ratios to prevent buzzing, fixed on beeswax formulated in-house with charcoal charcoal-ash. The acoustic hollow of our Kudam (bowl) is thickness-tested using ancient acoustic tapping methods to balance low bass tones and high-frequency overtones.
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-wood font-semibold uppercase tracking-wider pt-2 border-t border-clay/40">
                    <Heart className="w-3.5 h-3.5 text-gold fill-gold" />
                    <span>Every instrument is consecrated with Saraswati Puja before leaving our doors.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
