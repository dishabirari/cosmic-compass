import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ClipboardList, Calculator, FileText } from "lucide-react";

const steps = [
  { icon: ClipboardList, step: "01", title: "Submit Your Details", desc: "Fill in your name, date of birth, and a few details about what guidance you seek." },
  { icon: Calculator, step: "02", title: "Numbers Are Analyzed", desc: "Your numerology chart is personally analyzed by our expert — no AI-generated fluff." },
  { icon: FileText, step: "03", title: "Receive Your Report", desc: "Get your detailed personalized report within 24–48 hours, straight to your inbox." },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="section-padding bg-secondary" ref={ref}>
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How It <span className="text-gradient-purple">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Three simple steps to unlock your numerology insights.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className="relative bg-card border border-border rounded-2xl p-8 text-center"
            >
              <span className="font-display text-5xl font-bold text-primary/10 absolute top-4 right-6">
                {s.step}
              </span>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <s.icon className="text-primary" size={26} />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
