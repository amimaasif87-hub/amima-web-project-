import { useState } from "react";
import { motion } from "framer-motion";
import { Disc3, Loader2, Music2, Radio, Sparkles } from "lucide-react";
import type { Artwork } from "../data/artworks";
import { generateAmbientMood } from "../lib/aiMocks";
import { Button } from "./ui/button";

type Props = {
  artwork: Artwork;
};

type Mood = Awaited<ReturnType<typeof generateAmbientMood>>;

export default function AudioMoodPanel({ artwork }: Props) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [mood, setMood] = useState<Mood | null>(null);

  async function handleGenerate() {
    setIsGenerating(true);
    setMood(null);
    const result = await generateAmbientMood(artwork);
    setMood(result);
    setIsGenerating(false);
  }

  return (
    <motion.aside
      className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-ink/10 bg-white/76 p-7 shadow-paper backdrop-blur-2xl md:p-8"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-orange/20 blur-3xl" />
      <div className="absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-violet/20 blur-3xl" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="mb-7 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10">
                <Disc3 className="animate-spin-slow text-violet" size={22} />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink/54">Now tuned to</p>
                <h2 className="font-display text-3xl font-black">{artwork.title}</h2>
              </div>
            </div>
            <Radio className="text-orange" />
          </div>
          <div className="rounded-3xl border border-ink/10 bg-ink p-5 text-white">
            <div className="mb-4 flex items-center justify-between text-sm text-white/70">
              <span>{artwork.audioTrack}</span>
              <span>03:42</span>
            </div>
            <div className="flex h-24 items-end gap-2">
              {Array.from({ length: 28 }).map((_, index) => (
                <span
                  key={index}
                  className="w-full rounded-full bg-gradient-to-t from-orange to-violet opacity-75"
                  style={{
                    height: `${24 + ((index * 17) % 64)}%`,
                    animation: `equalize ${0.9 + (index % 5) * 0.16}s ease-in-out infinite alternate`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Button
            variant="secondary"
            className="w-full bg-orange py-4 font-extrabold text-white hover:bg-ink"
            onClick={handleGenerate}
            data-cursor="create"
          >
            {isGenerating ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            Generate Ambient Mood
          </Button>
          <div className="mt-5 min-h-[128px] rounded-3xl border border-ink/10 bg-white/72 p-5 text-sm leading-6 text-ink/68">
            {isGenerating ? (
              <p>Analyzing palette, brush density, luminance rhythm, and emotional temperature...</p>
            ) : mood ? (
              <div>
                <p className="mb-2 flex items-center gap-2 font-bold text-ink"><Music2 size={17} /> {mood.provider}</p>
                <p>{mood.prompt}</p>
                <p className="mt-3 text-orange">{mood.bpm} BPM / {mood.texture}</p>
              </div>
            ) : (
              <p>Press the button to simulate a Lyria/Suno generative request matched to the selected painting.</p>
            )}
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
