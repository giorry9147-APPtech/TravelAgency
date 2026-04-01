import React from "react";

export type TourDurationFilter = "" | "1" | "2" | "3+";
export type TourDestinationFilter = "" | "paramaribo" | "brownsberg" | "bigi-pan" | "french-guiana";
export type TourPriceFilter = "" | "under-50" | "50-250" | "250+";
export type TourCategoryFilter = "" | "nature" | "cultural" | "adventure" | "shopping";
export type TourAvailabilityFilter = "" | "available-now" | "limited-spots" | "upcoming-departures";
export type TourSort = "popular" | "upcoming" | "price-asc";

type ToursFilterBarProps = {
  resultCount: number;
  filters: {
    duration: TourDurationFilter;
    destination: TourDestinationFilter;
    priceRange: TourPriceFilter;
    category: TourCategoryFilter;
    availability: TourAvailabilityFilter;
    sortBy: TourSort;
  };
  onFiltersChange: (next: ToursFilterBarProps["filters"]) => void;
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

export function ToursFilterBar({ resultCount, filters, onFiltersChange }: ToursFilterBarProps) {
  const updateFilter = <K extends keyof ToursFilterBarProps["filters"]>(
    key: K,
    value: ToursFilterBarProps["filters"][K],
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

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
          <select
            style={fieldStyle}
            value={filters.duration}
            onChange={(e) => updateFilter("duration", e.target.value as TourDurationFilter)}
          >
            <option value="">Duration</option>
            <option value="1">1 day</option>
            <option value="2">2 days</option>
            <option value="3+">3+ days</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by destination</span>
          <select
            style={fieldStyle}
            value={filters.destination}
            onChange={(e) => updateFilter("destination", e.target.value as TourDestinationFilter)}
          >
            <option value="">Destination</option>
            <option value="paramaribo">Paramaribo</option>
            <option value="brownsberg">Brownsberg</option>
            <option value="bigi-pan">Bigi Pan</option>
            <option value="french-guiana">French Guiana</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by price range</span>
          <select
            style={fieldStyle}
            value={filters.priceRange}
            onChange={(e) => updateFilter("priceRange", e.target.value as TourPriceFilter)}
          >
            <option value="">Price Range</option>
            <option value="under-50">Under €50</option>
            <option value="50-250">€50 - €250</option>
            <option value="250+">€250+</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by category</span>
          <select
            style={fieldStyle}
            value={filters.category}
            onChange={(e) => updateFilter("category", e.target.value as TourCategoryFilter)}
          >
            <option value="">Category</option>
            <option value="nature">Nature</option>
            <option value="cultural">Cultural</option>
            <option value="adventure">Adventure</option>
            <option value="shopping">Shopping</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by availability</span>
          <select
            style={fieldStyle}
            value={filters.availability}
            onChange={(e) => updateFilter("availability", e.target.value as TourAvailabilityFilter)}
          >
            <option value="">Availability</option>
            <option value="available-now">Available now</option>
            <option value="limited-spots">Limited spots</option>
            <option value="upcoming-departures">Upcoming departures</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Sort tours</span>
          <select
            style={fieldStyle}
            value={filters.sortBy}
            onChange={(e) => updateFilter("sortBy", e.target.value as TourSort)}
          >
            <option value="popular">Sort: Most Popular</option>
            <option value="upcoming">Sort: Upcoming</option>
            <option value="price-asc">Sort: Price Low to High</option>
          </select>
        </label>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem",
          marginTop: "0.75rem",
          fontSize: "0.8125rem",
          color: "var(--color-text-muted)",
        }}
      >
        <span>{resultCount} tours found</span>
        <button
          type="button"
          onClick={() =>
            onFiltersChange({
              duration: "",
              destination: "",
              priceRange: "",
              category: "",
              availability: "",
              sortBy: "popular",
            })
          }
          style={{
            border: "none",
            background: "transparent",
            color: "var(--color-accent-primary)",
            cursor: "pointer",
            textDecoration: "underline",
            fontSize: "0.8125rem",
            padding: 0,
          }}
        >
          Reset filters
        </button>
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
