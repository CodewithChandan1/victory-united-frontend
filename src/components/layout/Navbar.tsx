import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { NoticeTicker } from "./NoticeTicker";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Players", href: "#players" },
  { name: "Coach", href: "#coach" },
  { name: "Training", href: "#training" },
  { name: "Schedule", href: "#schedule" },
  { name: "Gallery", href: "#gallery" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: any[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    
    // Use a small timeout to ensure the state change is processed
    // before the scroll animation starts.
    setTimeout(() => {
      const id = href.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 10);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/60 backdrop-blur-xl border-b border-white/40 shadow-lg shadow-black/5"
          : "bg-transparent"
      )}
    >
      <NoticeTicker />

      <div className={cn(
        "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300",
        isScrolled ? "py-3" : "py-5"
      )}>
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => scrollToSection("#home")}
        >
          <img 
            src="/assets/logo/logo.png" 
            alt="Victory United Logo" 
            className="w-10 h-10 rounded-lg shadow-lg object-contain"
          />
          <div className="hidden sm:block">
            <h1 className="font-display font-bold text-lg leading-tight text-[#2D6A4F]">Victory United</h1>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Soccer Academy</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className={cn(
                "px-4 py-2 text-sm font-semibold transition-all rounded-lg hover:bg-white/50",
                activeSection === link.href.replace("#", "")
                  ? "text-primary bg-white/50 shadow-sm"
                  : "text-foreground hover:text-primary"
              )}
            >
              {link.name}
            </button>
          ))}
          <Button onClick={() => scrollToSection("#contact")} className="ml-2">
            Join Now
          </Button>
        </nav>

        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-white/40 overflow-hidden shadow-2xl"
          >
            <nav className="flex flex-col p-4 gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className={cn(
                    "w-full text-left px-4 py-3 text-sm font-bold transition-all rounded-lg",
                    activeSection === link.href.replace("#", "")
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:text-primary hover:bg-white/60"
                  )}
                >
                  {link.name}
                </button>
              ))}
              <Button onClick={() => scrollToSection("#contact")} className="w-full mt-2">
                Join Now
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
