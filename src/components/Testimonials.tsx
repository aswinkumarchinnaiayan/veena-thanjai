import React from "react";
import { Star, Quote, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-wood font-sans">
            Patron Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-rosewood font-serif italic leading-tight">
            Endorsed by Virtuosos & Academies
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto rounded-full" />
          <p className="text-charcoal/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
            Read authentic reviews from Carnatic professionals, cultural institution trustees, and international buyers who rely on our handcrafted Saraswati Veenas.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white border-[8px] border-white hero-shadow p-8 rounded-3xl flex flex-col justify-between space-y-6 relative group transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute right-8 top-8 opacity-10 text-rosewood group-hover:text-gold transition-colors duration-300">
                <Quote className="w-12 h-12" />
              </div>

              {/* Star Rating & Review Text */}
              <div className="space-y-4 text-left">
                <div className="flex items-center space-x-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed font-sans italic font-light">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Profile Details */}
              <div className="flex items-center space-x-4 pt-4 border-t border-clay/50">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/40">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-rosewood font-serif">
                    {testimonial.name}
                  </h4>
                  <span className="text-[10px] tracking-widest text-wood font-bold block uppercase mt-0.5">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
