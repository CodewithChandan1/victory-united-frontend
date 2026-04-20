import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Mail, Code2, Plus, X } from "lucide-react";

const CONTACTS = [
  {
    id: "academy-whatsapp",
    label: "Academy WhatsApp",
    icon: MessageCircle,
    color: "bg-[#25D366]",
    hoverColor: "hover:bg-[#20ba59]",
    action: () => window.open("https://wa.me/916239687596?text=Hi! I'm interested in enrolling my child at Victory United Soccer Academy. Can you share more details?", "_blank")
  },
  {
    id: "academy-call",
    label: "Call Academy",
    icon: Phone,
    color: "bg-blue-500",
    hoverColor: "hover:bg-blue-600",
    action: () => window.open("tel:+916239687596", "_self")
  },
  {
    id: "academy-email",
    label: "Email Academy",
    icon: Mail,
    color: "bg-red-500",
    hoverColor: "hover:bg-red-600",
    action: () => window.open("mailto:victoryunited60@gmail.com", "_self")
  },
  {
    id: "developer-contact",
    label: "Contact Developer",
    icon: Code2,
    color: "bg-purple-500",
    hoverColor: "hover:bg-purple-600",
    action: () => window.open("mailto:ck425789@gmail.com?subject=Website Development Inquiry&body=Hi! I found your contact through Victory United Soccer Academy website. I'd like to discuss a project.", "_self")
  }
];

export function ContactFAB() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <>
            {CONTACTS.map((contact, index) => (
              <motion.button
                key={contact.id}
                initial={{ opacity: 0, scale: 0, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0, y: 20 }}
                transition={{ 
                  duration: 0.2, 
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                }}
                onClick={contact.action}
                className={`
                  group flex items-center gap-3 ${contact.color} ${contact.hoverColor} 
                  text-white px-4 py-3 rounded-full shadow-lg transition-all duration-200
                  hover:shadow-xl hover:scale-105
                `}
              >
                <span className="text-sm font-medium whitespace-nowrap">
                  {contact.label}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <contact.icon className="w-4 h-4" />
                </div>
              </motion.button>
            ))}
          </>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`
          relative w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300
          ${isOpen 
            ? "bg-gray-600 hover:bg-gray-700 rotate-45" 
            : "bg-gradient-to-r from-[#25D366] to-[#20ba59] hover:from-[#20ba59] hover:to-[#1da851]"
          }
        `}
        aria-label="Contact options"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6 text-white" />
            </motion.span>
          ) : (
            <motion.span
              key="plus"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Plus className="w-6 h-6 text-white" />
            </motion.span>
          )}
        </AnimatePresence>

        {!isOpen && (
          <motion.span 
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>
    </div>
  );
}