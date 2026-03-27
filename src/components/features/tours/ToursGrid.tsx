import React from "react";
import { TourGrid } from "./TourGrid";
import type { Tour } from "../../../types/tour";

type ToursGridProps = {
  tours: Tour[];
  emptyTitle?: string;
  emptyMessage?: string;
};

export function ToursGrid({
  tours,
  emptyTitle = "No tours match your filters",
  emptyMessage = "Try different filter or sort options to discover more tours.",
}: ToursGridProps) {
  if (!tours.length) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "var(--space-xl) var(--space-sm)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-lg)",
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.5rem",
            marginBottom: "0.5rem",
          }}
        >
          {emptyTitle}
        </h3>
        <p style={{ color: "var(--color-text-secondary)" }}>{emptyMessage}</p>
      </div>
    );
  }

  return <TourGrid tours={tours} columns={3} />;
}
