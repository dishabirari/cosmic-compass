import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { name: "Priya S.", text: "The numerology report was incredibly accurate. It helped me understand why certain patterns kept repeating in my career. Highly recommended!", rating: 5 },
  { name: "Rahul M.", text: "I was skeptical at first, but the insights about my life path number were eye-opening. It gave me the confidence to make a big career shift.", rating: 5 },
  { name: "Anita K.", text: "My relationship compatibility reading was spot-on. It helped both me and my partner understand each other's needs better.", rating: 5 },
  { name: "Vikram D.", text: "The business name analysis aligned perfectly with my goals. Within months of the change, I noticed a significant improvement in clients.", rating: 5 },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="section-padding bg-secondary" ref={ref}>
      <div className="container mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-12">
            What People <span className="text-gradient-purple">Say</span>
          </h2>
        </motion.div>

        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4 }}
          className="bg-card border border-border rounded-2xl p-8 sm:p-10 shadow-sm"
        >
          <div className="flex justify-center gap-1 mb-4">
            {Array.from({ length: testimonials[current].rating }).map((_, i) => (
              <Star key={i} className="text-accent fill-accent" size={18} />
            ))}
          </div>
          <p className="text-foreground text-lg leading-relaxed mb-6 italic">
            "{testimonials[current].text}"
          </p>
          <p className="font-display font-bold text-foreground">{testimonials[current].name}</p>
        </motion.div>

        <div className="flex justify-center gap-4 mt-8">
          <button onClick={prev} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-accent/10 transition-colors" aria-label="Previous testimonial">
            <ChevronLeft className="text-foreground" size={18} />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-accent" : "bg-border"}`} aria-label={`Go to testimonial ${i + 1}`} />
            ))}
          </div>
          <button onClick={next} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-accent/10 transition-colors" aria-label="Next testimonial">
            <ChevronRight className="text-foreground" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
