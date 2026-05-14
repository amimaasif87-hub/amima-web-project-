import type { Artwork } from "../data/artworks";

export type PerspectiveLensId = "collector" | "artist" | "dreamer";

export async function generatePerspectiveOracle(lens: PerspectiveLensId) {
  await wait(900);

  const result = {
    collector: {
      title: "Collector Lens Activated",
      insight: "Do not scan the gallery for decoration. Look for the work that keeps changing after you look away.",
      route: "Start with texture, then story, then artist contact.",
      signal: "AI weighs rarity, emotional pull, palette confidence, and long-term wall presence.",
    },
    artist: {
      title: "Artist Lens Activated",
      insight: "Do not ask what the painting is. Ask which decisions the painter refused to hide.",
      route: "Start with brushwork, then process, then the Studio apprentice.",
      signal: "AI traces gesture, negative space, rhythm, and moments where control becomes instinct.",
    },
    dreamer: {
      title: "Dreamer Lens Activated",
      insight: "Do not visit the site as a shop. Enter it as a room that changes your mood.",
      route: "Start with sound, then motion, then the artwork that feels like a memory.",
      signal: "AI reads color temperature, symbolic charge, ambient audio fit, and poetic resonance.",
    },
  } satisfies Record<PerspectiveLensId, { title: string; insight: string; route: string; signal: string }>;

  return {
    provider: "Mock Perspective Oracle",
    endpoint: "/api/ai/perspective-oracle",
    ...result[lens],
  };
}

export async function generateAmbientMood(artwork: Artwork) {
  await wait(950);

  return {
    provider: "Mock Lyria/Suno bridge",
    endpoint: "/api/ai/audio/generate",
    prompt: `Analyze palette ${artwork.palette.join(", ")} and compose ${artwork.mood} ambient music for ${artwork.title}.`,
    track: artwork.audioTrack,
    bpm: artwork.accent === "orange" ? 92 : 64,
    texture: artwork.accent === "orange" ? "analog pulse, ceramic percussion" : "spectral pads, bowed glass",
  };
}

export async function requestRunwayLivingCanvas(artwork: Artwork) {
  await wait(700);

  return {
    provider: "Mock Runway video expansion",
    endpoint: "/api/ai/video/living-canvas",
    prompt: `Animate a painterly ${artwork.motionLayer} layer over ${artwork.title} with subtle gallery-grade motion.`,
  };
}

export async function transformPhotoIntoArtistStyle(fileName: string) {
  await wait(2400);

  return {
    provider: "Mock style-transfer apprentice",
    endpoint: "/api/ai/style-apprentice",
    source: fileName,
    stages: [
      "Mapping edges and facial geometry",
      "Learning brush velocity from painter corpus",
      "Repainting with violet/orange chromatic bias",
      "Adding archival canvas grain",
    ],
  };
}

export async function requestArtistMentorReview(fileName: string) {
  await wait(1800);

  return {
    provider: "Mock AI Artist Mentor",
    endpoint: "/api/ai/artist-mentor-review",
    source: fileName,
    score: 82,
    summary: "The artwork has a strong central idea and promising color instinct. The next improvement is to make the focal point clearer and simplify the background rhythm.",
    strengths: ["expressive color choice", "confident main subject", "good emotional direction"],
    improvements: ["clarify light source", "reduce competing edges", "add stronger foreground-background separation"],
    seniorOpinion: "A senior artist would likely ask you to protect the strongest area of the work and remove anything that does not support it.",
  };
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}
