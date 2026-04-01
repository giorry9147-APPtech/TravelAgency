import type { BlogPost } from "../types/blog";

export const blogPosts: BlogPost[] = [
  {
    slug: "5-travel-tips-for-visiting-the-interior-of-suriname",
    title: "5 Travel Tips for Visiting the Interior of Suriname",
    excerpt:
      "Practical advice for travellers heading deeper into Suriname, from packing smart to respecting local communities and staying flexible on the road.",
    category: "travel-tips",
    publishedAt: "2023-11-02",
    readTime: "5 min read",
    author: "Charlotte",
    featured: true,
    image: {
      src: "/images/uploads/traveltips.jpeg",
      alt: "Travel moment in the interior of Suriname",
    },
    tags: ["Interior", "Packing", "Adventure", "Travel Tips"],
    content: [
      {
        paragraphs: [
          "Welcome adventurers. If you dream of a journey that takes you through untouched nature, rich cultures, and breathtaking landscapes, then a trip to the interior of Suriname is worth planning well.",
          "The right preparation helps you enjoy the experience more and avoid common mistakes before heading into more remote areas.",
        ],
      },
      {
        heading: "1. Prepare for a physically active day",
        paragraphs: [
          "Traveling in the interior can be physically demanding. Trails may be uneven, humidity can be high, and some excursions involve longer walks than visitors expect.",
          "Wear sturdy shoes, bring enough water, and do not underestimate how much energy tropical conditions can take.",
        ],
        image: {
          src: "/images/migration/brownsberg.jpeg-2.jpg",
          alt: "Rainforest viewpoint during a Suriname interior trip",
        },
      },
      {
        heading: "2. Pack light, but pack the essentials",
        paragraphs: [
          "Choose lightweight clothing that works well in heat and humidity. Sunscreen, insect repellent, a hat, and a reusable water bottle should always be in your bag.",
        ],
        listItems: [
          "Comfortable walking shoes",
          "Rain layer or light poncho",
          "Water bottle and small first-aid basics",
          "Cash for small local purchases",
        ],
        image: {
          src: "/images/migration/5.jpg",
          alt: "Travel essentials and scenery in the interior of Suriname",
        },
      },
      {
        heading: "3. Respect local culture and traditions",
        paragraphs: [
          "The interior of Suriname is home to indigenous and Maroon communities with distinct traditions and rhythms of life.",
          "Travel with curiosity and respect. Ask before taking photos, listen carefully, and treat every visit as a cultural exchange rather than a stop on an itinerary.",
        ],
      },
      {
        heading: "4. Leave no trace",
        paragraphs: [
          "One of the easiest ways to show respect for nature is to leave places as you found them. Clean up after yourself and avoid disturbing wildlife or fragile ecosystems.",
        ],
        image: {
          src: "/images/migration/3.jpg",
          alt: "Interior landscape in Suriname highlighting responsible travel",
        },
      },
      {
        heading: "5. Stay flexible and open-minded",
        paragraphs: [
          "Remote travel often comes with changing weather, shifting timings, and unexpected moments that become the highlight of the trip.",
          "A flexible attitude lets you enjoy the experience instead of fighting it.",
        ],
        image: {
          src: "/images/migration/bigi-pan.png",
          alt: "Wetlands and wildlife in Suriname",
        },
      },
    ],
  },
  {
    slug: "what-to-pack-for-a-day-trip-in-suriname",
    title: "What to Pack for a Day Trip in Suriname",
    excerpt:
      "A simple packing guide for day tours so you stay comfortable, dry, and ready for nature, city, or cultural excursions.",
    category: "travel-tips",
    publishedAt: "2024-01-12",
    readTime: "4 min read",
    author: "Packed and Ready Team",
    image: {
      src: "/images/uploads/travelitems.jpg",
      alt: "Day trip stop in Suriname",
    },
    tags: ["Day Trips", "Packing", "Essentials"],
    content: [
      {
        paragraphs: [
          "A good day trip kit in Suriname is not about packing more. It is about packing smarter for heat, transport, and changing conditions.",
        ],
      },
      {
        heading: "Start with the basics",
        listItems: [
          "Lightweight breathable clothing",
          "Good walking shoes or sandals with grip",
          "Sun protection",
          "Insect repellent",
          "Phone battery pack",
        ],
      },
      {
        heading: "Pack for comfort, not for weight",
        paragraphs: [
          "Most guests enjoy day trips more when they avoid overpacking. A small backpack with only the essentials is easier to carry and keeps you moving comfortably.",
        ],
        image: {
          src: "/images/migration/Sunset-Dolphine-Orange-Suriname-2.jpg",
          alt: "Suriname nature experience during golden hour",
        },
      },
    ],
  },
  {
    slug: "why-a-local-guide-changes-your-suriname-experience",
    title: "Why a Local Guide Changes Your Suriname Experience",
    excerpt:
      "The difference between seeing a destination and actually understanding it often comes down to who is guiding you through it.",
    category: "culture",
    publishedAt: "2024-02-03",
    readTime: "4 min read",
    author: "Packed and Ready Team",
    image: {
      src: "/images/uploads/travelguide.jpg",
      alt: "Historic street scene during a guided trip",
    },
    tags: ["Local Guides", "Culture", "Travel Experience"],
    content: [
      {
        paragraphs: [
          "A local guide adds context, timing, and human connection. That changes a trip from a checklist into an experience you remember.",
        ],
      },
      {
        heading: "You get stories, not just stops",
        paragraphs: [
          "Good guides explain what you are looking at, why it matters, and how it connects to Suriname's people, food, nature, and history.",
        ],
      },
      {
        heading: "You travel with more confidence",
        paragraphs: [
          "From logistics to local etiquette, a guide removes friction and gives you more freedom to enjoy the day.",
        ],
        image: {
          src: "/images/migration/histor.jpg",
          alt: "Historic location explored with a local guide",
        },
      },
    ],
  },
];

export const featuredBlogPost = blogPosts.find((post) => post.featured) ?? blogPosts[0];
export const latestBlogPosts = blogPosts;

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(slug: string, limit = 2) {
  return blogPosts.filter((post) => post.slug !== slug).slice(0, limit);
}