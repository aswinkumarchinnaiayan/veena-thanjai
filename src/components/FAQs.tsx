import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, MessageCircle, Info } from "lucide-react";
import { FAQS } from "../data";

export default function FAQs() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const handleWhatsAppFAQ = () => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      "Namaste, I have some specific questions about your handcrafted Saraswati Veenas."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="faqs" className="py-24 bg-sand/30 relative">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-wood font-sans">
            Common Inquiries
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-rosewood font-serif italic leading-tight">
            Frequently Answered Questions
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto rounded-full" />
          <p className="text-charcoal/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
            Everything you need to know about purchasing, maintaining, or customizing your Saraswati Veena.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white border-[6px] border-white hero-shadow rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  id={`faq-btn-${idx}`}
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-serif font-bold text-base sm:text-lg text-rosewood hover:text-wood transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="flex items-center space-x-3">
                    <HelpCircle className="w-5 h-5 text-gold shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-wood shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-clay/40 bg-sand/10 overflow-hidden"
                    >
                      <div className="p-6 sm:p-8 text-charcoal/80 text-xs sm:text-sm leading-relaxed font-sans font-light text-left space-y-2">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Call to action footer */}
        <div className="mt-12 text-center space-y-4">
          <p className="text-xs text-charcoal/70 font-sans font-light">
            Still have questions about wood density, shipping rates, or tone testing?
          </p>
          <button
            id="faq-wa-btn"
            onClick={handleWhatsAppFAQ}
            className="wood-texture inline-flex items-center space-x-2 px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest text-white shadow-md hover:opacity-90 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-gold" />
            <span>Chat Directly with our Luthier</span>
          </button>
        </div>
      </div>
    </section>
  );
}
