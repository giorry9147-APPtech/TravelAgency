import { PageShell } from "../../components/layout/PageShell";
import { Section } from "../../components/layout/Section";
import { BookingPageIntro } from "../../components/sections/booking/BookingPageIntro";
import { BookingClient } from "../../components/sections/booking/BookingClient";
import { CTASection } from "../../components/sections/shared/CTASection";
import { tours } from "../../data/tours";
import type { TourSummary } from "../../types/booking";

// Default tour summary — when someone lands on /book directly.
// When coming from a detail page, pass ?tour=slug and pick it from the list.
const DEFAULT_TOUR_SUMMARY: TourSummary = {
  slug: "1-daagse-brownsberg-tour",
  title: "1-Day Brownsberg Nature Tour",
  image: "/images/uploads/brownsberg.jpeg-2.jpg",
  price: "From €40",
  duration: 1,
  availability: "Year-round",
  location: "Brownsberg, Suriname",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams?: Promise<{ tour?: string }>;
}) {
  const resolvedParams = searchParams ? await searchParams : {};
  // Pick the tour from query param if provided, otherwise use default
  const slug = resolvedParams?.tour;
  const matched = slug ? tours.find((t) => t.slug === slug) : null;

  const tourSummary: TourSummary | undefined = matched
    ? {
        slug: matched.slug,
        title: matched.title,
        image: matched.image,
        price: matched.price,
        duration: matched.duration,
        availability: matched.availability,
      }
    : DEFAULT_TOUR_SUMMARY;

  return (
    <PageShell headerVariant="solid">
      <BookingPageIntro />

      <Section variant="default" id="booking-form" noContainer={false}>
        <BookingClient tour={tourSummary} />
      </Section>

      <CTASection
        eyebrow="Need Help?"
        title="Not sure which tour is right for you?"
        description="Our team can help you choose the best option for your travel dates, group size and budget."
        primaryCta={{ label: "View All Tours", href: "/tours" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
        variant="dark"
      />
    </PageShell>
  );
}
