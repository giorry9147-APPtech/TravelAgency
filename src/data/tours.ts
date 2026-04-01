import type { Tour } from "../types/tour";

export const tours: Tour[] = [
  {
    slug: "1-daagse-brownsberg-tour",
    title: "1-Day Brownsberg Nature Tour",
    description:
      "Explore one of Suriname's most spectacular nature parks. Hike through tropical rainforest, discover unique wildlife, and take in breathtaking views from the plateau.",
    image: "/images/uploads/brownsberg.jpeg-2.jpg",
    price: "From €40",
    duration: 1,
    availability: "April 15, 2026",
    badge: "Popular",
    category: "nature",
    groupSize: "2–20",
    departureDate: new Date("2026-04-15"),
  },
  {
    slug: "2-day-bigi-pan-tour",
    title: "2-Day Bigi Pan Bird & Mangrove Tour",
    description:
      "Discover the largest mangrove area in Suriname. Spot hundreds of bird species, flamingos, and unique estuarine wildlife on this unforgettable two-day wetlands experience.",
    image: "/images/uploads/bigi-pan.jpeg",
    price: "From €660",
    duration: 2,
    availability: "April 22, 2026",
    badge: "Bestseller",
    category: "nature",
    groupSize: "2–12",
    departureDate: new Date("2026-04-22"),
  },
  {
    slug: "3-days-isadou",
    title: "3-Day Isadou Island Retreat",
    description:
      "Immerse yourself in authentic Maroon culture on Isadou Island. Stingless-bee honey, traditional crafts, riverside camping and Surinamese rainforest — pure magic.",
    image: "/images/uploads/isadou-island-suriname.jpg",
    price: "From €890",
    duration: 3,
    availability: "May 1, 2026",
    badge: "New",
    category: "adventure",
    groupSize: "2–10",
    departureDate: new Date("2026-05-01"),
  },
  {
    slug: "afobaka-resort-day-trip",
    title: "Afobaka Resort Day Trip",
    description:
      "Visit the iconic Afobaka dam and the stunning Brokopondo reservoir. Swim, relax and enjoy a local lunch in this beautiful jungle resort setting.",
    image: "/images/uploads/afobaka-sign.jpg",
    price: "From €40",
    duration: 1,
    availability: "May 8, 2026",
    badge: "Popular",
    category: "nature",
    groupSize: "2–20",
    departureDate: new Date("2026-05-08"),
  },
  {
    slug: "rayleigh-falls-adventure",
    title: "Rayleigh Falls Hidden Gem Tour",
    description:
      "Discover the breathtaking Rayleigh Falls, one of Suriname's most spectacular and secluded waterfalls. Hike through pristine rainforest, swim in crystal-clear pools, and experience untouched nature.",
    image: "/images/uploads/rayleigh-falls.jpg",
    price: "From €85",
    duration: 1,
    availability: "May 15, 2026",
    badge: "New",
    category: "nature",
    groupSize: "2–12",
    departureDate: new Date("2026-05-15"),
  },
  {
    slug: "danpaati-cultural-tour",
    title: "Danpaati Indigenous Village Experience",
    description:
      "Visit the authentic Danpaati indigenous village and immerse yourself in their rich culture, traditions, and way of life. Learn traditional crafts and enjoy local cuisine.",
    image: "/images/uploads/danpaati.jpg",
    price: "From €95",
    duration: 1,
    availability: "May 22, 2026",
    badge: "Limited Spots",
    category: "cultural",
    groupSize: "2–10",
    departureDate: new Date("2026-05-22"),
  },
  {
    slug: "historic-paramaribo-tour",
    title: "Historic Paramaribo City Tour",
    description:
      "Walk through UNESCO World Heritage-listed Paramaribo. Discover Dutch colonial architecture, spice markets, and the rich multicultural identity of Suriname's capital.",
    image: "/images/uploads/kathedraal.jpg",
    price: "From €35",
    duration: 1,
    availability: "June 5, 2026",
    category: "cultural",
    groupSize: "2–25",
    departureDate: new Date("2026-06-05"),
  },
  {
    slug: "frans-guyana-shopping-tour",
    title: "Frans Guyana Shopping Tour",
    description:
      "A fun day trip to Saint-Laurent-du-Maroni in French Guiana. Shop for European goods, enjoy French bakeries and explore the distinctive Franco-Creole culture.",
    image: "/images/uploads/Frans-Guyana-shopping.jpg",
    price: "From €75",
    duration: 1,
    availability: "June 12, 2026",
    category: "shopping",
    groupSize: "2–30",
    departureDate: new Date("2026-06-12"),
  },
];

export const upcomingTours = tours.slice(0, 6);
export const popularTours = tours.filter((t) => t.badge === "Popular" || t.badge === "Bestseller");
