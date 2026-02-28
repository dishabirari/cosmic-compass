import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const benefits = [
  "Gain clarity in decision-making",
  "Understand your strengths and challenges",
  "Align with favorable opportunities",
  "Improve career and relationship awareness",
  "Make confident life choices",
];

interface BenefitsProps {
  onCtaClick: () => void;
}

const BenefitsSection = ({ onCtaClick }: BenefitsProps) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="benefits" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Get Your <span className="text-gradient-purple">Numerology Report?</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {benefits.map((b, i) => (
            <motion.div
              key={b}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-3 bg-card border border-border rounded-xl p-5"
            >
              <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                <Check className="text-accent" size={16} />
              </div>
              <span className="text-foreground font-medium">{b}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <motion.button
            onClick={onCtaClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-bold hover:opacity-90 transition-all"
          >
            Get My Free Report Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;
