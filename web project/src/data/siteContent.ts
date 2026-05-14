import { Brush, Camera, Gem, Layers3, PenLine, ScrollText } from "lucide-react";

export type ArtCategory = {
  id: string;
  title: string;
  subtitle: string;
  count: string;
  image: string;
  accent: string;
  icon: typeof Brush;
};

export type ArtistProfile = {
  name: string;
  discipline: string;
  email: string;
  city: string;
  image: string;
  description: string;
};

export type Collaborator = {
  name: string;
  role: string;
  focus: string;
};

export const categories: ArtCategory[] = [
  {
    id: "paintings",
    title: "Paintings",
    subtitle: "Oil, acrylic, mixed media, and living canvas studies.",
    count: "128 works",
    image: "./images/category-paintings.svg",
    accent: "#ff6b35",
    icon: Brush,
  },
  {
    id: "drawings",
    title: "Drawings",
    subtitle: "Charcoal portraits, graphite studies, and line experiments.",
    count: "86 works",
    image: "./images/category-drawings.svg",
    accent: "#1d4ed8",
    icon: PenLine,
  },
  {
    id: "mandalas",
    title: "Mandalas",
    subtitle: "Geometric meditations, ornamental detail, and sacred symmetry.",
    count: "44 works",
    image: "./images/category-mandalas.svg",
    accent: "#9d4edd",
    icon: Gem,
  },
  {
    id: "calligraphy",
    title: "Calligraphy",
    subtitle: "Contemporary scripts, gilded letters, and expressive marks.",
    count: "52 works",
    image: "./images/category-calligraphy.svg",
    accent: "#c2410c",
    icon: ScrollText,
  },
  {
    id: "fabric",
    title: "Fabric Art",
    subtitle: "Wearable surfaces, stitched stories, and textile commissions.",
    count: "31 works",
    image: "./images/category-fabric.svg",
    accent: "#0f766e",
    icon: Layers3,
  },
  {
    id: "customized",
    title: "Customized",
    subtitle: "Portraits, gifts, murals, and collaborative client pieces.",
    count: "67 works",
    image: "./images/category-customized.svg",
    accent: "#db2777",
    icon: Camera,
  },
];

export const artists: ArtistProfile[] = [
  {
    name: "Ayesha Noor",
    discipline: "Abstract painter",
    email: "ayesha.noor@atelierverse.art",
    city: "Lahore",
    image: "./images/artist-ayesha.svg",
    description: "Creates color-field paintings that combine Pakistani textile memory with AI-assisted motion studies.",
  },
  {
    name: "Hamza Rafiq",
    discipline: "Calligraphy artist",
    email: "hamza.rafiq@atelierverse.art",
    city: "Karachi",
    image: "./images/artist-hamza.svg",
    description: "Builds contemporary calligraphy from hand-ground pigments, gold leaf, and archival scripts.",
  },
  {
    name: "Mina Farooq",
    discipline: "Mandalas and textile forms",
    email: "mina.farooq@atelierverse.art",
    city: "Islamabad",
    image: "./images/artist-mina.svg",
    description: "Maps meditative geometry into mandalas, fabric panels, and immersive installation surfaces.",
  },
];

export const collaborators: Collaborator[] = [
  {
    name: "Studio Loom",
    role: "Textile partner",
    focus: "Turns selected paintings into limited-run fabric editions.",
  },
  {
    name: "Sound Atelier",
    role: "Generative audio lab",
    focus: "Designs palette-responsive ambient tracks for each artwork.",
  },
  {
    name: "Curator Circle",
    role: "Exhibition team",
    focus: "Builds pop-up shows, buyer previews, and artist talks.",
  },
  {
    name: "Motion Archive",
    role: "AI video studio",
    focus: "Creates subtle Runway-style living canvas motion layers.",
  },
];

export const historyMoments = [
  {
    era: "Cave marks",
    title: "The first gallery was a wall of memory.",
    detail: "Early humans used pigment, line, and ritual to turn ordinary stone into shared story.",
  },
  {
    era: "Renaissance",
    title: "Perspective changed how people saw power and space.",
    detail: "Artists studied light, anatomy, architecture, and mathematics to make painting feel alive.",
  },
  {
    era: "Modernism",
    title: "The canvas became a laboratory.",
    detail: "Color, abstraction, collage, and gesture made the artist's process visible.",
  },
  {
    era: "AI era",
    title: "The artwork can now respond.",
    detail: "Today, images can trigger motion, sound, personalization, and collaborative studio systems.",
  },
];

export const quotes = [
  {
    text: "Every artist was first an amateur.",
    by: "Ralph Waldo Emerson",
    lesson: "Meaning: beginners are not behind. They are at the first honest stage of becoming an artist.",
    focus: "Start before you feel ready.",
  },
  {
    text: "Art enables us to find ourselves and lose ourselves at the same time.",
    by: "Thomas Merton",
    lesson: "Meaning: art helps you understand your own feelings while also entering a world larger than yourself.",
    focus: "Let the artwork become a mirror and a doorway.",
  },
  {
    text: "A work of art which did not begin in emotion is not art.",
    by: "Paul Cezanne",
    lesson: "Meaning: technique matters, but the first spark should be feeling, memory, pressure, or curiosity.",
    focus: "Paint from emotion, then refine with skill.",
  },
];
