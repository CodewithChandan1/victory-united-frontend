import { motion } from "framer-motion";
import { Zap, Target, Activity, Brain, Flag, Award } from "lucide-react";

const PROGRAMS = [
  { icon: Zap, title: "Professional Coaching", desc: "Expert-led sessions focused on FIFA-standard techniques." },
  { icon: Target, title: "Fundamentals", desc: "Master ball control, passing, dribbling and shooting basics." },
  { icon: Activity, title: "Fitness Training", desc: "Sport-specific conditioning for speed, agility, and endurance." },
  { icon: Brain, title: "Tactical Knowledge", desc: "Game intelligence, positioning, and strategic thinking." },
  { icon: Flag, title: "Match Practice", desc: "Regular scrimmages to apply skills under real match conditions." },
  { icon: Award, title: "Character Building", desc: "Developing discipline, respect, and leadership on the field." },
];

export function Training() {
  return (
    <section id="training" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl font-display font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Training Program
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            A comprehensive curriculum designed to build complete athletes through progressive phases of development.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((prog, idx) => (
            <motion.div
              key={idx}
              className="bg-white/55 backdrop-blur-md p-8 rounded-3xl shadow-lg shadow-black/5 border border-white/70 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <div className="w-12 h-12 bg-primary/15 backdrop-blur-sm rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <prog.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{prog.title}</h3>
              <p className="text-muted-foreground">{prog.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
