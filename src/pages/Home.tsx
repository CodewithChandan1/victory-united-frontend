import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Players } from "@/components/sections/Players";
import { Coach } from "@/components/sections/Coach";
import { Training } from "@/components/sections/Training";
import { Schedule } from "@/components/sections/Schedule";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Notices } from "@/components/sections/Notices";
import { Contact } from "@/components/sections/Contact";
import { ContactFAB } from "@/components/ui/ContactFAB";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Players />
        <Coach />
        <Training />
        <Schedule />
        <Gallery />
        <Testimonials />
        <Notices />
        <Contact />
      </main>
      <Footer />
      <ContactFAB />
    </div>
  );
}
