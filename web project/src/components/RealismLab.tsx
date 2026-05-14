import { ChangeEvent, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ImagePlus, Loader2, MessageCircleQuestion, Newspaper, Sparkles, UploadCloud } from "lucide-react";
import { requestArtistMentorReview } from "../lib/aiMocks";
import { Button } from "./ui/button";

type MentorReview = Awaited<ReturnType<typeof requestArtistMentorReview>>;

const artNews = [
  {
    tag: "Museum",
    title: "Immersive exhibitions are changing how young visitors learn art history.",
    detail: "Major galleries are pairing physical paintings with sound, motion, and guided digital interpretation.",
  },
  {
    tag: "Market",
    title: "Collectors are paying closer attention to artist process, not only final images.",
    detail: "Sketches, studies, studio notes, and critique stories are becoming part of artwork value.",
  },
  {
    tag: "Technology",
    title: "AI critique tools are becoming studio assistants for emerging artists.",
    detail: "The strongest tools do not replace the artist; they help artists see composition, light, and intent more clearly.",
  },
];

export default function RealismLab() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [review, setReview] = useState<MentorReview | null>(null);

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setReview(null);
  }

  async function askMentor() {
    if (!file) return;
    setProcessing(true);
    setReview(null);
    const result = await requestArtistMentorReview(file.name);
    setReview(result);
    setProcessing(false);
  }

  return (
    <section id="artist-mentor" className="mx-auto max-w-7xl px-5 py-16">
      <div className="grid gap-6 rounded-[2rem] border border-ink/10 bg-white/72 p-6 shadow-paper backdrop-blur-2xl lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
        <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-[0.24em] text-orange">
            <Sparkles size={17} /> AI Artist Mentor
          </p>
          <h2 className="font-display text-5xl font-black leading-[0.92] md:text-7xl">
            Add your art and receive judgment like a senior artist.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/64">
            New artists can upload a sketch, painting, or digital artwork. The mentor studies composition, color,
            focal point, lighting, and emotional clarity, then gives practical advice to improve the piece.
          </p>

          <div className="mt-7 grid gap-3">
            {["Composition and balance", "Color harmony", "Focal point strength", "Senior artist opinion"].map((step, index) => (
              <motion.div
                key={step}
                className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white/70 p-4 text-sm font-bold text-ink/64"
                initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
              >
                <CheckCircle2 className={review || processing ? "text-orange" : "text-ink/22"} size={18} />
                {step}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[0.82fr_1.18fr]">
          <label className="group grid min-h-[430px] cursor-pointer place-items-center rounded-[2rem] border border-dashed border-ink/18 bg-white/70 p-6 text-center transition hover:-translate-y-1 hover:border-orange/70" data-cursor="create">
            <input type="file" accept="image/*" className="sr-only" onChange={onFileChange} />
            <div>
              <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-orange/10 text-orange transition group-hover:scale-110">
                <UploadCloud size={32} />
              </div>
              <h3 className="font-display text-3xl font-black">Add your artwork</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-ink/58">
                Upload your art and ask for improvement notes before showing it publicly.
              </p>
            </div>
          </label>

          <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-ink/10 bg-ink shadow-paper">
            {preview ? (
              <img
                src={preview}
                alt="Uploaded artwork for mentor review"
                className={`h-full w-full object-cover transition duration-700 ${processing ? "realism-processing" : ""} ${review ? "realism-enhanced" : ""}`}
              />
            ) : (
              <div className="grid h-full place-items-center p-8 text-center text-white/62">
                <div>
                  <ImagePlus className="mx-auto mb-4 text-orange" size={40} />
                  Your uploaded artwork appears here
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/78 via-ink/10 to-transparent" />
            {processing && <div className="realism-scan absolute inset-x-0 top-0 h-24" />}
            <div className="absolute inset-x-0 bottom-0 p-5">
              <Button
                className="w-full py-4 font-extrabold disabled:bg-white/20 disabled:text-white/50"
                disabled={!file || processing}
                onClick={askMentor}
                data-cursor="create"
              >
                {processing ? <Loader2 className="animate-spin" size={20} /> : <MessageCircleQuestion size={20} />}
                {processing ? "Asking mentor..." : review ? "Review generated" : "Ask AI mentor"}
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              className="rounded-[2rem] border border-ink/10 bg-white/82 p-6 shadow-sm"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-violet">Mentor judgment</p>
              {processing ? (
                <p className="flex items-center gap-3 text-ink/62">
                  <Loader2 className="animate-spin text-orange" size={20} />
                  Reviewing visual hierarchy, brush confidence, and improvement path...
                </p>
              ) : review ? (
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-white">
                      {review.provider}
                    </span>
                    <span className="rounded-full bg-orange/12 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-orange">
                      Score {review.score}/100
                    </span>
                  </div>
                  <p className="text-lg leading-8 text-ink/70">{review.summary}</p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <FeedbackList title="Strengths" items={review.strengths} />
                    <FeedbackList title="Improve next" items={review.improvements} />
                  </div>
                  <div className="mt-5 rounded-2xl bg-violet/10 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">Ask a senior artist</p>
                    <p className="mt-2 text-sm leading-6 text-ink/68">{review.seniorOpinion}</p>
                  </div>
                </div>
              ) : (
                <p className="text-ink/62">
                  Upload artwork and press the mentor button to receive critique, improvement steps, and a senior-artist style opinion.
                </p>
              )}
            </motion.div>

            <motion.div
              className="rounded-[2rem] border border-ink/10 bg-ink p-6 text-white shadow-paper"
              initial={{ opacity: 0, x: 34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-[0.2em] text-orange">
                <Newspaper size={17} /> Art world news
              </p>
              <div className="space-y-4">
                {artNews.map((news) => (
                  <article key={news.title} className="rounded-3xl border border-white/10 bg-white/8 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-orange">{news.tag}</p>
                    <h3 className="mt-2 font-display text-2xl font-black leading-tight">{news.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/66">{news.detail}</p>
                  </article>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeedbackList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-orange/10 p-4">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-orange">{title}</p>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-ink/68">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
