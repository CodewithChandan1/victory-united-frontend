import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, UserCheck, Bell, LogOut, Plus, Pencil, Trash2, X, Check,
  ShieldCheck, ChevronRight, Pin, MessageSquare, Phone, Calendar, CheckCheck, Eye
} from "lucide-react";
import { isLoggedIn, logout } from "@/lib/adminAuth";
import { api, type Player, type Coach, type Notice, type Enquiry } from "@/services/api";

type Tab = "players" | "coaches" | "notices" | "enquiries";

const emptyPlayer = () => ({
  name: "", ageGroup: "", position: "", imageUrl: ""
});
const emptyCoach = () => ({
  name: "", role: "", experienceYears: 0, description: "", imageUrl: "", isHeadCoach: false
});
const emptyNotice = () => ({
  title: "", content: "", isPinned: false
});

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<Tab>("players");

  const [players, setPlayers] = useState<Player[]>([]);
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  useEffect(() => {
    if (!isLoggedIn()) { navigate("/admin"); return; }
    
    const fetchData = async () => {
      try {
        const [playersRes, coachesRes, noticesRes, enquiriesRes] = await Promise.all([
          api.players.getPlayers(),
          api.coaches.getCoaches(),
          api.notices.getNotices(),
          api.enquiries.getEnquiries()
        ]);
        
        setPlayers(playersRes.players || []);
        setCoaches(coachesRes.coaches || []);
        setNotices(noticesRes.notices || []);
        setEnquiries(enquiriesRes.enquiries || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };
    
    fetchData();
  }, [navigate]);

  function handleLogout() {
    logout();
    navigate("/admin");
  }

  const newEnquiryCount = enquiries.filter((e) => e.status === "new").length;

  const tabs: { key: Tab; label: string; icon: React.ReactNode; count: number; highlight?: boolean }[] = [
    { key: "players", label: "Players", icon: <Users className="w-4 h-4" />, count: players.length },
    { key: "coaches", label: "Coaches", icon: <UserCheck className="w-4 h-4" />, count: coaches.length },
    { key: "notices", label: "Notices", icon: <Bell className="w-4 h-4" />, count: notices.length },
    { key: "enquiries", label: "Enquiries", icon: <MessageSquare className="w-4 h-4" />, count: enquiries.length, highlight: newEnquiryCount > 0 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#081C15] via-[#1a3a2a] to-[#2D6A4F]">
      <header className="bg-white/10 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#52B788]" />
            <div>
              <h1 className="text-white font-bold text-lg leading-none">Admin Dashboard</h1>
              <p className="text-[#95D5B2] text-xs">Victory United Soccer Academy</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-[#95D5B2] hover:text-white transition text-sm"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-1.5">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-medium transition-all relative ${
                tab === t.key
                  ? "bg-[#52B788] text-white shadow-lg"
                  : "text-[#95D5B2] hover:text-white hover:bg-white/10"
              }`}
            >
              <span className="relative">
                {t.icon}
                {t.highlight && tab !== t.key && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-400 rounded-full" />
                )}
              </span>
              <span className="hidden sm:inline">{t.label}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${tab === t.key ? "bg-white/20 text-white" : t.highlight ? "bg-red-400/20 text-red-300" : "bg-white/10 text-[#95D5B2]"}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "players" && (
            <PlayersTab
              key="players"
              players={players}
              onChange={(p) => { setPlayers(p); store.savePlayers(p); }}
            />
          )}
          {tab === "coaches" && (
            <CoachesTab
              key="coaches"
              coaches={coaches}
              onChange={(c) => { setCoaches(c); store.saveCoaches(c); }}
            />
          )}
          {tab === "notices" && (
            <NoticesTab
              key="notices"
              notices={notices}
              onChange={(n) => { setNotices(n); store.saveNotices(n); }}
            />
          )}
          {tab === "enquiries" && (
            <EnquiriesTab
              key="enquiries"
              enquiries={enquiries}
              onChange={(e) => { setEnquiries(e); store.saveEnquiries(e); }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SectionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

function PlayersTab({ players, onChange }: { players: Player[]; onChange: (p: Player[]) => void }) {
  const [form, setForm] = useState<Omit<Player, "id"> | null>(null);
  const [editId, setEditId] = useState<string | null>(null);

  function openAdd() { setForm(emptyPlayer()); setEditId(null); }
  function openEdit(p: Player) { setForm({ name: p.name, ageGroup: p.ageGroup, position: p.position, imageUrl: p.imageUrl }); setEditId(p.id); }
  function closeForm() { setForm(null); setEditId(null); }

  function save() {
    if (!form) return;
    if (editId) {
      onChange(players.map((p) => (p.id === editId ? { ...form, id: editId } : p)));
    } else {
      onChange([...players, { ...form, id: genId() }]);
    }
    closeForm();
  }

  function del(id: string) {
    onChange(players.filter((p) => p.id !== id));
  }

  return (
    <SectionWrapper>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-xl font-bold">Players</h2>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#52B788] hover:bg-[#2D6A4F] text-white text-sm px-4 py-2 rounded-xl transition">
          <Plus className="w-4 h-4" /> Add Player
        </button>
      </div>

      <AnimatePresence>
        {form && (
          <PlayerCoachForm
            title={editId ? "Edit Player" : "Add Player"}
            fields={[
              { label: "Name", key: "name", type: "text" },
              { label: "Age Group", key: "ageGroup", type: "text", placeholder: "e.g. U-14" },
              { label: "Position", key: "position", type: "text", placeholder: "e.g. Striker" },
              { label: "Image URL", key: "imageUrl", type: "text", placeholder: "https://..." },
            ]}
            values={form as Record<string, string>}
            onChange={(k, v) => setForm({ ...form, [k]: v } as Omit<Player, "id">)}
            onSave={save}
            onClose={closeForm}
          />
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {players.map((p) => (
          <motion.div
            key={p.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5"
          >
            {p.imageUrl && (
              <img src={p.imageUrl} alt={p.name} className="w-16 h-16 rounded-full object-cover mb-3 border-2 border-[#52B788]/50" />
            )}
            {!p.imageUrl && (
              <div className="w-16 h-16 rounded-full bg-[#52B788]/20 border-2 border-[#52B788]/30 flex items-center justify-center mb-3">
                <Users className="w-7 h-7 text-[#52B788]" />
              </div>
            )}
            <h3 className="text-white font-semibold">{p.name}</h3>
            <p className="text-[#95D5B2] text-sm">{p.position}</p>
            <span className="inline-block mt-2 text-xs bg-[#52B788]/20 text-[#95D5B2] border border-[#52B788]/30 px-2 py-0.5 rounded-full">
              {p.ageGroup}
            </span>
            <div className="flex gap-2 mt-4">
              <button onClick={() => openEdit(p)} className="flex-1 flex items-center justify-center gap-1 text-xs text-[#95D5B2] hover:text-white border border-white/15 hover:border-white/30 rounded-lg py-1.5 transition">
                <Pencil className="w-3 h-3" /> Edit
              </button>
              <button onClick={() => del(p.id)} className="flex-1 flex items-center justify-center gap-1 text-xs text-red-300 hover:text-red-200 border border-red-500/20 hover:border-red-400/40 rounded-lg py-1.5 transition">
                <Trash2 className="w-3 h-3" /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {players.length === 0 && <EmptyState label="No players yet. Add one above." />}
    </SectionWrapper>
  );
}

function CoachesTab({ coaches, onChange }: { coaches: Coach[]; onChange: (c: Coach[]) => void }) {
  const [form, setForm] = useState<Omit<Coach, "id"> | null>(null);
  const [editId, setEditId] = useState<string | null>(null);

  function openAdd() { setForm(emptyCoach()); setEditId(null); }
  function openEdit(c: Coach) {
    setForm({ name: c.name, role: c.role, experienceYears: c.experienceYears, description: c.description, imageUrl: c.imageUrl, isHeadCoach: c.isHeadCoach });
    setEditId(c.id);
  }
  function closeForm() { setForm(null); setEditId(null); }

  function save() {
    if (!form) return;
    if (editId) {
      onChange(coaches.map((c) => (c.id === editId ? { ...form, id: editId } : c)));
    } else {
      onChange([...coaches, { ...form, id: genId() }]);
    }
    closeForm();
  }

  function del(id: string) {
    onChange(coaches.filter((c) => c.id !== id));
  }

  return (
    <SectionWrapper>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-xl font-bold">Coaches</h2>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#52B788] hover:bg-[#2D6A4F] text-white text-sm px-4 py-2 rounded-xl transition">
          <Plus className="w-4 h-4" /> Add Coach
        </button>
      </div>

      <AnimatePresence>
        {form && (
          <CoachForm
            title={editId ? "Edit Coach" : "Add Coach"}
            values={form}
            onChange={(k, v) => setForm({ ...form, [k]: v } as Omit<Coach, "id">)}
            onSave={save}
            onClose={closeForm}
          />
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {coaches.map((c) => (
          <motion.div
            key={c.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5"
          >
            {c.imageUrl && (
              <img src={c.imageUrl} alt={c.name} className="w-16 h-16 rounded-full object-cover mb-3 border-2 border-[#52B788]/50" />
            )}
            {!c.imageUrl && (
              <div className="w-16 h-16 rounded-full bg-[#52B788]/20 border-2 border-[#52B788]/30 flex items-center justify-center mb-3">
                <UserCheck className="w-7 h-7 text-[#52B788]" />
              </div>
            )}
            {c.isHeadCoach && (
              <span className="inline-block mb-2 text-xs bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 px-2 py-0.5 rounded-full">
                Head Coach
              </span>
            )}
            <h3 className="text-white font-semibold">{c.name}</h3>
            <p className="text-[#95D5B2] text-sm">{c.role}</p>
            <p className="text-[#95D5B2]/70 text-xs mt-1">{c.experienceYears} yrs experience</p>
            <div className="flex gap-2 mt-4">
              <button onClick={() => openEdit(c)} className="flex-1 flex items-center justify-center gap-1 text-xs text-[#95D5B2] hover:text-white border border-white/15 hover:border-white/30 rounded-lg py-1.5 transition">
                <Pencil className="w-3 h-3" /> Edit
              </button>
              <button onClick={() => del(c.id)} className="flex-1 flex items-center justify-center gap-1 text-xs text-red-300 hover:text-red-200 border border-red-500/20 hover:border-red-400/40 rounded-lg py-1.5 transition">
                <Trash2 className="w-3 h-3" /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {coaches.length === 0 && <EmptyState label="No coaches yet. Add one above." />}
    </SectionWrapper>
  );
}

function NoticesTab({ notices, onChange }: { notices: Notice[]; onChange: (n: Notice[]) => void }) {
  const [form, setForm] = useState<any>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function openAdd() { setForm(emptyNotice()); setEditId(null); }
  function openEdit(n: Notice) {
    setForm({ title: n.title, content: n.content, isPinned: n.isPinned });
    setEditId(n._id);
  }
  function closeForm() { setForm(null); setEditId(null); }

  async function save() {
    if (!form || loading) return;
    setLoading(true);
    
    try {
      if (editId) {
        // Update existing notice
        await api.notices.updateNotice(editId, form);
      } else {
        // Create new notice
        await api.notices.createNotice(form);
      }
      
      // Refresh notices list
      const response = await api.notices.getNotices();
      onChange(response.notices || []);
      closeForm();
    } catch (error) {
      console.error('Failed to save notice:', error);
      alert('Failed to save notice. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function del(id: string) {
    if (!confirm('Are you sure you want to delete this notice?')) return;
    
    try {
      await api.notices.deleteNotice(id);
      // Refresh notices list
      const response = await api.notices.getNotices();
      onChange(response.notices || []);
    } catch (error) {
      console.error('Failed to delete notice:', error);
      alert('Failed to delete notice. Please try again.');
    }
  }

  async function togglePin(id: string) {
    try {
      await api.notices.toggleNoticePin(id);
      // Refresh notices list
      const response = await api.notices.getNotices();
      onChange(response.notices || []);
    } catch (error) {
      console.error('Failed to toggle pin:', error);
      alert('Failed to update notice. Please try again.');
    }
  }

  const sorted = [...notices].sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));

  return (
    <SectionWrapper>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-xl font-bold">Notice Board</h2>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#52B788] hover:bg-[#2D6A4F] text-white text-sm px-4 py-2 rounded-xl transition">
          <Plus className="w-4 h-4" /> Add Notice
        </button>
      </div>

      <AnimatePresence>
        {form && (
          <NoticeForm
            title={editId ? "Edit Notice" : "Add Notice"}
            values={form}
            loading={loading}
            onChange={(k, v) => setForm({ ...form, [k]: v })}
            onSave={save}
            onClose={closeForm}
          />
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {sorted.map((n) => (
          <motion.div
            key={n._id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`bg-white/10 backdrop-blur-md border rounded-2xl p-5 ${n.isPinned ? "border-yellow-400/40" : "border-white/15"}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {n.isPinned && <Pin className="w-3.5 h-3.5 text-yellow-400" />}
                  <h3 className="text-white font-semibold">{n.title}</h3>
                </div>
                <p className="text-[#95D5B2] text-sm">{n.content}</p>
                <p className="text-[#95D5B2]/50 text-xs mt-2">
                  {new Date(n.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button onClick={() => togglePin(n._id)} title={n.isPinned ? "Unpin" : "Pin"} className={`p-1.5 rounded-lg border transition ${n.isPinned ? "text-yellow-400 border-yellow-400/40 bg-yellow-400/10 hover:bg-yellow-400/20" : "text-[#95D5B2] border-white/15 hover:border-white/30 hover:text-white"}`}>
                  <Pin className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => openEdit(n)} className="p-1.5 rounded-lg border border-white/15 hover:border-white/30 text-[#95D5B2] hover:text-white transition">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => del(n._id)} className="p-1.5 rounded-lg border border-red-500/20 hover:border-red-400/40 text-red-400 hover:text-red-300 transition">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {notices.length === 0 && <EmptyState label="No notices yet. Add one above." />}
    </SectionWrapper>
  );
}

function PlayerCoachForm({
  title, fields, values, onChange, onSave, onClose
}: {
  title: string;
  fields: { label: string; key: string; type: string; placeholder?: string }[];
  values: Record<string, string>;
  onChange: (k: string, v: string) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white/10 backdrop-blur-md border border-[#52B788]/40 rounded-2xl p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-semibold">{title}</h3>
        <button onClick={onClose} className="text-[#95D5B2] hover:text-white transition"><X className="w-4 h-4" /></button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-[#D8F3DC] text-xs font-medium block mb-1">{f.label}</label>
            <input
              type={f.type}
              value={values[f.key] || ""}
              onChange={(e) => onChange(f.key, e.target.value)}
              placeholder={f.placeholder}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-[#95D5B2]/50 focus:outline-none focus:border-[#52B788] transition"
            />
          </div>
        ))}
      </div>
      <div className="flex gap-3 justify-end">
        <button onClick={onClose} className="px-4 py-2 text-sm text-[#95D5B2] hover:text-white border border-white/15 rounded-xl transition">Cancel</button>
        <button onClick={onSave} className="px-4 py-2 text-sm bg-[#52B788] hover:bg-[#2D6A4F] text-white rounded-xl transition flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5" /> Save
        </button>
      </div>
    </motion.div>
  );
}

function CoachForm({
  title, values, onChange, onSave, onClose
}: {
  title: string;
  values: Omit<Coach, "id">;
  onChange: (k: string, v: string | number | boolean) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white/10 backdrop-blur-md border border-[#52B788]/40 rounded-2xl p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-semibold">{title}</h3>
        <button onClick={onClose} className="text-[#95D5B2] hover:text-white transition"><X className="w-4 h-4" /></button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {[
          { label: "Name", key: "name", type: "text" },
          { label: "Role", key: "role", type: "text" },
          { label: "Experience (years)", key: "experienceYears", type: "number" },
          { label: "Image URL", key: "imageUrl", type: "text", placeholder: "https://..." },
        ].map((f) => (
          <div key={f.key}>
            <label className="text-[#D8F3DC] text-xs font-medium block mb-1">{f.label}</label>
            <input
              type={f.type}
              value={String((values as Record<string, string | number | boolean>)[f.key] ?? "")}
              onChange={(e) => onChange(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)}
              placeholder={f.placeholder}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-[#95D5B2]/50 focus:outline-none focus:border-[#52B788] transition"
            />
          </div>
        ))}
      </div>
      <div className="mb-4">
        <label className="text-[#D8F3DC] text-xs font-medium block mb-1">Description</label>
        <textarea
          value={values.description}
          onChange={(e) => onChange("description", e.target.value)}
          rows={2}
          className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-[#95D5B2]/50 focus:outline-none focus:border-[#52B788] transition resize-none"
        />
      </div>
      <label className="flex items-center gap-2 text-[#D8F3DC] text-sm mb-5 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={values.isHeadCoach}
          onChange={(e) => onChange("isHeadCoach", e.target.checked)}
          className="w-4 h-4 accent-[#52B788]"
        />
        Head Coach
      </label>
      <div className="flex gap-3 justify-end">
        <button onClick={onClose} className="px-4 py-2 text-sm text-[#95D5B2] hover:text-white border border-white/15 rounded-xl transition">Cancel</button>
        <button onClick={onSave} className="px-4 py-2 text-sm bg-[#52B788] hover:bg-[#2D6A4F] text-white rounded-xl transition flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5" /> Save
        </button>
      </div>
    </motion.div>
  );
}

function NoticeForm({
  title, values, loading, onChange, onSave, onClose
}: {
  title: string;
  values: any;
  loading?: boolean;
  onChange: (k: string, v: string | boolean) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white/10 backdrop-blur-md border border-[#52B788]/40 rounded-2xl p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-semibold">{title}</h3>
        <button onClick={onClose} className="text-[#95D5B2] hover:text-white transition"><X className="w-4 h-4" /></button>
      </div>
      <div className="space-y-4 mb-4">
        <div>
          <label className="text-[#D8F3DC] text-xs font-medium block mb-1">Title</label>
          <input
            type="text"
            value={values.title || ""}
            onChange={(e) => onChange("title", e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-[#95D5B2]/50 focus:outline-none focus:border-[#52B788] transition"
            placeholder="Notice title"
            disabled={loading}
          />
        </div>
        <div>
          <label className="text-[#D8F3DC] text-xs font-medium block mb-1">Content</label>
          <textarea
            value={values.content || ""}
            onChange={(e) => onChange("content", e.target.value)}
            rows={3}
            className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-[#95D5B2]/50 focus:outline-none focus:border-[#52B788] transition resize-none"
            placeholder="Write your notice here..."
            disabled={loading}
          />
        </div>
        <label className="flex items-center gap-2 text-[#D8F3DC] text-sm cursor-pointer select-none">
          <input
            type="checkbox"
            checked={values.isPinned || false}
            onChange={(e) => onChange("isPinned", e.target.checked)}
            className="w-4 h-4 accent-[#52B788]"
            disabled={loading}
          />
          Pin this notice (shows at top of notice board)
        </label>
      </div>
      <div className="flex gap-3 justify-end">
        <button onClick={onClose} disabled={loading} className="px-4 py-2 text-sm text-[#95D5B2] hover:text-white border border-white/15 rounded-xl transition disabled:opacity-50">Cancel</button>
        <button onClick={onSave} disabled={loading} className="px-4 py-2 text-sm bg-[#52B788] hover:bg-[#2D6A4F] text-white rounded-xl transition flex items-center gap-1.5 disabled:opacity-50">
          <Check className="w-3.5 h-3.5" /> {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </motion.div>
  );
}

function EnquiriesTab({ enquiries, onChange }: { enquiries: Enquiry[]; onChange: (e: Enquiry[]) => void }) {
  const statusColors: Record<Enquiry["status"], string> = {
    new: "bg-red-400/20 text-red-300 border-red-400/30",
    read: "bg-blue-400/20 text-blue-300 border-blue-400/30",
    resolved: "bg-[#52B788]/20 text-[#95D5B2] border-[#52B788]/30",
  };

  const statusLabels: Record<Enquiry["status"], string> = {
    new: "New",
    read: "Read",
    resolved: "Resolved",
  };

  function markAs(id: string, status: Enquiry["status"]) {
    onChange(enquiries.map((e) => (e.id === id ? { ...e, status } : e)));
  }

  function del(id: string) {
    onChange(enquiries.filter((e) => e.id !== id));
  }

  const newCount = enquiries.filter((e) => e.status === "new").length;

  return (
    <SectionWrapper>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">User Enquiries</h2>
          {newCount > 0 && (
            <p className="text-red-300 text-sm mt-0.5">{newCount} new enquir{newCount === 1 ? "y" : "ies"} waiting</p>
          )}
        </div>
        <div className="text-[#95D5B2] text-sm">{enquiries.length} total</div>
      </div>

      <div className="space-y-4">
        {enquiries.map((e) => (
          <motion.div
            key={e.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`bg-white/10 backdrop-blur-md border rounded-2xl p-5 transition-colors ${
              e.status === "new" ? "border-red-400/25" : "border-white/15"
            }`}
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <h3 className="text-white font-semibold">{e.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[e.status]}`}>
                    {statusLabels[e.status]}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 text-sm mb-3">
                  <span className="flex items-center gap-1.5 text-[#95D5B2]">
                    <Phone className="w-3.5 h-3.5" />
                    {e.phone}
                  </span>
                  <span className="flex items-center gap-1.5 text-[#95D5B2]">
                    <Users className="w-3.5 h-3.5" />
                    Child's Age: {e.childAge}
                  </span>
                  <span className="flex items-center gap-1.5 text-[#95D5B2]/50 text-xs">
                    <Calendar className="w-3 h-3" />
                    {new Date(e.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>

                {e.message && (
                  <p className="text-[#95D5B2]/70 text-sm bg-white/5 rounded-xl px-4 py-2.5 border border-white/10">
                    "{e.message}"
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                {e.status === "new" && (
                  <button
                    onClick={() => markAs(e.id, "read")}
                    className="flex items-center gap-1 text-xs text-blue-300 border border-blue-400/30 hover:border-blue-400/60 rounded-lg px-2.5 py-1.5 transition"
                  >
                    <Eye className="w-3.5 h-3.5" /> Mark Read
                  </button>
                )}
                {e.status !== "resolved" && (
                  <button
                    onClick={() => markAs(e.id, "resolved")}
                    className="flex items-center gap-1 text-xs text-[#95D5B2] border border-[#52B788]/30 hover:border-[#52B788]/60 rounded-lg px-2.5 py-1.5 transition"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> Resolve
                  </button>
                )}
                <button
                  onClick={() => del(e.id)}
                  className="flex items-center gap-1 text-xs text-red-400 border border-red-500/20 hover:border-red-400/40 rounded-lg px-2.5 py-1.5 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {enquiries.length === 0 && <EmptyState label="No enquiries yet. They'll appear here when users submit the contact form." />}
    </SectionWrapper>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="text-center py-16 text-[#95D5B2]/60 text-sm flex flex-col items-center gap-3">
      <ChevronRight className="w-8 h-8 opacity-30" />
      {label}
    </div>
  );
}
