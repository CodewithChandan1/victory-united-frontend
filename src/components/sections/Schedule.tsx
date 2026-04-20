import { motion } from "framer-motion";
import { Clock, CalendarDays, MapPin } from "lucide-react";

export function Schedule() {
  return (
    <section id="schedule" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Training Schedule</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Consistent practice is the key to excellence. Find a batch that fits your routine.
          </p>
        </div>

        <motion.div
          className="max-w-4xl mx-auto bg-white/40 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-primary/10 border border-white/60 relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {[
              { icon: Clock, title: "Daily Timing", value: "4:00 PM – 6:00 PM" },
              { icon: CalendarDays, title: "Active Days", value: "Monday – Saturday" },
              { icon: MapPin, title: "Location", value: "Jalandhar, Punjab" },
            ].map(({ icon: Icon, title, value }, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center text-center p-6 bg-white/60 backdrop-blur-md rounded-2xl shadow-md border border-white/70 hover:-translate-y-1 transition-transform duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="w-14 h-14 bg-primary/10 backdrop-blur-sm rounded-xl flex items-center justify-center text-primary mb-4">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg mb-1">{title}</h3>
                <p className="text-primary font-semibold text-lg">{value}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center relative z-10">
            <p className="text-foreground font-medium px-6 py-4 bg-white/50 backdrop-blur-sm rounded-xl inline-block border border-white/70 shadow-sm">
              * Specialized morning batches available during summer vacations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
