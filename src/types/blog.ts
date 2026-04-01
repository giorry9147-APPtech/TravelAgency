export type BlogCategory = "travel-tips" | "nature" | "culture";

export type BlogContentSection = {
  heading?: string;
  paragraphs?: string[];
  listItems?: string[];
  image?: {
    src: string;
    alt: string;
  };
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  image: {
    src: string;
    alt: string;
  };
  tags: string[];
  featured?: boolean;
  content: BlogContentSection[];
};