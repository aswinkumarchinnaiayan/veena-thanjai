import React, { useState } from "react";
import { motion } from "motion/react";
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, Star, ShieldCheck } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    instrument: "Saraswati Veena (Ekanda)",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = "919876543210";
    const presetMessage = `Namaste, my name is ${formData.name}. I would like to enquire about the "${formData.instrument}". Here is my query: ${formData.message}. (Contact email: ${formData.email})`;
    const encodedMessage = encodeURIComponent(presetMessage);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  const handleDirectWhatsApp = () => {
    const phoneNumber = "919876543210";
    const message = encodeURIComponent(
      "Namaste, I am looking for a handcrafted Saraswati Veena. Please connect with me."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-ivory relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-wood font-sans">
            Enquire & Order
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-rosewood font-serif italic leading-tight">
            Begin Your Musical Journey
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto rounded-full" />
          <p className="text-charcoal/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
            Every instrument we build is tailored uniquely for you. Contact us directly via WhatsApp, Call, or submit the form below.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct info cards & map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address & Details Card */}
            <div className="bg-white border-[8px] border-white hero-shadow rounded-3xl p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold font-serif text-rosewood text-left">
                Sri Saraswati Veena Works
              </h3>

              <div className="space-y-4 text-left">
                <div className="flex items-start space-x-3 text-sm">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-rosewood">Workshop Address</span>
                    <span className="text-charcoal/80 font-sans font-light text-xs sm:text-sm">
                      14, South Main Street, Near Big Temple, Thanjavur, Tamil Nadu - 613009, India
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-sm">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-rosewood">Call Builder Directly</span>
                    <a href="tel:+919876543210" className="text-charcoal/80 font-sans font-light text-xs sm:text-sm hover:text-wood transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-sm">
                  <MessageCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-rosewood">WhatsApp Enquiries</span>
                    <button onClick={handleDirectWhatsApp} className="text-charcoal/80 font-sans font-light text-xs sm:text-sm hover:text-wood transition-colors text-left cursor-pointer">
                      +91 98765 43210 (Fast Response)
                    </button>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-sm">
                  <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-rosewood">Email Support</span>
                    <a href="mailto:enquiry@saraswativeenaworks.com" className="text-charcoal/80 font-sans font-light text-xs sm:text-sm hover:text-wood transition-colors">
                      enquiry@saraswativeenaworks.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-sm">
                  <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-rosewood">Workshop Hours</span>
                    <span className="text-charcoal/80 font-sans font-light text-xs sm:text-sm">
                      Monday - Saturday: 9:00 AM - 7:00 PM <br />
                      Sunday: 10:00 AM - 2:00 PM (By Appointment Only)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map Frame */}
            <div className="rounded-3xl overflow-hidden border-[8px] border-white hero-shadow h-64 relative">
              <iframe
                title="Sri Saraswati Veena Works Thanjavur Workshop Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.1171780447155!2d79.135069!3d10.801648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab8be3fa55555%3A0x8f8c47b59e7825d!2sBrihadeeswara%20Temple%20Thanjavur!5e0!3m2!1sen!2sin!4v1652000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Premium Inquiry Form */}
          <div className="lg:col-span-7 bg-white border-[8px] border-white hero-shadow rounded-3xl p-6 sm:p-10 text-left">
            <div className="space-y-4 mb-8">
              <h3 className="text-2xl font-bold font-serif text-rosewood">
                Send a Bespoke Enquiry
              </h3>
              <p className="text-charcoal/80 text-xs sm:text-sm font-sans leading-relaxed font-light">
                Fill out the secure design form below. Your specifications will be packed and securely directed to our master craftsman on WhatsApp to begin discussions.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="name" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-charcoal/80 font-sans">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="E.g., Dr. Ravindran"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-ivory border border-clay/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:border-wood focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5 text-left">
                  <label htmlFor="email" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-charcoal/80 font-sans">
                    Email Address *
                  </label>
                  <input
                    type="type"
                    id="email"
                    name="email"
                    required
                    placeholder="E.g., ravi@domain.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-ivory border border-clay/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:border-wood focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="instrument" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-charcoal/80 font-sans">
                  Select Veena Model of Interest
                </label>
                <div className="relative">
                  <select
                    id="instrument"
                    name="instrument"
                    value={formData.instrument}
                    onChange={handleInputChange}
                    className="w-full bg-ivory border border-clay/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:border-wood focus:outline-none transition-colors cursor-pointer appearance-none"
                  >
                    <option>Saraswati Veena (Ekanda)</option>
                    <option>Student Veena</option>
                    <option>Professional Concert Veena</option>
                    <option>Custom Handmade Veena</option>
                    <option>Decorative Veena</option>
                    <option>Temple Veena</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40">
                    ▼
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="message" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-charcoal/80 font-sans">
                  Describe Your Preferences (Size, Tone depth, Engraving) *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell our builders about your height, experience level, specific wood density requirements, custom flight case preferences, or special carvings..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-ivory border border-clay/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:border-wood focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                id="contact-form-submit"
                className="wood-texture w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl text-white text-xs font-bold uppercase tracking-widest shadow-md hover:opacity-90 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-gold" />
                <span>Submit & Direct to WhatsApp</span>
              </button>

              <div className="flex items-center justify-center space-x-2 text-[10px] text-charcoal/50 uppercase tracking-widest pt-3 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-forest" />
                <span>No Payment Required • Direct Heritage Collaboration</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
