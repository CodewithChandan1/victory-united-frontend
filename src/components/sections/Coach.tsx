import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, Star } from "lucide-react";
import { api, type Coach as ApiCoach } from "@/services/api";

// Convert API Coach to component Coach type
interface Coach {
  id: string;
  name: string;
  role: string;
  img: string;
  speciality: string;
  experienceYears: number;
  isHeadCoach: boolean;
}

const convertApiCoach = (apiCoach: ApiCoach): Coach => ({
  id: apiCoach._id,
  name: apiCoach.name,
  role: apiCoach.role,
  img: apiCoach.imageUrl || "/assets/images/coach/suraj.jpeg",
  speciality: apiCoach.description || "Dedicated to developing young football talent.",
  experienceYears: apiCoach.experienceYears,
  isHeadCoach: apiCoach.isHeadCoach
});

// Fallback data
const FALLBACK_HEAD_COACH = {
  id: "head-1",
  name: "Coach Suraj Kumar",
  role: "Head Coach & Academy Director",
  img: "/assets/images/coach/suraj.jpeg",
  speciality: "Former state-level player with 15+ years of coaching experience.",
  experienceYears: 15,
  isHeadCoach: true
};

const FALLBACK_STAFF_COACHES = [
  {
    id: "staff-1",
    name: "Coach Sumit",
    role: "Assistant Coach · Youth Development",
    img: "/assets/images/coach/sumitcoach.jpeg",
    speciality: "Specializes in U-10 & U-13 age groups, focusing on fundamentals and early skill development.",
    experienceYears: 6,
    isHeadCoach: false
  },
  {
    id: "staff-2",
    name: "Coach Ashu",
    role: "Assistant Coach · Fitness & Conditioning",
    img: "/assets/images/coach/ashu.png",
    speciality: "Expert in sport-specific fitness training, agility drills, and injury prevention for young athletes.",
    experienceYears: 5,
    isHeadCoach: false
  },
];

export function Coach() {
  const [headCoach, setHeadCoach] = useState<Coach>(FALLBACK_HEAD_COACH);
  const [staffCoaches, setStaffCoaches] = useState<Coach[]>(FALLBACK_STAFF_COACHES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoaches = async () => {
      try {
        const response = await api.coaches.getCoaches({ limit: 20 });
        const apiCoaches = response.coaches || [];
        
        if (apiCoaches.length > 0) {
          const coaches = apiCoaches.map(convertApiCoach);
          const head = coaches.find((c: Coach) => c.isHeadCoach);
          const staff = coaches.filter((c: Coach) => !c.isHeadCoach);
          
          if (head) setHeadCoach(head);
          if (staff.length > 0) setStaffCoaches(staff);
        }
      } catch (error) {
        console.error('Failed to fetch coaches:', error);
        // Keep fallback data on error
      } finally {
        setLoading(false);
      }
    };

    fetchCoaches();
  }, []);

  return (
    <section id="coach" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--tw-gradient-stops))] from-accent/60 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section heading */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl font-display font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Meet Our Coaching Staff
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Guided by experience, driven by passion for developing young champions.
          </motion.p>
        </div>

        {/* Head Coach — featured layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 bg-primary/20 rounded-[2.5rem] transform translate-x-4 translate-y-4" />
            <img
              src={headCoach.img}
              alt={`Head Coach ${headCoach.name}`}
              className="relative z-10 w-full aspect-3/4 rounded-[2.5rem] object-cover object-top shadow-2xl"
            />
            <div className="absolute bottom-6 -right-4 z-20 bg-white/70 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/70">
              <div className="flex items-center gap-3">
                <div className="text-primary font-bold text-3xl font-display">{headCoach.experienceYears}+</div>
                <div className="text-sm font-bold text-foreground leading-tight">Years<br />Experience</div>
              </div>
            </div>
            <div className="absolute top-6 -left-4 z-20 bg-primary/90 backdrop-blur-xl px-4 py-2 rounded-2xl shadow-xl border border-white/20">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-white" />
                <span className="text-white font-bold text-sm">Head Coach</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:pt-4"
          >
            <h3 className="text-3xl text-primary font-bold mb-1">{headCoach.name}</h3>
            <p className="text-muted-foreground font-medium mb-6">{headCoach.role}</p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {headCoach.speciality}
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: Users, value: "500+", label: "Players Trained" },
                { icon: Award, value: `${headCoach.experienceYears}+`, label: "Years Coaching" },
                { icon: Star, value: "State", label: "Level Player" },
              ].map(({ icon: Icon, value, label }, i) => (
                <div
                  key={i}
                  className="bg-white/60 backdrop-blur-md rounded-2xl p-4 text-center border border-white/70 shadow-sm"
                >
                  <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <div className="font-bold text-lg text-foreground">{value}</div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>

            <ul className="space-y-3">
              {[
                "State Football Federation certified",
                "Former State Championship player",
                "Trained 500+ youth players who reached state level",
                "Background in Sports Science and Player Psychology",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3 bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/70 shadow-sm"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-px bg-border" />
          <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest px-2">Assistant Coaches</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Assistant Coaches grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {staffCoaches.map((coach, idx) => (
            <motion.div
              key={coach.id}
              className="group flex gap-6 bg-white/55 backdrop-blur-md rounded-3xl p-6 border border-white/70 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="relative shrink-0">
                <img
                  src={coach.img}
                  alt={coach.name}
                  className="w-28 h-36 rounded-2xl object-cover object-top shadow-md group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-primary rounded-full flex items-center justify-center shadow-md border-2 border-white">
                  <Award className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <h4 className="text-xl font-bold text-foreground mb-1">{coach.name}</h4>
                <p className="text-sm text-primary font-semibold mb-3">{coach.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{coach.speciality}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}