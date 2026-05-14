import { motion } from "framer-motion";
import { Play, WandSparkles } from "lucide-react";
import { artworks } from "../data/artworks";
import { requestRunwayLivingCanvas } from "../lib/aiMocks";

type GalleryProps = {
  activeId: string;
  onSelect: (id: string) => void;
};

export default function Gallery({ activeId, onSelect }: GalleryProps) {
  return (
    <div className="grid auto-rows-[280px] gap-4 md:grid-cols-2 xl:grid-cols-3">
      {artworks.map((artwork, index) => (
        <motion.article
          key={artwork.id}
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.58, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, rotateX: 4, rotateY: index % 2 === 0 ? -4 : 4 }}
          className={`gallery-card group relative overflow-hidden rounded-3xl border bg-white shadow-paper ${activeId === artwork.id ? "border-orange/70" : "border-ink/10"} ${index === 0 ? "md:col-span-2 md:row-span-2" : index === 3 ? "md:col-span-2" : ""}`}
          onMouseEnter={() => onSelect(artwork.id)}
          onClick={() => onSelect(artwork.id)}
          data-cursor="view"
        >
          <img src={artwork.image} alt={artwork.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          <div className={`living-layer living-${artwork.motionLayer}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/82 via-ink/22 to-white/10" />
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
            <div className="mb-4 flex gap-2">
              {artwork.palette.map((color) => (
                <span key={color} className="h-5 w-5 rounded-full border border-white/35" style={{ backgroundColor: color }} />
              ))}
            </div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-white/68">{artwork.year} / {artwork.size}</p>
                <h3 className="font-display text-3xl font-black">{artwork.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-white/72">{artwork.description}</p>
              </div>
              <button
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 bg-white/18 text-white backdrop-blur-xl transition group-hover:bg-orange group-hover:text-white"
                onClick={(event) => {
                  event.stopPropagation();
                  void requestRunwayLivingCanvas(artwork);
                  onSelect(artwork.id);
                }}
                aria-label={`Preview living canvas for ${artwork.title}`}
              >
                {activeId === artwork.id ? <WandSparkles size={19} /> : <Play size={19} />}
              </button>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
