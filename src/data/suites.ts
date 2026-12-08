/** Rooms and suites. Photos for each are in src/data/photos.ts (SUITE_PHOTOS). */
export type Suite = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number; // per night, INR
  size: number; // m²
  guests: number;
  bed: string;
  view: string;
  features: string[];
};

export const SUITES: Suite[] = [
  {
    slug: "deluxe-king",
    name: "Deluxe King",
    tagline: "City-view retreat",
    description:
      "A calm, light-filled room with a hand-stitched king bed, a writing desk by the window and a marble rain shower.",
    price: 8500,
    size: 42,
    guests: 2,
    bed: "King bed",
    view: "City view",
    features: ["Rain shower", "Nespresso bar", "Smart lighting"],
  },
  {
    slug: "avenue-suite",
    name: "Avenue Suite",
    tagline: "The city at your window",
    description:
      "Floor-to-ceiling glass over the main avenue, a separate living room and a freestanding stone bathtub that faces the city lights.",
    price: 12500,
    size: 68,
    guests: 3,
    bed: "King + sofa bed",
    view: "Avenue view",
    features: ["Soaking tub", "Living room", "Evening turndown"],
  },
  {
    slug: "skyline-suite",
    name: "Skyline Suite",
    tagline: "Above the city lights",
    description:
      "High-floor corner suite with wraparound windows, a lounge for twilight cocktails and access to the club lounge.",
    price: 18000,
    size: 96,
    guests: 4,
    bed: "King + twin room",
    view: "Corner skyline",
    features: ["Club lounge", "Wraparound glass", "Butler on call"],
  },
  {
    slug: "green-orchid-penthouse",
    name: "The Penthouse",
    tagline: "The crown of Green Orchid",
    description:
      "The whole top floor: a private terrace, a grand piano, a dining room for ten and a chauffeur at your disposal.",
    price: 45000,
    size: 240,
    guests: 6,
    bed: "3 bedrooms",
    view: "360° panorama",
    features: ["Private terrace", "Personal chef", "Chauffeur"],
  },
];
