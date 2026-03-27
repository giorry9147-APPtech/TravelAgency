import React from "react";

type ToursFilterBarProps = {
  resultCount: number;
};

const fieldStyle: React.CSSProperties = {
  width: "100%",
  minHeight: "40px",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-md)",
  padding: "0.5rem 0.75rem",
  fontSize: "0.875rem",
  color: "var(--color-text-primary)",
  backgroundColor: "#fff",
};

export function ToursFilterBar({ resultCount }: ToursFilterBarProps) {
  return (
    <div
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        backgroundColor: "#fff",
        boxShadow: "var(--shadow-sm)",
        padding: "1rem",
        marginBottom: "var(--space-lg)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
          gap: "0.75rem",
        }}
        className="tours-filter-grid"
      >
        <label>
          <span className="sr-only">Filter by duration</span>
          <select style={fieldStyle} defaultValue="">
            <option value="">Duration</option>
            <option>1 day</option>
            <option>2 days</option>
            <option>3+ days</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by destination</span>
          <select style={fieldStyle} defaultValue="">
            <option value="">Destination</option>
            <option>Paramaribo</option>
            <option>Brownsberg</option>
            <option>Bigi Pan</option>
            <option>French Guiana</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by price range</span>
          <select style={fieldStyle} defaultValue="">
            <option value="">Price Range</option>
            <option>Under €50</option>
            <option>€50 - €250</option>
            <option>€250+</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by category</span>
          <select style={fieldStyle} defaultValue="">
            <option value="">Category</option>
            <option>Nature</option>
            <option>Cultural</option>
            <option>Adventure</option>
            <option>Shopping</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by availability</span>
          <select style={fieldStyle} defaultValue="">
            <option value="">Availability</option>
            <option>Available now</option>
            <option>Limited spots</option>
            <option>Upcoming departures</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Sort tours</span>
          <select style={fieldStyle} defaultValue="popular">
            <option value="popular">Sort: Most Popular</option>
            <option value="upcoming">Sort: Upcoming</option>
            <option value="price-asc">Sort: Price Low to High</option>
          </select>
        </label>
      </div>

      <div
        style={{
          marginTop: "0.75rem",
          fontSize: "0.8125rem",
          color: "var(--color-text-muted)",
        }}
      >
        {resultCount} tours found
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .tours-filter-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 680px) {
          .tours-filter-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
