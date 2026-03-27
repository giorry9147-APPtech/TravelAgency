import type { FAQItem, FAQCategoryMeta } from "../types/faq";

export const faqs: FAQItem[] = [
  // Booking
  {
    id: "f1",
    question: "How do I book a tour?",
    answer:
      "Booking is easy — browse our tours, select the one you want, and click 'Book Now'. You can also contact us directly via WhatsApp or email and we'll arrange everything for you.",
    category: "booking",
  },
  {
    id: "f2",
    question: "Can I book for a group?",
    answer:
      "Absolutely! We cater to groups of all sizes, from couples to corporate groups. Contact us for custom group packages and special pricing for larger parties.",
    category: "booking",
  },
  {
    id: "f3",
    question: "How far in advance should I book?",
    answer:
      "We recommend booking at least 2–3 days in advance to guarantee your preferred date. For multi-day tours or large groups, booking a week or more ahead is advised. Last-minute bookings may be possible — contact us directly.",
    category: "booking",
  },
  {
    id: "f4",
    question: "Will I receive a confirmation after booking?",
    answer:
      "Yes. After you submit your booking request, our team will reach out within 24 hours via email and/or WhatsApp to confirm availability and send you all the details.",
    category: "booking",
  },
  // Payment
  {
    id: "f5",
    question: "What payment methods do you accept?",
    answer:
      "We accept bank transfers, credit cards, and local payment methods. A deposit is required to confirm your booking, with the balance due before departure. Contact us for complete payment details.",
    category: "payment",
  },
  {
    id: "f6",
    question: "Is a deposit required?",
    answer:
      "Yes. A deposit is required to secure your spot. The exact amount depends on the tour and group size. The remaining balance is due before your departure date.",
    category: "payment",
  },
  {
    id: "f7",
    question: "When is the balance due?",
    answer:
      "The remaining balance is due at least 48 hours before your departure. For last-minute bookings, full payment may be required upfront. We'll confirm the exact deadline when we contact you.",
    category: "payment",
  },
  // Cancellation
  {
    id: "f8",
    question: "What is the cancellation policy?",
    answer:
      "Cancellations made 7+ days before departure receive a full refund. Cancellations within 7 days may be subject to a partial charge. We always try to be flexible — contact us if your plans change.",
    category: "cancellation",
  },
  {
    id: "f9",
    question: "Can I reschedule my tour?",
    answer:
      "Yes, rescheduling is possible depending on availability. We ask that you notify us as early as possible. Changes made 3+ days before departure are usually free of charge.",
    category: "cancellation",
  },
  {
    id: "f10",
    question: "What happens if the tour is cancelled due to weather?",
    answer:
      "Safety comes first. If we cancel a tour due to extreme weather or unforeseen circumstances, we will offer a full refund or the option to reschedule at no extra cost.",
    category: "cancellation",
  },
  // Transport
  {
    id: "f11",
    question: "Is transport included in the tour price?",
    answer:
      "Most tours include round-trip transportation from Paramaribo. The exact pickup location will be confirmed when your booking is confirmed. Check individual tour pages for transport details.",
    category: "transport",
  },
  {
    id: "f12",
    question: "Where is the departure point?",
    answer:
      "Most tours depart from a central meeting point in Paramaribo. Hotel pickup may be available depending on your location — confirm this when booking.",
    category: "transport",
  },
  {
    id: "f13",
    question: "Can I arrange my own transport?",
    answer:
      "Yes. If you prefer to make your own way to the departure point, we can deduct the transport cost where applicable. Contact us to discuss options.",
    category: "transport",
  },
  // What to bring
  {
    id: "f14",
    question: "What should I bring on a tour?",
    answer:
      "We recommend comfortable walking shoes, light clothing, sunscreen, insect repellent, a hat, a reusable water bottle, and a small amount of cash for personal expenses. For jungle or nature tours, a light rain jacket is also advisable.",
    category: "what-to-bring",
  },
  {
    id: "f15",
    question: "Do I need to bring food or drinks?",
    answer:
      "Meals and water are included on most full-day and multi-day tours. For shorter tours, we recommend bringing a light snack and water. Check your specific tour's inclusions for details.",
    category: "what-to-bring",
  },
  // Family
  {
    id: "f16",
    question: "Are tours suitable for children?",
    answer:
      "Many of our day trips and cultural tours are family-friendly. Jungle hikes may not be suitable for very young children. Each tour page notes any age or fitness requirements — or contact us for a recommendation.",
    category: "family",
  },
  {
    id: "f17",
    question: "Do you offer private tours for families?",
    answer:
      "Yes! Private tours are available for families who want more flexibility. Contact us to arrange a customised itinerary at your own pace.",
    category: "family",
  },
  // Tours / General
  {
    id: "f18",
    question: "What is included in the tour price?",
    answer:
      "Most tours include transportation (pickup and drop-off from Paramaribo), an experienced local guide, entrance fees, and meals as specified. Check each tour page for exact inclusions.",
    category: "tours",
  },
  {
    id: "f19",
    question: "Do I need to be fit to join the tours?",
    answer:
      "It depends on the tour. City tours and day trips are suitable for all fitness levels. Rainforest hikes like Brownsberg involve walking on uneven terrain and require reasonable fitness. Each tour page notes the physical demands.",
    category: "general",
  },
  {
    id: "f20",
    question: "Are tours available year-round?",
    answer:
      "Most tours run year-round. Some nature tours may have limited availability during the rainy season (May–August). We'll always confirm availability when you book.",
    category: "tours",
  },
];

export const homepageFaqs = faqs.slice(0, 5);

export const faqsByCategory = (category: FAQItem["category"]) =>
  faqs.filter((f) => f.category === category);

export const FAQ_CATEGORIES: FAQCategoryMeta[] = [
  { id: "booking",       label: "Booking",        icon: "📋" },
  { id: "payment",       label: "Payment",         icon: "💳" },
  { id: "cancellation",  label: "Cancellation",    icon: "↩️" },
  { id: "transport",     label: "Transport",       icon: "🚐" },
  { id: "what-to-bring", label: "What to Bring",   icon: "🎒" },
  { id: "family",        label: "Family & Kids",   icon: "👨‍👩‍👧" },
  { id: "tours",         label: "About Tours",     icon: "🌴" },
  { id: "general",       label: "General",         icon: "💬" },
];
