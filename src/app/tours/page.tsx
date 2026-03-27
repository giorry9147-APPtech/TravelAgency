import { PageShell } from "../../components/layout/PageShell";
import { Section } from "../../components/layout/Section";
import { tours, popularTours } from "../../data/tours";
import { ToursPageHero } from "../../components/sections/tours/ToursPageHero";
import { ToursFilterBar } from "../../components/sections/tours/ToursFilterBar";
import { FeaturedToursStrip } from "../../components/sections/tours/FeaturedToursStrip";
import { ToursGrid } from "../../components/features/tours/ToursGrid";
import { ToursCTASection } from "../../components/sections/tours/ToursCTASection";

export default function AllToursPage() {
  return (
    <PageShell headerVariant="solid">
      <ToursPageHero
        eyebrow="All Tours"
        title="Explore Our Tours"
        intro="Discover nature, culture, and adventure experiences across Suriname. Find the tour that matches your style and schedule."
      />

      <Section variant="default" id="all-tours-overview" style={{ paddingTop: "var(--space-xl)" }}>
        <ToursFilterBar resultCount={tours.length} />
        <FeaturedToursStrip tours={popularTours.slice(0, 3)} />
        <ToursGrid tours={tours} />
      </Section>

      <ToursCTASection
        title="Need help choosing a tour?"
        description="Tell us what kind of trip you want and our team will recommend the best option for your travel dates and budget."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Book Now", href: "/book" }}
      />
    </PageShell>
  );
}
