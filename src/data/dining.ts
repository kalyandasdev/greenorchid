/** Restaurants and bars. Photos for each are in src/data/photos.ts (VENUE_PHOTOS). */
export type Venue = {
  slug: string;
  type: string;
  name: string;
  description: string;
  hours: string;
  signature: string;
  seats: string;
  cta: string;
};

export const VENUES: Venue[] = [
  {
    slug: "ember",
    type: "Signature Restaurant · Ground floor",
    name: "Ember",
    description:
      "Wood-fired cooking and seasonal produce in a dining room that opens onto the city square. Our chefs cook over open flame, and the menu changes with the morning market.",
    hours: "Daily · 18:00 – 23:00",
    signature: "Charred sea bass, saffron butter",
    seats: "84 seats + street-side terrace",
    cta: "Reserve a table",
  },
  {
    slug: "altitude",
    type: "Rooftop Bar · 32nd floor",
    name: "Altitude",
    description:
      "Thirty-two floors up, under the open sky. Slow-stirred classics, rare whiskies and a DJ at sunset every Friday and Saturday.",
    hours: "Daily · 17:00 – 01:00",
    signature: "The Orchid: gin, apricot, gold leaf",
    seats: "Open-air lounge · 120 guests",
    cta: "Book a sunset table",
  },
  {
    slug: "maison",
    type: "Café & Pâtisserie",
    name: "Maison Orchid",
    description:
      "Morning light, single-origin coffee and pastries baked in-house before sunrise. Our quiet lobby café is open to guests and neighbours alike.",
    hours: "Daily · 07:00 – 18:00",
    signature: "Honey-almond croissant",
    seats: "Lobby café · 40 seats",
    cta: "See the menu",
  },
];
