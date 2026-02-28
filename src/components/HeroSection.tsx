import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface HeroProps {
  onCtaClick: () => void;
}

const HeroSection = ({ onCtaClick }: HeroProps) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundImage: "url('/images/hero-bg.webp')", backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 hero-bg opacity-70" />

      {/* Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-purple-glow"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm text-purple-glow border border-accent/30 px-4 py-1.5 rounded-full text-sm mb-8">
            <Sparkles size={14} />
            Free Personalized Numerology Report
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Unlock the Hidden Power of{" "}
            <span className="text-purple-glow">Your Numbers</span>
          </h1>

          <p className="text-primary-foreground/75 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Receive your Free Personalized Numerology Report and discover insights
            about your life path, strengths, and future opportunities.
          </p>

          <motion.button
            onClick={onCtaClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="bg-accent text-accent-foreground px-8 py-4 rounded-xl text-lg font-bold shadow-lg glow-purple hover:opacity-95 transition-all"
          >
            Get My Free Numerology Report
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
