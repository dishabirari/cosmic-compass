import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Building2, Heart, User } from "lucide-react";

const services = [
  { icon: FileText, title: "Detailed Numerology Report", desc: "A comprehensive analysis of your life path, expression, and soul urge numbers.", price: "Premium" },
  { icon: Building2, title: "Business Name Alignment", desc: "Ensure your business name resonates with the right numerological vibrations.", price: "Premium" },
  { icon: Heart, title: "Relationship Compatibility", desc: "Discover the numerological harmony between you and your partner.", price: "Premium" },
  { icon: User, title: "One-on-One Consultation", desc: "A personalized live session to deep-dive into your numbers and life questions.", price: "Premium" },
];

interface ServicesProps {
  onCtaClick: () => void;
}

const ServicesSection = ({ onCtaClick }: ServicesProps) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Premium <span className="text-gradient-purple">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Go deeper with our expert numerology consultation services.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-7 hover:shadow-lg hover:border-accent/30 transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <s.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{s.desc}</p>
              <button
                onClick={onCtaClick}
                className="bg-primary/10 text-primary font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors self-start"
              >
                Learn More
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
