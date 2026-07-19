import React, { useState } from "react";
import { motion } from "motion/react";
import { CRAFT_STEPS } from "../data";
import { ChevronRight, ArrowRight, ShieldCheck, Sparkles, Sliders } from "lucide-react";

export default function Craftsmanship() {
  const [activeStep, setActiveStep] = useState(0);

  const handleWhatsAppStep = (title: string) => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      `Namaste, I am interested in learning more about your "${title}" process and would like to order a custom Veena.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="craftsmanship" className="py-24 bg-ivory relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-wood font-sans">
            The Alchemy of Sound
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-rosewood font-serif italic leading-tight">
            The 8-Stage Sacred Craftsmanship Process
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto rounded-full" />
          <p className="text-charcoal/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
            Each Saraswati Veena undergoes a meticulous multi-month handcrafting journey, matching biological science with classical acoustics.
          </p>
        </div>

        {/* Timeline Interaction Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Vertical Step Indicators */}
          <div className="lg:col-span-5 space-y-3">
            {CRAFT_STEPS.map((stepData, idx) => (
              <button
                key={stepData.step}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                  activeStep === idx
                    ? "wood-texture text-white border-rosewood shadow-lg"
                    : "bg-white text-charcoal border-clay/50 hover:bg-sand/30 hover:border-wood/30"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <span
                    className={`text-lg font-bold font-serif ${
                      activeStep === idx ? "text-gold" : "text-wood"
                    }`}
                  >
                    {stepData.step}
                  </span>
                  <div>
                    <span className="block font-serif font-bold text-sm sm:text-base">
                      {stepData.title}
                    </span>
                    <span
                      className={`text-[10px] tracking-widest uppercase font-bold ${
                        activeStep === idx ? "text-gold" : "text-charcoal/40"
                      }`}
                    >
                      Stage {idx + 1} of 8
                    </span>
                  </div>
                </div>
                <ChevronRight
                  className={`w-5 h-5 transition-transform duration-300 ${
                    activeStep === idx ? "text-gold translate-x-1" : "text-charcoal/30 group-hover:text-wood"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Right Column: Detailed Display of Active Step */}
          <div className="lg:col-span-7 bg-white border-[8px] border-white hero-shadow rounded-3xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between h-full min-h-[480px] relative">
            <div className="absolute top-0 right-0 p-8 opacity-[0.05] pointer-events-none">
              <span className="text-9xl font-serif font-bold text-rosewood">
                {CRAFT_STEPS[activeStep].step}
              </span>
            </div>

            <div className="space-y-6 relative z-10">
              {/* Image Preview of Crafts Stage */}
              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden border border-clay/30 shadow-md">
                <img
                  src={CRAFT_STEPS[activeStep].image}
                  alt={CRAFT_STEPS[activeStep].title}
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rosewood/40 to-transparent" />
                <span className="absolute bottom-4 left-4 bg-gold text-rosewood text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                  Step {CRAFT_STEPS[activeStep].step} Live View
                </span>
              </div>

              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-wood">
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span>Verified Traditional Protocol</span>
                </div>
                <h3 className="text-2xl font-bold text-rosewood font-serif">
                  {CRAFT_STEPS[activeStep].title}
                </h3>
                <p className="text-charcoal/80 text-sm leading-relaxed font-sans font-light">
                  {CRAFT_STEPS[activeStep].description}
                </p>
              </div>
            </div>

            {/* Micro Specifications / Action footer */}
            <div className="mt-8 pt-6 border-t border-clay/50 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-forest animate-pulse" />
                <span className="text-xs text-charcoal/70 font-semibold font-sans font-light">
                  Completed in our Tanjavur workshop style
                </span>
              </div>
              <button
                id={`craft-wa-${CRAFT_STEPS[activeStep].step}`}
                onClick={() => handleWhatsAppStep(CRAFT_STEPS[activeStep].title)}
                className="wood-texture flex items-center space-x-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-white shadow-md hover:opacity-90 transition-all cursor-pointer"
              >
                <span>Inquire About Customization</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
