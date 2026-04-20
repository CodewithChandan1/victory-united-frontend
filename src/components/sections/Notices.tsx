import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bell, Pin, Calendar } from "lucide-react";
import { api, type Notice as ApiNotice } from "@/services/api";

// Convert API Notice to component Notice type
interface Notice {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
}

const convertApiNotice = (apiNotice: ApiNotice): Notice => ({
  id: apiNotice._id,
  title: apiNotice.title,
  content: apiNotice.content,
  isPinned: apiNotice.isPinned,
  createdAt: apiNotice.createdAt
});

// Fallback data
const FALLBACK_NOTICES: Notice[] = [
  {
    id: "1",
    title: "Summer Camp Registrations Open!",
    content: "Registrations for the Summer Intensive Camp 2024 are now open. Limited seats available. Contact us to enroll your child today.",
    isPinned: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Inter-Academy Tournament – June 15",
    content: "Victory United will be participating in the Punjab Inter-Academy Tournament on June 15. Come support our players!",
    isPinned: false,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
];

export function Notices() {
  const [notices, setNotices] = useState<Notice[]>(FALLBACK_NOTICES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await api.notices.getNotices({ limit: 10 });
        const apiNotices = response.notices || [];
        if (apiNotices.length > 0) {
          setNotices(apiNotices.map(convertApiNotice));
        }
      } catch (error) {
        console.error('Failed to fetch notices:', error);
        // Keep fallback data on error
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  const sorted = [...notices].sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));

  if (sorted.length === 0) return null;

  return (
    <section id="notices" className="py-20 bg-gradient-to-b from-[#081C15] to-[#0d2a1c] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#52B788_0%,_transparent_50%)] opacity-10" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-[#52B788]/15 border border-[#52B788]/30 text-[#95D5B2] text-sm px-4 py-1.5 rounded-full mb-4">
            <Bell className="w-4 h-4" />
            Latest Updates
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Notice <span className="text-[#52B788]">Board</span>
          </h2>
          <p className="text-[#95D5B2] max-w-xl mx-auto">
            Stay up to date with the latest announcements and news from Victory United Soccer Academy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sorted.map((notice, idx) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative bg-white/8 backdrop-blur-md border rounded-2xl p-6 hover:bg-white/12 transition-colors ${
                notice.isPinned
                  ? "border-yellow-400/30 shadow-[0_0_20px_rgba(251,191,36,0.08)]"
                  : "border-white/10"
              }`}
            >
              {notice.isPinned && (
                <div className="absolute top-4 right-4 flex items-center gap-1 text-yellow-400 text-xs bg-yellow-400/10 border border-yellow-400/20 px-2 py-0.5 rounded-full">
                  <Pin className="w-3 h-3" />
                  Pinned
                </div>
              )}

              <div className="w-10 h-10 rounded-xl bg-[#52B788]/20 border border-[#52B788]/30 flex items-center justify-center mb-4">
                <Bell className="w-5 h-5 text-[#52B788]" />
              </div>

              <h3 className="text-white font-semibold text-lg mb-2 pr-16">{notice.title}</h3>
              <p className="text-[#95D5B2] text-sm leading-relaxed">{notice.content}</p>

              <div className="flex items-center gap-1.5 mt-4 text-[#95D5B2]/50 text-xs">
                <Calendar className="w-3 h-3" />
                {new Date(notice.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
