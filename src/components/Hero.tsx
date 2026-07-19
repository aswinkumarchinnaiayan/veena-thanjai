import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Sparkles, MessageCircle, ArrowRight, ShieldCheck, Award, Star, Radio } from "lucide-react";
import Concert_Veena from "../assets/images/Concert_Veena.jpg";
export default function Hero() {
  const [years, setYears] = useState(0);
  const [customers, setCustomers] = useState(0);

  // Counter animations on load
  useEffect(() => {
    const yearsInterval = setInterval(() => {
      setYears((prev) => {
        if (prev >= 30) {
          clearInterval(yearsInterval);
          return 30;
        }
        return prev + 1;
      });
    }, 40);

    const customersInterval = setInterval(() => {
      setCustomers((prev) => {
        if (prev >= 5000) {
          clearInterval(customersInterval);
          return 5000;
        }
        return prev + 150;
      });
    }, 30);

    return () => {
      clearInterval(yearsInterval);
      clearInterval(customersInterval);
    };
  }, []);

  const handleWhatsAppEnquiry = () => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      "Namaste, I am interested in purchasing/inquiring about your handcrafted Saraswati Veenas. Please share more details."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-ivory"
    >
      {/* Immersive background using warm-polished wood styling and radial overlays simulating sunrise in a music studio */}
      <div className="absolute inset-0 z-0">
        <div className="absolute w-[120%] h-[120%] bg-gradient-to-tr from-sand/40 to-transparent rounded-full -right-20 blur-3xl opacity-50" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl z-10 animate-pulse duration-10000" />
      </div>

      {/* Decorative Traditional Border Header Accent */}
      <div className="absolute top-24 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent z-20" />

      {/* Hero Content Grid */}
      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-20 w-full">
        {/* Left Side Content */}
        <div className="lg:col-span-7 text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 text-gold font-bold text-xs tracking-[0.2em] uppercase"
          >
            <span>★★★★★</span>
            <span className="text-wood">Trusted by Master Musicians</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-[4.5rem] font-bold tracking-tight text-rosewood font-serif leading-[1.05] italic"
          >
            Handcrafted <span className="text-wood not-italic">Veenas</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-wood to-gold not-italic">
              Preserving Musical Heritage
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-charcoal/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-light pr-12 font-sans"
          >
            Experience authentic Saraswati Veenas created by skilled artisans using premium seasoned jackwood. Every instrument is carefully carved, polished, and tuned to deliver rich classical resonance.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 pt-4"
          >
            <a
              href="#collection"
              className="wood-texture text-white px-8 py-4 rounded-xl font-sans text-xs font-bold tracking-widest uppercase hover:opacity-90 transition-all flex items-center space-x-2 shadow-lg"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              id="hero-wa-btn"
              onClick={handleWhatsAppEnquiry}
              className="border-b-2 border-gold text-rosewood font-sans text-xs font-bold tracking-widest uppercase py-4 hover:text-gold transition-colors flex items-center space-x-2"
            >
              <MessageCircle className="w-4.5 h-4.5" />
              <span>WhatsApp Enquiry</span>
            </button>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-wrap items-center gap-6 sm:gap-8 pt-8 mt-10 border-t border-clay/50"
          >
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold text-rosewood">{years}+</span>
              <span className="text-[10px] tracking-widest text-wood uppercase font-bold">Years Exp.</span>
            </div>
            <div className="stat-divider hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold text-rosewood">{customers.toLocaleString()}+</span>
              <span className="text-[10px] tracking-widest text-wood uppercase font-bold">Deliveries</span>
            </div>
            <div className="stat-divider hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold text-rosewood">100%</span>
              <span className="text-[10px] tracking-widest text-wood uppercase font-bold">Handmade</span>
            </div>
            <div className="stat-divider hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold text-rosewood">PAN India</span>
              <span className="text-[10px] tracking-widest text-wood uppercase font-bold">Safe Shipping</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side Image Showpiece */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          {/* Decorative glowing rings representing sound waves (Nada) */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-gold/10 animate-ping duration-3000" />
          <div className="absolute w-60 h-60 sm:w-80 sm:h-80 rounded-full border border-wood/10 opacity-50 animate-pulse" />

          {/* Sitar/Veena high fidelity instrument artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring", stiffness: 50 }}
            className="relative z-10 group w-full"
          >
            {/* Main Instrument Display Image */}
            <div className="relative rounded-[24px] overflow-hidden border-[12px] border-white hero-shadow bg-ivory max-w-sm sm:max-w-md mx-auto aspect-[3/4] sm:h-[550px] w-full">
              <img
                src={Concert_Veena}
                alt="Handcrafted Saraswati Veena details"
                className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-charcoal/10 mix-blend-multiply" />

              {/* Glowing float label */}
            </div>

            {/* Floating music decorative badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 bg-white text-rosewood px-4 py-2.5 rounded-xl shadow-md flex items-center space-x-2 border border-clay"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider font-sans text-rosewood">
                Acoustic Tone
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-2 -right-2 bg-gold text-white px-4 py-2.5 rounded-xl shadow-md flex items-center space-x-2 font-bold"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-xs uppercase tracking-wider font-sans text-white">
                Perfect Intonation
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
