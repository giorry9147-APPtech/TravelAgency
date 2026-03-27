import type { AboutPageData } from "../types/brand";

export const aboutPageData: AboutPageData = {
  hero: {
    eyebrow: "About us",
    title: "About Packed and Ready Travel",
    subtitle:
      "We create Suriname journeys that feel adventurous, personal, and effortless from first message to final drop-off.",
    image: {
      src: "/images/uploads/bigi-pan.png",
      alt: "Travellers exploring Suriname nature with a local guide",
    },
    trustPoints: [
      "Local experts born and raised in Suriname",
      "Clear pricing with no hidden surprises",
      "Fast support before and during your trip",
    ],
    primaryCta: { label: "Discover Our Tours", href: "/tours" },
    secondaryCta: { label: "Talk to Our Team", href: "/contact" },
  },
  story: {
    eyebrow: "Our story",
    title: "Built from local pride and traveller curiosity",
    intro:
      "Packed and Ready started with one simple belief: visitors should experience the real Suriname, not only the postcard version.",
    blocks: [
      {
        title: "How it started",
        body:
          "We began by guiding friends and small groups through places we grew up with. Those trips quickly turned into a mission to share Suriname in a more personal way.",
      },
      {
        title: "What changed",
        body:
          "As demand grew, we designed every tour around comfort, local depth, and reliable logistics. Travellers could focus on the experience while we handled the details.",
      },
      {
        title: "What stays the same",
        body:
          "Today we are still a people-first team. Every guest gets honest advice, responsive support, and a journey that feels curated rather than generic.",
      },
    ],
    differentiators: [
      "Local guides who know each destination deeply",
      "Curated routes that balance nature, culture, and comfort",
      "Group-friendly planning with flexible options",
      "Support that stays available from booking to return",
    ],
  },
  missionVision: {
    mission:
      "To help travellers discover Suriname through meaningful, well-organized experiences led by people who truly know the country.",
    vision:
      "To become the most trusted travel partner for authentic Suriname adventures.",
    promise:
      "We treat every booking as a hosted experience, not a transaction.",
  },
  values: [
    {
      id: "v1",
      title: "Host with heart",
      description:
        "We care about people first. Every traveller should feel welcomed, safe, and looked after.",
      example: "We check in before your tour and stay reachable throughout the day.",
      iconKey: "heart",
    },
    {
      id: "v2",
      title: "Local depth",
      description:
        "Our experiences are grounded in real local knowledge, not copied itineraries.",
      example: "Guides share stories and places that most visitors never hear about.",
      iconKey: "map",
    },
    {
      id: "v3",
      title: "Trust and clarity",
      description:
        "We keep communication direct, pricing transparent, and expectations clear.",
      example: "You always know what is included before you confirm.",
      iconKey: "shield",
    },
    {
      id: "v4",
      title: "Flexible planning",
      description:
        "Trips should adapt to real travel needs, from couples to large groups.",
      example: "We adjust recommendations by pace, interests, and group size.",
      iconKey: "users",
    },
  ],
  whyChoose: [
    {
      id: "w1",
      title: "Local expertise",
      description:
        "Our team knows the routes, culture, and timing that make each destination come alive.",
      proofLine: "Guided by Suriname locals with on-the-ground experience.",
      iconKey: "map",
    },
    {
      id: "w2",
      title: "Curated trips",
      description:
        "Every itinerary is selected for quality, comfort, and memorable moments.",
      proofLine: "No generic templates, each tour is intentionally designed.",
      iconKey: "sparkles",
    },
    {
      id: "w3",
      title: "Easy booking",
      description:
        "Clear steps, fast confirmation, and direct support by WhatsApp or email.",
      proofLine: "Simple process from inquiry to departure.",
      iconKey: "calendar",
    },
    {
      id: "w4",
      title: "Group-friendly",
      description:
        "We manage logistics for families, friends, and corporate groups without stress.",
      proofLine: "Custom options available for different group sizes.",
      iconKey: "users",
    },
    {
      id: "w5",
      title: "Reliable service",
      description:
        "From pickup to return, our team focuses on punctual and dependable execution.",
      proofLine: "Responsive communication and practical travel support.",
      iconKey: "shield",
    },
    {
      id: "w6",
      title: "Personal experience",
      description:
        "You are not a booking number. We tailor recommendations to your interests.",
      proofLine: "Advice based on your travel style and priorities.",
      iconKey: "heart",
    },
  ],
  team: [
    {
      id: "tm1",
      name: "Ralph",
      role: "Founder and Trip Designer",
      bio:
        "Ralph combines local network, route knowledge, and traveller insight to shape experiences that feel smooth and memorable.",
      photo: {
        src: "/images/uploads/brownsberg.jpeg-2.jpg",
        alt: "Founder of Packed and Ready Travel",
      },
      favoritePlace: "Brownsberg Nature Park",
    },
    {
      id: "tm2",
      name: "Maya",
      role: "Guest Experience Coordinator",
      bio:
        "Maya supports guests before and during tours, making sure every detail is clear and every question is answered quickly.",
      photo: {
        src: "/images/uploads/afobaka-sign.jpg",
        alt: "Guest experience coordinator from Packed and Ready Travel",
      },
      favoritePlace: "Afobaka Reservoir",
    },
    {
      id: "tm3",
      name: "Jerome",
      role: "Lead Nature Guide",
      bio:
        "Jerome brings rainforest, wildlife, and cultural stories together so guests experience Suriname beyond the typical route.",
      photo: {
        src: "/images/uploads/Sous-prefecture_Saint-Laurent_du_Maroni.jpg",
        alt: "Lead nature guide of Packed and Ready Travel",
      },
      favoritePlace: "Bigi Pan wetlands",
    },
  ],
  stats: [
    { label: "Years of local experience", value: "10+" },
    { label: "Tours organized", value: "1,200+" },
    { label: "Happy travellers", value: "500+" },
    { label: "Destinations covered", value: "25+" },
  ],
  testimonials: ["t1", "t3", "t4"],
  cta: {
    eyebrow: "Ready to explore with us?",
    title: "Let us plan your next Suriname adventure",
    description:
      "Tell us your travel style and dates. We will recommend the best experience for your group.",
    primary: { label: "Discover Our Tours", href: "/tours" },
    secondary: { label: "Contact Us", href: "/contact" },
  },
};
