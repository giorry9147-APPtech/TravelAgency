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
    availability: "Year-round",
    badge: "Popular",
    category: "nature",
    groupSize: "2–20",
  },
  {
    slug: "2-day-bigi-pan-tour",
    title: "2-Day Bigi Pan Bird & Mangrove Tour",
    description:
      "Discover the largest mangrove area in Suriname. Spot hundreds of bird species, flamingos, and unique estuarine wildlife on this unforgettable two-day wetlands experience.",
    image: "/images/uploads/bigi-pan.png",
    price: "From €660",
    duration: 2,
    availability: "December 26, 2023",
    badge: "Bestseller",
    category: "nature",
    groupSize: "2–12",
  },
  {
    slug: "3-days-isadou",
    title: "3-Day Isadou Island Retreat",
    description:
      "Immerse yourself in authentic Maroon culture on Isadou Island. Stingless-bee honey, traditional crafts, riverside camping and Surinamese rainforest — pure magic.",
    image: "/images/uploads/brownsberg.jpeg-2.jpg",
    price: "From €890",
    duration: 3,
    availability: "February 4, 2024",
    badge: "New",
    category: "adventure",
    groupSize: "2–10",
  },
  {
    slug: "afobaka-resort-day-trip",
    title: "Afobaka Resort Day Trip",
    description:
      "Visit the iconic Afobaka dam and the stunning Brokopondo reservoir. Swim, relax and enjoy a local lunch in this beautiful jungle resort setting.",
    image: "/images/uploads/afobaka-sign.jpg",
    price: "From €40",
    duration: 1,
    availability: "Year-round",
    badge: "Popular",
    category: "nature",
    groupSize: "2–20",
  },
  {
    slug: "historic-paramaribo-tour",
    title: "Historic Paramaribo City Tour",
    description:
      "Walk through UNESCO World Heritage-listed Paramaribo. Discover Dutch colonial architecture, spice markets, and the rich multicultural identity of Suriname's capital.",
    image: "/images/uploads/brownsberg.jpeg-2.jpg",
    price: "From €35",
    duration: 1,
    availability: "Year-round",
    category: "cultural",
    groupSize: "2–25",
  },
  {
    slug: "frans-guyana-shopping-tour",
    title: "Frans Guyana Shopping Tour",
    description:
      "A fun day trip to Saint-Laurent-du-Maroni in French Guiana. Shop for European goods, enjoy French bakeries and explore the distinctive Franco-Creole culture.",
    image: "/images/uploads/Sous-prefecture_Saint-Laurent_du_Maroni.jpg",
    price: "From €75",
    duration: 1,
    availability: "Weekly",
    category: "shopping",
    groupSize: "2–30",
  },
];

export const upcomingTours = tours.slice(0, 4);
export const popularTours = tours.filter((t) => t.badge === "Popular" || t.badge === "Bestseller");
