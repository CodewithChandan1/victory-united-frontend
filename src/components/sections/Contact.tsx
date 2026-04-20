import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/services/api";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email address required"),
  phone: z.string().min(10, "Valid phone number required"),
  age: z.string().min(1, "Age is required"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function Contact() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const onSubmit = async (data: FormData) => {
    try {
      await api.enquiries.createEnquiry({
        name: data.name,
        email: data.email,
        phone: data.phone,
        childAge: data.age,
        message: data.message || "",
      });
      
      toast({
        title: "Enrollment Request Sent!",
        description: "We'll be in touch with you shortly.",
      });
      reset();
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to submit enquiry. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-24 bg-accent/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">

        <motion.div
          className="bg-white/40 backdrop-blur-xl rounded-[3rem] shadow-2xl shadow-primary/10 overflow-hidden border border-white/50"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">

            <div className="bg-primary/90 backdrop-blur-md text-white p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10">
                <h2 className="text-4xl font-display font-bold mb-4 text-white">Enroll Your Child Today</h2>
                <p className="text-white/80 mb-12 text-lg">
                  Take the first step towards their football journey. Reach out to us for trials and admission details.
                </p>

                <div className="space-y-6">
                  {[
                    { icon: Phone, label: "Call Us", value: "+91 62396 87596" },
                    { icon: Mail, label: "Email", value: "victoryunited60@gmail.com" },
                    { icon: MapPin, label: "Location", value: "Jalandhar, Punjab" },
                    { icon: Clock, label: "Training Hours", value: "Mon - Sat: 4 PM - 6 PM" },
                  ].map(({ icon: Icon, label, value }, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shrink-0 border border-white/30">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-white/70">{label}</p>
                        <p className="font-bold text-lg">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-8 border-t border-white/20">
                  <h4 className="text-lg font-bold mb-4 text-white">Developer Contact</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-white/70">Developer Email</p>
                        <p className="font-semibold text-sm">ck425789@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-white/70">Developer Mobile</p>
                        <p className="font-semibold text-sm">+91 79863 41501</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12 lg:p-16 bg-white/30 backdrop-blur-md">
              <h3 className="text-2xl font-bold mb-8">Send Us a Message</h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">Parent/Guardian Name</label>
                  <Input
                    placeholder="Enter your name"
                    {...register("name")}
                    className={`bg-white/60 backdrop-blur-sm border-white/70 focus:bg-white/80 ${errors.name ? "border-destructive" : ""}`}
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">Email Address</label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                    className={`bg-white/60 backdrop-blur-sm border-white/70 focus:bg-white/80 ${errors.email ? "border-destructive" : ""}`}
                  />
                  {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">Phone Number</label>
                    <Input
                      placeholder="+91"
                      {...register("phone")}
                      className={`bg-white/60 backdrop-blur-sm border-white/70 focus:bg-white/80 ${errors.phone ? "border-destructive" : ""}`}
                    />
                    {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">Child's Age</label>
                    <Input
                      placeholder="E.g., 12"
                      type="number"
                      {...register("age")}
                      className={`bg-white/60 backdrop-blur-sm border-white/70 focus:bg-white/80 ${errors.age ? "border-destructive" : ""}`}
                    />
                    {errors.age && <p className="text-destructive text-sm mt-1">{errors.age.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">Message (Optional)</label>
                  <Textarea
                    placeholder="Any specific questions or previous experience?"
                    {...register("message")}
                    className="bg-white/60 backdrop-blur-sm border-white/70 focus:bg-white/80"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full mt-4 shadow-lg shadow-primary/30" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Enrollment Request"}
                </Button>
              </form>
            </div>

          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-primary/10 overflow-hidden border border-white/50"
        >
          <div className="flex items-center gap-3 px-8 py-5 border-b border-white/40 bg-white/20">
            <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center">
              <Navigation className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-base leading-tight">Find Us Here</h3>
              <p className="text-muted-foreground text-xs">Sagar Studio, Jalandhar, Punjab</p>
            </div>
            <a
              href="https://maps.google.com/?q=Sagar+Studio+Jalandhar"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-xs font-semibold text-primary hover:text-primary/80 border border-primary/30 hover:border-primary/60 px-3 py-1.5 rounded-lg transition-colors"
            >
              Open in Maps ↗
            </a>
          </div>

          <div className="w-full h-80 md:h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3408.1866945121783!2d75.61395767581706!3d31.326216774303425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5a26427adc13%3A0x16121d49ed5df5c5!2sSagar%20Studio!5e0!3m2!1sen!2sin!4v1775811213436!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Victory United Location"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
