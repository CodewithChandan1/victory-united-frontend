import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

const MEDIA_ITEMS = [
  {
    type: "image",
    src: "/assets/playofaction/WhatsApp Image 2026-04-14 at 1.21.58 PM (1).jpeg",
    title: "Training Action"
  },
  {
    type: "image", 
    src: "/assets/playofaction/WhatsApp Image 2026-04-14 at 1.21.58 PM.jpeg",
    title: "Match Moment"
  },
  // {
  //   type: "image",
  //   src: "/assets/playofaction/WhatsApp Image 2026-04-14 at 1.21.59 PM.jpeg", 
  //   title: "Team Spirit"
  // },
  // {
  //   type: "video",
  //   src: "/assets/playofaction/WhatsApp Video 2026-04-14 at 1.21.59 PM.mp4",
  //   title: "Training Highlights"
  // },
  {
    type: "video",
    src: "/assets/playofaction/WhatsApp Video 2026-04-14 at 1.22.00 PM.mp4",
    title: "Skills in Action"
  },
  {
    type: "video", 
    src: "/assets/playofaction/WhatsApp Video 2026-04-14 at 1.22.01 PM.mp4",
    title: "Match Highlights"
  },
  {
    type: "video",
    src: "/assets/playofaction/WhatsApp Video 2026-04-14 at 1.22.03 PM.mp4",
    title: "Team Practice"
  },
  {
    type: "video",
    src: "/assets/playofaction/WhatsApp Video 2026-04-14 at 1.22.06 PM.mp4", 
    title: "Victory Moments"
  }
];

export function Gallery() {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  const handleVideoClick = (index: number) => {
    const video = document.getElementById(`video-${index}`) as HTMLVideoElement;
    if (video) {
      if (video.paused) {
        video.play();
        setPlayingVideo(index);
      } else {
        video.pause();
        setPlayingVideo(null);
      }
    }
  };

  return (
    <section id="gallery" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-accent/50 via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Action Gallery</h2>
          <p className="text-lg text-muted-foreground">Moments of passion, effort, and victory.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {MEDIA_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer border border-white/40 shadow-md hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={item.type === "video" ? () => handleVideoClick(i) : undefined}
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="relative w-full h-full">
                  <video
                    id={`video-${i}`}
                    src={item.src}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    muted
                    playsInline
                    preload="metadata"
                    onEnded={() => setPlayingVideo(null)}
                  />
                  {playingVideo !== i && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                        <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300" />
              <div className="absolute inset-0 bg-primary/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/20 backdrop-blur-md border-t border-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-sm drop-shadow">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}