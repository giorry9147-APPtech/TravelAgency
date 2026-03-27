export type FAQCategory =
  | "booking"
  | "payment"
  | "cancellation"
  | "transport"
  | "what-to-bring"
  | "family"
  | "tours"
  | "general";

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category?: FAQCategory;
};

export type FAQCategoryMeta = {
  id: FAQCategory;
  label: string;
  icon: string;
};
