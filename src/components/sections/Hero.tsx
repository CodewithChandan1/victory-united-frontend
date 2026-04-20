import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Trophy, Star, Users, ArrowRight } from "lucide-react";

export function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background">
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-secondary/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <img 
              src="/assets/logo/logo.png" 
              alt="Victory United Soccer Academy Logo" 
              className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 mx-auto mb-6 drop-shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/50 backdrop-blur-md text-accent-foreground text-sm font-bold tracking-wider uppercase mb-6 shadow-sm border border-white/60">
              Jalandhar's Premier Academy
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-[#2D6A4F] leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Build Future <br className="hidden sm:block" />
            <span className="text-primary relative whitespace-nowrap">
              Champions
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-secondary" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" strokeLinecap="round" />
              </svg>
            </span>{" "}Today
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Professional football training for kids ages 5–19. We develop skills, build character, and foster teamwork on and off the pitch.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button size="lg" onClick={() => scrollTo("#contact")} className="w-full sm:w-auto gap-2 group shadow-lg shadow-primary/30">
              Join Academy
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollTo("#about")} className="w-full sm:w-auto bg-white/50 backdrop-blur-md border-white/60 ">
              Learn More
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {[
            { icon: Users, label: "500+", sub: "Players Trained" },
            { icon: Trophy, label: "10+", sub: "Years Experience" },
            { icon: Star, label: "Pro", sub: "Coaching Staff" },
            { icon: ArrowRight, label: "Daily", sub: "Match Practice" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white/50 backdrop-blur-md rounded-2xl p-6 shadow-xl shadow-black/5 border border-white/60 text-center hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 mx-auto bg-primary/10 backdrop-blur-sm rounded-xl flex items-center justify-center text-primary mb-4">
                <stat.icon size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground">{stat.label}</h3>
              <p className="text-sm font-medium text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
