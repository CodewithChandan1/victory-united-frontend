import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { api, type Player as ApiPlayer } from "@/services/api";

// Convert API Player to component Player type
interface Player {
  id: string;
  name: string;
  age: string;
  pos: string;
  img: string;
}

const convertApiPlayer = (apiPlayer: ApiPlayer): Player => ({
  id: apiPlayer._id,
  name: apiPlayer.name,
  age: apiPlayer.ageGroup,
  pos: apiPlayer.position,
  img: apiPlayer.imageUrl || "/assets/images/12/Ayushunder12.jpeg"
});

// Fallback data in case API fails
const FALLBACK_PLAYERS = [
  { id: "1", name: "Ayush", age: "U-12", pos: "Forward", img: "/assets/images/12/Ayushunder12.jpeg" },
  { id: "2", name: "Vismaad", age: "U-12", pos: "Midfielder", img: "/assets/images/12/Vismaad12.jpeg" },
  { id: "3", name: "Jeet", age: "U-12", pos: "Defender", img: "/assets/images/12/jeet12.jpeg" },
  { id: "4", name: "Medant", age: "U-12", pos: "Goalkeeper", img: "/assets/images/12/medant12.jpeg" },
  { id: "5", name: "Shivdeep", age: "U-12", pos: "Forward", img: "/assets/images/12/shivdeep12.jpeg" },
  { id: "6", name: "Aman", age: "U-14", pos: "Midfielder", img: "/assets/images/14/aman14.jpeg" },
  { id: "7", name: "Kabir", age: "U-14", pos: "Forward", img: "/assets/images/14/kabir14.jpeg" },
  { id: "8", name: "Lakshay", age: "U-14", pos: "Defender", img: "/assets/images/14/lakshay14.jpeg" },
  { id: "9", name: "Lakshay2", age: "U-14", pos: "Goalkeeper", img: "/assets/images/14/lakshay142.jpeg" },
  { id: "10", name: "Manan", age: "U-14", pos: "Forward", img: "/assets/images/14/manan14.jpeg" },
  { id: "11", name: "Rudra", age: "U-17", pos: "Midfielder", img: "/assets/images/17/rudra17.jpeg" },
  { id: "12", name: "Arman", age: "U-19", pos: "Forward", img: "/assets/images/19/arman19.jpeg" },
  { id: "13", name: "Vishu", age: "U-19", pos: "Defender", img: "/assets/images/19/vishu19.jpeg" },
];

export function Players() {
  const [activeTab, setActiveTab] = useState("All");
  const [players, setPlayers] = useState<Player[]>(FALLBACK_PLAYERS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await api.players.getPlayers({ limit: 50 });
        const apiPlayers = response.players || [];
        if (apiPlayers.length > 0) {
          setPlayers(apiPlayers.map(convertApiPlayer));
        }
      } catch (error) {
        console.error('Failed to fetch players:', error);
        // Keep fallback data on error
      } finally {
        setLoading(false);
      }
    };

    fetchPlayers();
  }, []);

  // Get unique age groups from players
  const ageGroups = Array.from(new Set(players.map(p => p.age))).sort();
  const TABS = ["All", ...ageGroups];

  const filteredPlayers =
    activeTab === "All" ? players : players.filter((p) => p.age === activeTab);

  return (
    <section id="players" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/15 via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold mb-4">Our Players</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet the rising stars of Victory United. Grouped by age brackets to ensure targeted development.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 backdrop-blur-sm",
                activeTab === tab
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-white/60 text-foreground border border-white/70 hover:border-primary hover:text-primary hover:bg-white/80"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPlayers.map((player) => (
              <motion.div
                key={player.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-white/60"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={player.img}
                    alt={player.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-white/30 backdrop-blur-md border-t border-white/40">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-lg text-[#081C15]">{player.name}</h3>
                    <span className="bg-primary/80 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-bold">
                      {player.age}
                    </span>
                  </div>
                  <p className="text-sm text-[#2D6A4F] font-semibold">{player.pos}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
