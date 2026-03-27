import React from "react";
import { TourCard } from "./TourCard";
import type { Tour } from "../../../types/tour";

type TourGridProps = {
  tours: Tour[];
  columns?: 2 | 3 | 4;
};

export function TourGrid({ tours, columns = 3 }: TourGridProps) {
  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap: "var(--space-md)",
        }}
        className="tour-grid"
      >
        {tours.map((tour) => (
          <TourCard key={tour.slug} tour={tour} />
        ))}
      </div>

      {/* Responsive breakpoints */}
      <style>{`
        @media (max-width: 900px) {
          .tour-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 560px) {
          .tour-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
