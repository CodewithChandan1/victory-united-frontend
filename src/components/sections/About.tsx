import { motion } from "framer-motion";
import { Trophy, Star, Users, Shield } from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "Skill Development",
    description: "We sharpen technique, control, and game intelligence through targeted drills.",
  },
  {
    icon: Star,
    title: "Confidence Building",
    description: "Players grow mentally and emotionally stronger, learning to back themselves.",
  },
  {
    icon: Users,
    title: "Teamwork",
    description: "Learning to win and grow together as a cohesive and supportive unit.",
  },
  {
    icon: Shield,
    title: "Discipline",
    description: "Building resilient character that goes far beyond the football field.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-4xl font-display font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            About Victory United
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Victory United Soccer Academy is dedicated to nurturing young talent in Jalandhar.
            We provide a professional environment where passion meets discipline, helping every
            child reach their full potential.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className="bg-white/60 backdrop-blur-md rounded-3xl p-8 border border-white/80 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="w-14 h-14 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm flex items-center justify-center mb-6 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
