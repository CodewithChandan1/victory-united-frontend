import { Globe, Mail, Phone, Code2 } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#081C15] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/logo/logo.png" 
                alt="Victory United Logo" 
                className="w-10 h-10 rounded-lg object-contain"
              />
              <h2 className="font-display text-2xl font-bold text-white">Victory United</h2>
            </div>
            <p className="text-white/70">
              Victory Through Unity. Building future champions and instilling lifelong values through professional football training in Jalandhar.
            </p>
            <div className="flex gap-4 pt-2">
              <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaFacebook size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaInstagram size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaTwitter size={18} />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {['About', 'Players', 'Coach', 'Training', 'Schedule', 'Gallery'].map((link) => (
                <li key={link}>
                  <button 
                    onClick={() => scrollTo(`#${link.toLowerCase()}`)}
                    className="text-white/70 hover:text-primary transition-colors text-sm font-medium"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3 text-white/70 text-sm">
              <li>Jalandhar, Punjab, India</li>
              <li>+91 62396 87596</li>
              <li>victoryunited60@gmail.com</li>
              <li>Mon - Sat: 4:00 PM - 6:00 PM</li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} Victory United Soccer Academy. All rights reserved.
            </p>

            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5">
              <div className="w-8 h-8 rounded-full bg-[#52B788]/20 border border-[#52B788]/30 flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4 text-[#52B788]" />
              </div>
              <div className="text-xs">
                <p className="text-white/40 leading-none mb-0.5">Designed &amp; Developed by</p>
                <p className="text-white font-semibold leading-none">Chandan Kushwaha</p>
              </div>
              <div className="flex items-center gap-2 ml-2 pl-3 border-l border-white/10">
                <a
                  href="https://chandan-me.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Portfolio"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#52B788]/30 flex items-center justify-center transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-[#95D5B2]" />
                </a>
                <a
                  href="mailto:devchandan.kushwaha@gmail.com"
                  title="Email"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#52B788]/30 flex items-center justify-center transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#95D5B2]" />
                </a>
                <a
                  href="tel:+917986341501"
                  title="Call"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#52B788]/30 flex items-center justify-center transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#95D5B2]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
