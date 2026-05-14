import { ChangeEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, ImagePlus, Loader2, Sparkles, UploadCloud } from "lucide-react";
import { transformPhotoIntoArtistStyle } from "../lib/aiMocks";
import { Button } from "../components/ui/button";

type StudioProps = {
  onBack: () => void;
};

export default function Studio({ onBack }: StudioProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [complete, setComplete] = useState(false);

  const progress = useMemo(() => (complete ? 100 : processing ? 68 : file ? 22 : 0), [complete, processing, file]);

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setComplete(false);
  }

  async function runApprentice() {
    if (!file) return;
    setProcessing(true);
    setComplete(false);
    await transformPhotoIntoArtistStyle(file.name);
    setProcessing(false);
    setComplete(true);
  }

  return (
    <motion.main
      className="mx-auto max-w-7xl px-5 py-12 lg:py-16"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <Button variant="ghost" className="mb-8 px-4 py-2" onClick={onBack}>
        <ArrowLeft size={17} /> Back to gallery
      </Button>

      <section className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[2rem] border border-ink/10 bg-white/74 p-7 shadow-paper backdrop-blur-2xl md:p-10">
          <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.24em] text-orange">
            <Sparkles size={17} /> Style Apprentice
          </p>
          <h1 className="font-display text-5xl font-black leading-[0.92] md:text-7xl">
            Train the brush. Keep the artist.
          </h1>
          <p className="mt-7 text-lg leading-8 text-ink/66">
            Upload a personal photo and the apprentice simulates learning the painter's brushwork, chromatic rhythm,
            and canvas texture before returning a transformed preview.
          </p>

          <div className="mt-9 rounded-3xl border border-ink/10 bg-white/70 p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between text-sm font-bold">
              <span>Apprentice pipeline</span>
              <span className="text-orange">{progress}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-gradient-to-r from-violet to-orange transition-all duration-700" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-5 space-y-3 text-sm text-ink/62">
              {["Source image mapped", "Brushwork corpus sampled", "Style field synthesized", "Painterly preview rendered"].map((stage, index) => (
                <div key={stage} className="flex items-center gap-3">
                  <CheckCircle2 size={17} className={progress >= (index + 1) * 25 ? "text-orange" : "text-ink/20"} />
                  {stage}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="group grid min-h-[420px] cursor-pointer place-items-center rounded-[2rem] border border-dashed border-ink/18 bg-white/70 p-6 text-center shadow-paper backdrop-blur-2xl transition hover:border-orange/70" data-cursor="create">
            <input type="file" accept="image/*" className="sr-only" onChange={onFileChange} />
            <div>
              <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-orange/10 text-orange transition group-hover:scale-110">
                <UploadCloud size={32} />
              </div>
              <h2 className="font-display text-3xl font-black">Upload source</h2>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-ink/58">
                Choose a portrait, room, object, or landscape to reinterpret through the painter's style.
              </p>
            </div>
          </label>

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-ink/10 bg-white/72 shadow-paper">
            {preview ? (
              <img src={preview} alt="Uploaded preview" className={`h-full w-full object-cover ${complete ? "studio-finished" : processing ? "studio-processing" : ""}`} />
            ) : (
              <div className="grid h-full place-items-center p-8 text-center text-ink/50">
                <ImagePlus className="mx-auto mb-4 text-violet" size={38} />
                Awaiting an image
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/42 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <Button
                disabled={!file || processing}
                onClick={runApprentice}
                className="w-full py-4 font-extrabold disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-ink/40"
                data-cursor="create"
              >
                {processing ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                {processing ? "Learning brushwork..." : complete ? "Render complete" : "Begin Style Transfer"}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
