import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const REVIEWS = [
  {
    text: "My son has improved dramatically since joining Victory United. The coaching is world-class and the trainers truly care about every child's growth.",
    author: "Rajinder Singh",
    role: "Parent of U-13 player",
    initial: "R",
  },
  {
    text: "The discipline and teamwork my daughter has learned here is incredible. She's become more confident both on and off the field. Highly recommended!",
    author: "Meena Sharma",
    role: "Parent of U-16 player",
    initial: "M",
  },
  {
    text: "Best football academy in Jalandhar. Professional coaches who truly care about each child's potential. We've seen remarkable improvement in just 3 months.",
    author: "Amit Verma",
    role: "Parent of U-10 player",
    initial: "A",
  },
  {
    text: "Victory United gave my son a platform to shine. The structured training sessions and focus on teamwork is something you don't find elsewhere.",
    author: "Simranjit Kaur",
    role: "Parent of U-14 player",
    initial: "S",
  },
  {
    text: "Excellent infrastructure and a dedicated coaching staff. My child loves going to practice every day. This academy is a gem for Jalandhar.",
    author: "Deepak Bhatia",
    role: "Parent of U-12 player",
    initial: "D",
  },
];

const INTERVAL = 4000;

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % REVIEWS.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const goTo = (i: number) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
  };

  useEffect(() => {
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
  };

  const review = REVIEWS[current];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-secondary/25 via-transparent to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-display font-bold mb-4">What Parents Say</h2>
          <p className="text-lg text-muted-foreground">Real stories from families who trust Victory United.</p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="relative bg-white/50 backdrop-blur-xl rounded-3xl p-10 md:p-14 shadow-xl shadow-black/5 border border-white/70"
              >
                <div className="absolute top-8 right-8 text-secondary/30">
                  <Quote size={52} className="rotate-180" />
                </div>

                <div className="flex gap-1 text-[#FBBF24] mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={20} fill="currentColor" />
                  ))}
                </div>

                <p className="text-xl md:text-2xl font-medium italic text-foreground mb-8 leading-relaxed relative z-10 max-w-2xl">
                  "{review.text}"
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-white/50">
                  <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center text-primary font-bold text-lg border border-primary/20">
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg">{review.author}</h4>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-11 h-11 rounded-full bg-white shadow-lg border border-white/70 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-11 h-11 rounded-full bg-white shadow-lg border border-white/70 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex justify-center gap-2.5 mt-8">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-primary w-7 h-2.5"
                  : "bg-primary/25 hover:bg-primary/50 w-2.5 h-2.5"
              }`}
            />
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground/50 mt-4">
          {current + 1} / {REVIEWS.length}
        </p>
      </div>
    </section>
  );
}
