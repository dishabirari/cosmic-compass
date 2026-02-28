import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, DollarSign, Heart, TrendingDown, HelpCircle } from "lucide-react";

const problems = [
  { icon: Briefcase, label: "Career confusion" },
  { icon: DollarSign, label: "Financial instability" },
  { icon: Heart, label: "Relationship challenges" },
  { icon: TrendingDown, label: "Business struggles" },
  { icon: HelpCircle, label: "Feeling stuck or directionless" },
];

const ProblemSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-secondary" ref={ref}>
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Are You Searching for <span className="text-gradient-purple">Clarity in Life?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            Many people face these challenges daily without realizing the answers may already be within them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {problems.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-3 bg-card rounded-xl p-5 shadow-sm border border-border"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <p.icon className="text-primary" size={20} />
              </div>
              <span className="text-foreground font-medium text-left">{p.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-xl font-display font-semibold text-gradient-purple"
        >
          "Your numbers may already hold the answers."
        </motion.p>
      </div>
    </section>
  );
};

export default ProblemSection;
