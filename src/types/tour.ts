export type TourBadge = "Popular" | "Limited Spots" | "New" | "Bestseller";

export type Tour = {
  slug: string;
  title: string;
  description: string;
  image: string;
  price: string;
  duration: number;
  availability: string;
  badge?: TourBadge;
  category?: "nature" | "cultural" | "adventure" | "shopping" | "multi-day";
  groupSize?: string;
  departureDate?: Date | string; // Future departure date for upcoming tours
};
