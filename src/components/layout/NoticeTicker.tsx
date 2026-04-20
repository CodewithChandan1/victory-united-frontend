import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { store, type Notice } from "@/lib/store";

export function NoticeTicker() {
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    const all = store.getNotices();
    setNotices(all.length ? all : []);
  }, []);

  if (notices.length === 0) return null;

  const items = [...notices, ...notices];

  return (
    <div className="bg-[#2D6A4F] border-b border-[#52B788]/30 h-9 flex items-center overflow-hidden relative z-10">
      <div className="shrink-0 flex items-center gap-2 bg-[#52B788] px-3 h-full z-10">
        <Bell className="w-3.5 h-3.5 text-white" />
        <span className="text-white text-xs font-bold uppercase tracking-wider whitespace-nowrap">Notices</span>
      </div>

      <div className="overflow-hidden flex-1 relative">
        <div className="animate-marquee">
          {items.map((notice, i) => (
            <span key={i} className="inline-flex items-center gap-2 px-8 text-sm text-[#D8F3DC] whitespace-nowrap">
              {notice.isPinned && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" />
              )}
              <span className="font-semibold text-white">{notice.title}</span>
              <span className="text-[#95D5B2]">—</span>
              <span>{notice.content}</span>
              <span className="text-[#52B788] mx-4">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
