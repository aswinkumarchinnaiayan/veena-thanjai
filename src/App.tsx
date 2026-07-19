import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import About from "./components/About";
import Collection from "./components/Collection";
import WhyChooseUs from "./components/WhyChooseUs";
import Craftsmanship from "./components/Craftsmanship";
import VideoSection from "./components/VideoSection";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import FAQs from "./components/FAQs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ivory text-charcoal font-sans antialiased overflow-x-hidden selection:bg-gold selection:text-rosewood">
      {/* 1. Header Navigation Bar */}
      <Navbar />

      {/* 2. Main Hero Showcase Section */}
      <Hero />

      {/* 3. Trust badges & alignment ribbon */}
      <TrustBar />

      {/* 4. Heritage and Storytelling (Generations of artisans) */}
      <About />

      {/* 5. Interactive Masterpieces Catalog & custom commissions */}
      <Collection />

      {/* 6. High-end value propositions */}
      <WhyChooseUs />

      {/* 7. Craftsmanship process timeline details */}
      <Craftsmanship />

      {/* 8. Cinematic Video and Real-time Sound Player section */}
      <VideoSection />

      {/* 9. High resolution photo gallery layout */}
      <Gallery />

      {/* 10. Reviews from musicians and music tutors */}
      <Testimonials />

      {/* 11. FAQ Accordion panel */}
      <FAQs />

      {/* 12. Location, Address, Hours and bespoke Enquiry form */}
      <Contact />

      {/* 13. Brand credits and copyright indicators */}
      <Footer />

      {/* 14. Responsive persistent call and messaging drawers */}
      <FloatingActions />
    </div>
  );
}
