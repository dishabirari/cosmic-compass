import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Eye, Compass } from "lucide-react";

const features = [
  { icon: Eye, title: "Personalized Insights", desc: "Every report is uniquely crafted based on your personal numbers — no generic content." },
  { icon: Shield, title: "Complete Confidentiality", desc: "Your data is handled with the utmost privacy and never shared with third parties." },
  { icon: Compass, title: "Practical Life Guidance", desc: "Actionable advice you can apply immediately to career, relationships, and growth." },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Ethical, Practical & <span className="text-gradient-purple">Empowering</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our numerology guidance focuses on empowerment — not fear-based predictions. We help you understand your unique blueprint and make informed life decisions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-8 text-center hover:shadow-lg hover:border-accent/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <f.icon className="text-primary" size={26} />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
