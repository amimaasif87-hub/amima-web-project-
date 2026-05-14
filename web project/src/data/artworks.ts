export type Artwork = {
  id: string;
  title: string;
  year: string;
  size: string;
  mood: string;
  palette: string[];
  accent: "violet" | "orange";
  description: string;
  image: string;
  audioTrack: string;
  motionLayer: "clouds" | "water" | "embers";
  gridClass: string;
};

export const artworks: Artwork[] = [
  {
    id: "nocturne-tide",
    title: "Nocturne Tide",
    year: "2026",
    size: "48 x 60 in",
    mood: "luminous, tidal, contemplative",
    palette: ["#10131f", "#314d63", "#9d4edd", "#f2f0e6"],
    accent: "violet",
    description: "A moonlit coastline where violet reflections seem to move before the eye can name them.",
    image: "./images/art-nocturne-tide.svg",
    audioTrack: "Violet Tides - generative pads and bowed glass",
    motionLayer: "water",
    gridClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "orange-hour",
    title: "Orange Hour",
    year: "2025",
    size: "36 x 48 in",
    mood: "warm, ecstatic, city-lit",
    palette: ["#ff6b35", "#f7b267", "#241414", "#fff3da"],
    accent: "orange",
    description: "A molten city study built from heat, speed, and the last readable light of evening.",
    image: "./images/art-orange-hour.svg",
    audioTrack: "Dopamine Street - low pulse and bright mallets",
    motionLayer: "embers",
    gridClass: "md:col-span-1 md:row-span-2",
  },
  {
    id: "cloud-memory",
    title: "Cloud Memory",
    year: "2026",
    size: "30 x 40 in",
    mood: "soft, airy, dissolving",
    palette: ["#e8edf2", "#a7b6c8", "#564787", "#07070a"],
    accent: "violet",
    description: "A suspended atmosphere study where cloud forms drift like half-remembered rooms.",
    image: "./images/art-cloud-memory.svg",
    audioTrack: "Sky Archive - granular choir and soft tape",
    motionLayer: "clouds",
    gridClass: "md:col-span-1",
  },
  {
    id: "garden-signal",
    title: "Garden Signal",
    year: "2024",
    size: "54 x 42 in",
    mood: "electric, botanical, alert",
    palette: ["#12251d", "#2dd4bf", "#9d4edd", "#ff6b35"],
    accent: "orange",
    description: "A botanical abstraction tuned like a radio between natural color and digital afterimage.",
    image: "./images/art-garden-signal.svg",
    audioTrack: "Photosynthetic Bass - humid drones and plucked synth",
    motionLayer: "embers",
    gridClass: "md:col-span-2",
  },
];
