import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, Volume2, VolumeX, Sparkles, X, Star } from "lucide-react";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize a beautiful, serene Carnatic instrumental piece
  useEffect(() => {
    // Royalty free high-quality sitar/veena-like tranquil acoustic music loop
    audioRef.current = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3");
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((err) => {
        console.log("Audio play blocked by browser, user interaction required first.", err);
      });
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="sound-demo" className="relative py-32 overflow-hidden bg-rosewood flex items-center justify-center">
      {/* Cinematic backplate image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1599839617811-2e62243d4c35?auto=format&fit=crop&q=80&w=1920"
          alt="Musician playing traditional stringed instrument"
          className="w-full h-full object-cover opacity-35 transition-transform duration-10000 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-rosewood via-rosewood/70 to-rosewood" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-rosewood/30 to-rosewood-dark" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center z-10 space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 text-gold text-xs font-bold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Divine Resonance (Nada Svara)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ivory font-serif italic leading-tight">
            Hear the Unmatched Resonance of Seasoned Jackwood
          </h2>
          <p className="text-clay/80 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed font-light">
            Our Veenas deliver a deep, spiritual resonance that swells gracefully and lingers. Click below to listen to a live acoustic demonstration or watch our master builders at work.
          </p>
        </div>

        {/* Cinematic Dual Actions Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
          {/* Action 1: Play Audio (Acoustic Sound demonstration) */}
          <button
            id="audio-demo-toggle"
            onClick={toggleAudio}
            className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-sans font-bold uppercase text-xs tracking-widest transition-all duration-300 shadow-xl cursor-pointer ${
              isPlaying
                ? "bg-gold text-rosewood scale-105 shadow-gold/10"
                : "bg-white text-rosewood hover:bg-gold/90 hover:scale-105"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4.5 h-4.5 animate-pulse" />
                <span>Pause Divine Nada</span>
              </>
            ) : (
              <>
                <Play className="w-4.5 h-4.5 fill-rosewood" />
                <span>Listen to Acoustic Sound</span>
              </>
            )}
          </button>

          {/* Action 2: Watch Documentary */}
          <button
            id="video-modal-toggle"
            onClick={() => setShowVideoModal(true)}
            className="flex items-center space-x-3 px-8 py-4 rounded-xl border border-clay/30 hover:border-gold hover:bg-gold/10 text-xs font-bold uppercase tracking-widest text-ivory transition-all duration-300 cursor-pointer"
          >
            <Play className="w-4.5 h-4.5 text-gold fill-gold/10" />
            <span>Watch Our Craftsmanship</span>
          </button>
        </div>

        {/* Ambient Moving Equalizer Visualizer (Visible only when audio is playing) */}
        <div className="h-16 flex items-end justify-center space-x-1.5 max-w-xs mx-auto pt-6">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className={`w-1 rounded-t-full bg-gold transition-all duration-300 ${
                isPlaying ? "animate-bounce" : "opacity-30 h-3"
              }`}
              style={{
                height: isPlaying ? `${Math.floor(Math.random() * 45) + 12}px` : "12px",
                animationDelay: `${i * 80}ms`,
                animationDuration: `${700 + (i % 3) * 150}ms`,
              }}
            />
          ))}
        </div>

        {/* Quick volume widget */}
        {isPlaying && (
          <div className="inline-flex items-center space-x-2 bg-rosewood/90 border border-gold/15 px-4 py-2 rounded-full shadow-lg text-xs text-gold">
            <button id="audio-mute-toggle" onClick={toggleMute} className="focus:outline-none">
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <span className="font-mono text-[10px] tracking-wider uppercase">
              {isMuted ? "Audio Muted" : "Playing serenade loop"}
            </span>
          </div>
        )}
      </div>

      {/* Cinematic Documentary Video Modal */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rosewood/95 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-rosewood-dark border border-gold/30 rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl relative"
            >
              <button
                id="close-video-modal"
                onClick={() => setShowVideoModal(false)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-rosewood/80 border border-gold/30 text-gold hover:bg-gold hover:text-rosewood transition-colors duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 sm:p-8 space-y-4 text-left">
                <div className="flex items-center space-x-2 text-gold text-xs font-bold tracking-widest uppercase">
                  <Star className="w-3.5 h-3.5 fill-gold" />
                  <span>Exclusive Workshop Access</span>
                </div>
                <h3 className="text-2xl font-bold font-serif text-ivory">
                  Sri Saraswati Luthier Documentary
                </h3>
                <p className="text-clay/80 text-xs font-sans font-light">
                  Witness how our master builders handcraft Saraswati Veenas, from selected seasoned jackwood logs to microtone tuning by Tanjavur veterans.
                </p>

                {/* Simulated high quality player window (since real-world is premium) */}
                <div className="relative rounded-2xl overflow-hidden bg-black/80 border border-gold/15 aspect-video flex flex-col items-center justify-center text-center p-6 group">
                  <img
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800"
                    className="absolute inset-0 w-full h-full object-cover opacity-45 blur-[2px]"
                    alt="Workshop performance"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-rosewood/70" />
                  
                  {/* Rotating elegant mandala vector background */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-gold/15 border border-gold/50 flex items-center justify-center mb-4 shadow-xl">
                    <Play className="w-8 h-8 text-gold fill-gold" />
                  </div>
                  <h4 className="relative z-10 text-lg font-serif text-ivory font-bold">
                    Play Video Demonstration
                  </h4>
                  <p className="relative z-10 text-xs text-clay/70 max-w-sm mt-1">
                    Connect on WhatsApp for private high-fidelity video reviews of our current inventory.
                  </p>
                  
                  <button
                    id="video-modal-enquire-btn"
                    onClick={() => {
                      setShowVideoModal(false);
                      const phoneNumber = "919876543210";
                      const message = encodeURIComponent(
                        "Namaste, I would like to receive high-definition video recordings and sound demonstrations of your handcrafted Veenas."
                      );
                      window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
                    }}
                    className="relative z-10 mt-6 px-6 py-2.5 rounded-full bg-gold text-rosewood text-xs font-bold uppercase tracking-wider shadow-lg hover:bg-gold/90 transition-transform duration-300 hover:scale-105"
                  >
                    Request Live Demo on WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
