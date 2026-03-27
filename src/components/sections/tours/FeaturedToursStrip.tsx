import React from "react";
import { SectionHeading } from "../../ui/SectionHeading";
import { TourCard } from "../../features/tours/TourCard";
import type { Tour } from "../../../types/tour";

type FeaturedToursStripProps = {
  tours: Tour[];
  title?: string;
  description?: string;
};

export function FeaturedToursStrip({
  tours,
  title = "Popular Picks",
  description = "Most-booked tours this season for travellers who want quick, trusted choices.",
}: FeaturedToursStripProps) {
  if (!tours.length) return null;

  return (
    <section style={{ marginBottom: "var(--space-xl)" }}>
      <SectionHeading title={title} description={description} style={{ marginBottom: "var(--space-md)" }} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "var(--space-md)",
        }}
        className="featured-tours-grid"
      >
        {tours.slice(0, 3).map((tour) => (
          <TourCard key={tour.slug} tour={tour} compact />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .featured-tours-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 620px) {
          .featured-tours-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
