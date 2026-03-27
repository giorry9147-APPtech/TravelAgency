import React from "react";
import Link from "next/link";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import { TourGrid } from "../../features/tours/TourGrid";
import { upcomingTours } from "../../../data/tours";

export function UpcomingToursSection() {
  return (
    <Section variant="default" id="upcoming-tours">
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "var(--space-lg)",
        }}
      >
        <SectionHeading
          eyebrow="What's coming up"
          title="Upcoming Tours"
          description="Limited spots per departure — secure your place before they sell out."
          style={{ marginBottom: 0 }}
        />

        <Link
          href="/tours"
          className="btn btn-outline-dark"
          style={{ flexShrink: 0, whiteSpace: "nowrap" }}
        >
          View All Tours →
        </Link>
      </div>

      <TourGrid tours={upcomingTours} columns={3} />

      {/* Mobile CTA */}
      <div
        style={{ textAlign: "center", marginTop: "var(--space-lg)" }}
        className="tours-mobile-cta"
      >
        <Link href="/tours" className="btn btn-outline-dark">
          See All Tours →
        </Link>
      </div>

      <style>{`
        @media (min-width: 901px) {
          .tours-mobile-cta { display: none; }
        }
      `}</style>
    </Section>
  );
}
