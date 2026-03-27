import React from "react";
import type { Testimonial } from "../../../types/testimonial";
import { TestimonialCard } from "./TestimonialCard";

interface ReviewGridProps {
  items: Testimonial[];
  columns?: 2 | 3;
}

export function ReviewGrid({ items, columns = 2 }: ReviewGridProps) {
  if (items.length === 0) return null;

  return (
    <>
      <div
        className="review-grid"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: "var(--space-md)",
        }}
      >
        {items.map((t) => (
          <TestimonialCard key={t.id} testimonial={t} />
        ))}
      </div>

      <style>{`
        @media (max-width: 700px) {
          .review-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 701px) and (max-width: 1000px) {
          .review-grid[style*="repeat(3"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </>
  );
}
