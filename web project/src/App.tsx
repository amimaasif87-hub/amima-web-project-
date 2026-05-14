import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  AudioLines,
  Brush,
  ChevronDown,
  Eye,
  GalleryHorizontalEnd,
  Loader2,
  Mail,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  UserRound,
  Users,
  WandSparkles,
  X,
} from "lucide-react";
import { artworks } from "./data/artworks";
import { artists, categories, collaborators, historyMoments, quotes } from "./data/siteContent";
import Gallery from "./components/Gallery";
import RealismLab from "./components/RealismLab";
import Studio from "./pages/Studio";
import CustomCursor from "./components/CustomCursor";
import AudioMoodPanel from "./components/AudioMoodPanel";
import { Button } from "./components/ui/button";
import { generatePerspectiveOracle, type PerspectiveLensId } from "./lib/aiMocks";

type Page = "home" | "studio";

const navItems = ["Home", "Categories", "Artists", "History", "Contact"];

const perspectiveLenses = {
  collector: {
    label: "Collector",
    headline: "Collect art by learning how it keeps looking back.",
    body: "The Perspective Oracle reframes the gallery around rarity, wall presence, emotional afterimage, and artist story, so collecting feels thoughtful instead of transactional.",
  },
  artist: {
    label: "Artist",
    headline: "Enter the gallery through the decisions behind the brush.",
    body: "The site becomes a process map: brush pressure, color risk, negative space, and studio discipline are surfaced before price or decoration.",
  },
  dreamer: {
    label: "Dreamer",
    headline: "Visit a gallery that changes the way you look.",
    body: "AtelierVerse uses an AI Perspective Oracle to transform the visit from browsing products into seeing art through memory, mood, sound, and imagination.",
  },
} satisfies Record<PerspectiveLensId, { label: string; headline: string; body: string }>;

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [activeArtworkId, setActiveArtworkId] = useState(artworks[0].id);
  const [introVisible, setIntroVisible] = useState(true);
  const [oracleOpen, setOracleOpen] = useState(false);
  const [oracleLoading, setOracleLoading] = useState(false);
  const [activeLens, setActiveLens] = useState<PerspectiveLensId>("dreamer");
  const [oracleResult, setOracleResult] = useState<Awaited<ReturnType<typeof generatePerspectiveOracle>> | null>(null);
  const activeArtwork = useMemo(
    () => artworks.find((artwork) => artwork.id === activeArtworkId) ?? artworks[0],
    [activeArtworkId]
  );
  const currentLens = perspectiveLenses[activeLens];

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroVisible(false), 2800);
    return () => window.clearTimeout(timer);
  }, []);

  function scrollToSection(id: string) {
    setPage("home");
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 30);
  }

  async function activatePerspective(lens: PerspectiveLensId) {
    setActiveLens(lens);
    setOracleOpen(true);
    setOracleLoading(true);
    setOracleResult(null);
    const result = await generatePerspectiveOracle(lens);
    setOracleResult(result);
    setOracleLoading(false);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <BrandRevealOverlay visible={introVisible} />
      <PerspectiveOraclePopup
        activeLens={activeLens}
        loading={oracleLoading}
        open={oracleOpen}
        result={oracleResult}
        onClose={() => setOracleOpen(false)}
        onSelect={(lens) => void activatePerspective(lens)}
      />
      <CustomCursor />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-80">
        <div className="absolute left-[-7rem] top-24 h-72 w-72 rounded-full bg-orange/18 blur-3xl" />
        <div className="absolute right-[-6rem] top-80 h-80 w-80 rounded-full bg-violet/14 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-300/12 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/78 shadow-sm backdrop-blur-2xl">
        <div className="bg-ink px-5 py-2 text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between text-xs font-bold uppercase tracking-[0.18em]">
            <span>Immersive living art gallery</span>
            <span className="hidden items-center gap-2 sm:flex">PKR <ChevronDown size={14} /></span>
          </div>
        </div>

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <button className="group flex items-center gap-3" onClick={() => setPage("home")} data-cursor="view">
            <span className="relative grid h-14 w-14 place-items-center overflow-hidden rounded-2xl bg-white shadow-paper">
              <span className="absolute inset-2 rounded-full bg-[conic-gradient(from_90deg,#ff6b35,#9d4edd,#06b6d4,#ff6b35)] blur-[2px]" />
              <GalleryHorizontalEnd className="relative text-white drop-shadow" size={22} />
            </span>
            <span className="text-left">
              <span className="block font-display text-3xl font-black leading-none">AtelierVerse</span>
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-clay">Living Art Gallery</span>
            </span>
          </button>

          <div className="hidden items-center gap-1 rounded-full border border-ink/10 bg-white/70 p-1 shadow-paper lg:flex">
            {navItems.map((item) => (
              <button
                key={item}
                className="rounded-full px-4 py-2 text-sm font-extrabold text-ink/68 transition hover:bg-ink hover:text-white"
                onClick={() => scrollToSection(item === "Home" ? "top" : item.toLowerCase())}
              >
                {item}
              </button>
            ))}
            <button className={tabClass(page === "studio")} onClick={() => setPage("studio")}>Studio</button>
          </div>

          <div className="flex items-center gap-2">
            <button className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/70 shadow-paper" aria-label="Search">
              <Search size={19} />
            </button>
            <button className="hidden h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/70 shadow-paper sm:grid" aria-label="Account">
              <UserRound size={19} />
            </button>
            <button className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white shadow-paper" aria-label="Saved works">
              <ShoppingBag size={19} />
            </button>
            <button className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/70 shadow-paper lg:hidden" aria-label="Menu">
              <Menu size={19} />
            </button>
          </div>
        </nav>
      </header>

      {page === "home" ? (
        <motion.main
          id="top"
          key="home"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_0.92fr] lg:py-16">
            <div className="flex min-h-[620px] flex-col justify-between rounded-[2rem] border border-white/80 bg-white/74 p-7 shadow-paper backdrop-blur-2xl md:p-10">
              <div>
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/10 px-4 py-2 text-sm font-bold text-orange">
                  <WandSparkles size={16} />
                  Perspective Oracle active / {currentLens.label} lens
                </div>
                <h1 className="max-w-4xl font-display text-6xl font-black leading-[0.9] tracking-normal md:text-8xl">
                  {currentLens.headline}
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/66">
                  {currentLens.body}
                </p>
                <div className="mt-8 rounded-[2rem] border border-ink/10 bg-white/72 p-4 shadow-sm backdrop-blur-xl">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-clay">
                      <Eye size={16} /> Choose how to see
                    </p>
                    <span className="hidden rounded-full bg-ink px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-white sm:inline-flex">
                      AI docent
                    </span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {(Object.keys(perspectiveLenses) as PerspectiveLensId[]).map((lens) => (
                      <button
                        key={lens}
                        className={`rounded-2xl border px-4 py-3 text-left transition ${
                          activeLens === lens
                            ? "border-orange bg-orange text-white shadow-ember"
                            : "border-ink/10 bg-white/70 text-ink hover:-translate-y-1 hover:border-orange/40"
                        }`}
                        onClick={() => void activatePerspective(lens)}
                        data-cursor="create"
                      >
                        <span className="block text-sm font-black">{perspectiveLenses[lens].label}</span>
                        <span className={activeLens === lens ? "text-xs text-white/76" : "text-xs text-ink/52"}>
                          Reframe the visit
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-[auto_auto_1fr] sm:items-center">
                <Button onClick={() => void activatePerspective(activeLens)} data-cursor="create">
                  Shift my perspective <WandSparkles size={18} />
                </Button>
                <Button variant="secondary" onClick={() => scrollToSection("categories")} data-cursor="view">
                  Explore categories <ArrowUpRight size={18} />
                </Button>
                <div className="rounded-3xl border border-ink/10 bg-white/70 p-4 text-sm font-semibold text-ink/62">
                  417 works / 23 artists / 3 AI lenses / brush-reveal intro
                </div>
              </div>
            </div>

            <HeroShowcase activeLens={activeLens} onOracle={() => void activatePerspective(activeLens)} />
          </section>

          <section className="mx-auto max-w-7xl px-5 pb-10">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["01", "Paint-brush reveal", "The website opens by painting its own name across the page like a studio signature."],
                ["02", "Perspective Oracle", "AI changes the visitor's lens: collector, artist, or dreamer, then reframes the whole visit."],
                ["03", "Living gallery", "Art cards tilt in 3D, breathe on hover, and trigger audio moods and studio actions."],
              ].map(([number, title, detail]) => (
                <motion.div
                  key={title}
                  className="rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-paper backdrop-blur-xl"
                  whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                >
                  <span className="text-sm font-black text-orange">{number}</span>
                  <h3 className="mt-3 font-display text-2xl font-black">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/60">{detail}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <RealismLab />

          <CategoryExplorer />

          <section id="gallery" className="mx-auto max-w-7xl px-5 py-14">
            <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-[0.24em] text-violet">
                  <AudioLines size={17} /> Synesthetic Gallery
                </p>
                <h2 className="font-display text-4xl font-black md:text-6xl">Featured living works</h2>
              </div>
              <p className="max-w-xl text-ink/58">
                Hover a painting to wake its motion layer. Select one to retune the ambient player and mock AI mood generator.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
              <Gallery activeId={activeArtworkId} onSelect={setActiveArtworkId} />
              <AudioMoodPanel artwork={activeArtwork} />
            </div>
          </section>

          <ArtistsSection />
          <CollaboratorsSection />
          <HistoryAndQuotes />

          <section id="contact" className="mx-auto max-w-7xl px-5 py-16">
            <div className="grid gap-6 rounded-[2rem] border border-ink/10 bg-ink p-7 text-white shadow-paper md:grid-cols-[1fr_auto] md:items-center md:p-10">
              <div>
                <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-orange">Contact the gallery</p>
                <h2 className="font-display text-4xl font-black md:text-6xl">Commission, register, or collaborate.</h2>
                <p className="mt-4 max-w-2xl leading-7 text-white/65">
                  Artists can register portfolios, collectors can request custom work, and collaborators can pitch
                  sound, motion, textile, or exhibition partnerships.
                </p>
              </div>
              <Button variant="secondary" className="bg-white text-ink hover:bg-orange hover:text-white">
                <Mail size={18} /> hello@atelierverse.art
              </Button>
            </div>
          </section>
        </motion.main>
      ) : (
        <Studio key="studio" onBack={() => setPage("home")} />
      )}
    </div>
  );
}

function BrandRevealOverlay({ visible }: { visible: boolean }) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-[#fff8eb]"
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-x-0 top-1/2 h-32 -translate-y-1/2 bg-gradient-to-r from-transparent via-orange/28 to-transparent"
        initial={{ x: "-120%", rotate: -4 }}
        animate={{ x: "120%", rotate: -4 }}
        transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="relative text-center"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="paint-stroke-word mx-auto">
          <h1 className="font-display text-6xl font-black leading-none text-ink md:text-9xl">AtelierVerse</h1>
        </div>
        <motion.div
          className="absolute -right-10 top-0 hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-black text-white shadow-paper md:flex"
          initial={{ x: -360, y: 80, rotate: -22 }}
          animate={{ x: 0, y: 0, rotate: -8 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Brush size={17} /> painted live
        </motion.div>
        <p className="mt-6 text-sm font-black uppercase tracking-[0.34em] text-clay">
          Living Art Gallery
        </p>
      </motion.div>
    </motion.div>
  );
}

function PerspectiveOraclePopup({
  activeLens,
  loading,
  onClose,
  onSelect,
  open,
  result,
}: {
  activeLens: PerspectiveLensId;
  loading: boolean;
  onClose: () => void;
  onSelect: (lens: PerspectiveLensId) => void;
  open: boolean;
  result: Awaited<ReturnType<typeof generatePerspectiveOracle>> | null;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/28 px-5 backdrop-blur-md">
      <motion.div
        className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-white/80 bg-[#fffaf1]/95 p-6 shadow-[0_40px_120px_rgba(23,18,15,0.24)] md:p-8"
        initial={{ opacity: 0, y: 36, scale: 0.92, rotateX: 12 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        transition={{ type: "spring", stiffness: 170, damping: 18 }}
      >
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-orange/24 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-violet/20 blur-3xl" />
        <button
          className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white/80 text-ink"
          onClick={onClose}
          aria-label="Close Perspective Oracle"
        >
          <X size={18} />
        </button>
        <div className="relative z-10">
          <p className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-[0.24em] text-orange">
            <WandSparkles size={17} /> Perspective Oracle
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-black leading-tight md:text-6xl">
            The website changes the visitor before it shows the artwork.
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {(Object.keys(perspectiveLenses) as PerspectiveLensId[]).map((lens) => (
              <button
                key={lens}
                className={`rounded-3xl border p-4 text-left transition ${
                  activeLens === lens
                    ? "border-orange bg-orange text-white shadow-ember"
                    : "border-ink/10 bg-white/70 text-ink hover:-translate-y-1"
                }`}
                onClick={() => onSelect(lens)}
              >
                <span className="block font-display text-2xl font-black">{perspectiveLenses[lens].label}</span>
                <span className={activeLens === lens ? "text-sm text-white/76" : "text-sm text-ink/54"}>
                  AI viewing lens
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-ink/10 bg-white/74 p-5">
            {loading ? (
              <div className="flex items-center gap-3 text-ink/64">
                <Loader2 className="animate-spin text-orange" size={22} />
                Reading color memory, intent, emotional tempo, and visitor lens...
              </div>
            ) : result ? (
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-ink px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-white">
                    {result.provider}
                  </span>
                  <span className="rounded-full bg-orange/12 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-orange">
                    {result.endpoint}
                  </span>
                </div>
                <h3 className="font-display text-3xl font-black">{result.title}</h3>
                <p className="mt-3 text-lg leading-8 text-ink/70">{result.insight}</p>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl bg-orange/10 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-orange">Suggested route</p>
                    <p className="mt-2 text-sm leading-6 text-ink/68">{result.route}</p>
                  </div>
                  <div className="rounded-2xl bg-violet/10 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">AI signal</p>
                    <p className="mt-2 text-sm leading-6 text-ink/68">{result.signal}</p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function HeroShowcase({ activeLens, onOracle }: { activeLens: PerspectiveLensId; onOracle: () => void }) {
  return (
    <div className="hero-scene relative min-h-[620px] rounded-[2rem] border border-white/80 bg-white/60 p-5 shadow-paper backdrop-blur-2xl">
      <motion.div
        className="absolute left-5 right-14 top-8 overflow-hidden rounded-[2rem] shadow-paper"
        initial={{ rotateY: -14, rotateX: 8, y: 20 }}
        animate={{ rotateY: -8, rotateX: 4, y: [12, -2, 12] }}
        transition={{ y: { duration: 6, repeat: Infinity, ease: "easeInOut" }, rotateY: { duration: 0.8 }, rotateX: { duration: 0.8 } }}
      >
        <img src={categories[0].image} alt="Abstract painting category" className="h-[390px] w-full object-cover" />
        <div className="living-layer living-embers opacity-60" />
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-4 w-[62%] overflow-hidden rounded-[1.75rem] border-8 border-white bg-white shadow-paper"
        initial={{ rotateZ: 5, y: 30 }}
        animate={{ rotateZ: 3, y: [8, -10, 8] }}
        transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
      >
        <img src={categories[2].image} alt="Mandala art category" className="h-56 w-full object-cover" />
      </motion.div>
      <motion.div
        className="absolute bottom-8 left-7 max-w-[270px] rounded-3xl border border-ink/10 bg-white/86 p-5 shadow-paper backdrop-blur-xl"
        whileHover={{ scale: 1.04, rotate: -1 }}
      >
        <p className="text-xs font-black uppercase tracking-[0.2em] text-clay">Perspective card</p>
        <h2 className="mt-2 font-display text-3xl font-black">{perspectiveLenses[activeLens].label} view</h2>
        <p className="mt-3 text-sm leading-6 text-ink/62">Tap the oracle to make the site explain art through this lens.</p>
        <button
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-black text-white transition hover:bg-orange"
          onClick={onOracle}
          data-cursor="create"
        >
          Open popup <WandSparkles size={15} />
        </button>
      </motion.div>
      <motion.div
        className="absolute right-8 top-7 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-ink shadow-paper"
        animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      >
        brush-written entrance
      </motion.div>
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/70" />
    </div>
  );
}

function CategoryExplorer() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-8 text-center">
        <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-clay">Welcome to AtelierVerse</p>
        <h2 className="font-display text-5xl font-black md:text-7xl">Art categories</h2>
        <p className="mx-auto mt-4 max-w-2xl text-ink/58">Choose a type of art, explore available works, or register a custom commission.</p>
      </div>
      <div className="grid auto-rows-[320px] gap-5 md:grid-cols-3">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.article
              key={category.id}
              className={`category-card group relative overflow-hidden rounded-[2rem] bg-white shadow-paper ${index === 0 ? "md:col-span-2" : ""}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10, rotateX: 5, rotateY: index % 2 === 0 ? -5 : 5 }}
              data-cursor="view"
            >
              <img src={category.image} alt={`${category.title} category`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/24 to-white/8" />
              <div className="absolute inset-5 rounded-[1.5rem] border border-white/42" />
              <div className="absolute left-6 top-6 grid h-14 w-14 place-items-center rounded-full bg-white/90 text-ink shadow-paper">
                <Icon size={22} />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="text-sm font-bold text-white/72">{category.count}</p>
                <h3 className="mt-1 font-display text-4xl font-black">{category.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/72">{category.subtitle}</p>
                <button
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-ink transition group-hover:bg-orange group-hover:text-white"
                  onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Explore <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function ArtistsSection() {
  return (
    <section id="artists" className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-[0.24em] text-orange">
            <Users size={17} /> Registered Artists
          </p>
          <h2 className="font-display text-5xl font-black md:text-7xl">Artist directory</h2>
        </div>
        <p className="max-w-xl text-ink/58">Each profile gives collectors enough detail to understand the artist, their practice, and how to contact them.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {artists.map((artist, index) => (
          <motion.article
            key={artist.email}
            className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white/76 shadow-paper backdrop-blur-xl"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -8 }}
          >
            <img src={artist.image} alt={artist.name} className="h-72 w-full object-cover" />
            <div className="p-6">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-clay">{artist.city} / {artist.discipline}</p>
              <h3 className="mt-3 font-display text-3xl font-black">{artist.name}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/62">{artist.description}</p>
              <a className="mt-5 inline-flex items-center gap-2 text-sm font-black text-orange" href={`mailto:${artist.email}`}>
                <Mail size={16} /> {artist.email}
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function CollaboratorsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="rounded-[2rem] border border-ink/10 bg-white/66 p-6 shadow-paper backdrop-blur-2xl md:p-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-violet">Collaborative practice</p>
            <h2 className="font-display text-5xl font-black md:text-7xl">People working together</h2>
          </div>
          <p className="max-w-lg text-ink/58">The website frames technology as a studio assistant and human partners as the creative network.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {collaborators.map((person) => (
            <motion.div
              key={person.name}
              className="rounded-3xl border border-ink/10 bg-white/80 p-5 shadow-sm"
              whileHover={{ y: -7, rotate: -1 }}
            >
              <p className="text-xs font-black uppercase tracking-[0.2em] text-orange">{person.role}</p>
              <h3 className="mt-4 font-display text-2xl font-black">{person.name}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/60">{person.focus}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HistoryAndQuotes() {
  return (
    <section id="history" className="mx-auto grid max-w-7xl gap-6 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[2rem] border border-ink/10 bg-white/72 p-7 shadow-paper backdrop-blur-xl md:p-10">
        <p className="mb-3 text-sm font-black uppercase tracking-[0.24em] text-clay">A short history of art</p>
        <h2 className="font-display text-5xl font-black md:text-7xl">From pigment to pixels</h2>
        <div className="mt-8 space-y-5">
          {historyMoments.map((moment) => (
            <div key={moment.era} className="grid gap-4 rounded-3xl border border-ink/10 bg-white/70 p-5 md:grid-cols-[140px_1fr]">
              <span className="text-sm font-black uppercase tracking-[0.18em] text-orange">{moment.era}</span>
              <div>
                <h3 className="font-display text-2xl font-black">{moment.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/60">{moment.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-5">
        {quotes.map((quote, index) => (
          <motion.blockquote
            key={quote.text}
            className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white/78 p-7 shadow-paper backdrop-blur-xl"
            initial={{ opacity: 0, x: index % 2 === 0 ? -90 : 90 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.72, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-3xl font-black leading-tight">"{quote.text}"</p>
            <footer className="mt-5 text-sm font-black uppercase tracking-[0.2em] text-violet">{quote.by}</footer>
            <QuoteTutor quote={quote} index={index} />
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

function QuoteTutor({ quote, index }: { quote: (typeof quotes)[number]; index: number }) {
  return (
    <div className="quote-tutor-stage mt-6 rounded-3xl border border-ink/10 bg-[#fff8eb] p-4">
      <div className="grid gap-4 sm:grid-cols-[116px_1fr] sm:items-center">
        <div className="quote-tutor-person" style={{ animationDelay: `${index * 0.2}s` }}>
          <div className="quote-tutor-head">
            <span className="quote-eye quote-eye-left" />
            <span className="quote-eye quote-eye-right" />
            <span className="quote-mouth" />
          </div>
          <div className="quote-tutor-body" />
          <div className="quote-pointer" />
        </div>
        <div className="quote-board">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-orange">Tutor explains the quote</p>
          <p className="quote-type-line text-sm font-bold leading-6 text-ink/72" style={{ animationDelay: `${index * 0.35}s` }}>
            {quote.lesson}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-white">
              {quote.focus}
            </span>
            <span className="quote-speaking-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function tabClass(active: boolean) {
  return [
    "rounded-full px-4 py-2 text-sm font-extrabold transition",
    active ? "bg-ink text-white" : "text-ink/68 hover:bg-ink hover:text-white",
  ].join(" ");
}
