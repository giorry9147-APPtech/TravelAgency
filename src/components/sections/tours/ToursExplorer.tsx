"use client";

import React, { useMemo, useState } from "react";
import { ToursFilterBar } from "./ToursFilterBar";
import type {
  TourAvailabilityFilter,
  TourCategoryFilter,
  TourDestinationFilter,
  TourDurationFilter,
  TourPriceFilter,
  TourSort,
} from "./ToursFilterBar";
import { ToursGrid } from "../../features/tours/ToursGrid";
import type { Tour } from "../../../types/tour";

type ToursExplorerProps = {
  tours: Tour[];
  popularTours: Tour[];
};

type FilterState = {
  duration: TourDurationFilter;
  destination: TourDestinationFilter;
  priceRange: TourPriceFilter;
  category: TourCategoryFilter;
  availability: TourAvailabilityFilter;
  sortBy: TourSort;
};

const defaultFilters: FilterState = {
  duration: "",
  destination: "",
  priceRange: "",
  category: "",
  availability: "",
  sortBy: "popular",
};

const POPULAR_BADGES = new Set(["Popular", "Bestseller"]);

function parseEuroPrice(price: string): number {
  const match = price.match(/\d+/g);
  if (!match) return Number.POSITIVE_INFINITY;
  return Number(match.join(""));
}

function destinationMatch(tour: Tour, destination: TourDestinationFilter): boolean {
  if (!destination) return true;

  const text = `${tour.slug} ${tour.title}`.toLowerCase();
  if (destination === "paramaribo") return text.includes("paramaribo");
  if (destination === "brownsberg") return text.includes("brownsberg");
  if (destination === "bigi-pan") return text.includes("bigi pan") || text.includes("bigi-pan");
  if (destination === "french-guiana") {
    return text.includes("french guiana") || text.includes("frans guyana") || text.includes("guiana");
  }

  return true;
}

function availabilityMatch(tour: Tour, availability: TourAvailabilityFilter, now: Date): boolean {
  if (!availability) return true;

  if (availability === "limited-spots") return tour.badge === "Limited Spots";

  if (availability === "available-now") {
    const value = tour.availability.toLowerCase();
    return value.includes("year-round") || value.includes("weekly");
  }

  if (availability === "upcoming-departures") {
    if (!tour.departureDate) return false;
    const date = new Date(tour.departureDate);
    return !Number.isNaN(date.getTime()) && date >= now;
  }

  return true;
}

export function ToursExplorer({ tours, popularTours }: ToursExplorerProps) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const filteredAndSortedTours = useMemo(() => {
    const now = new Date();

    const filtered = tours.filter((tour) => {
      if (filters.duration === "1" && tour.duration !== 1) return false;
      if (filters.duration === "2" && tour.duration !== 2) return false;
      if (filters.duration === "3+" && tour.duration < 3) return false;

      if (!destinationMatch(tour, filters.destination)) return false;

      const price = parseEuroPrice(tour.price);
      if (filters.priceRange === "under-50" && !(price < 50)) return false;
      if (filters.priceRange === "50-250" && !(price >= 50 && price <= 250)) return false;
      if (filters.priceRange === "250+" && !(price > 250)) return false;

      if (filters.category && tour.category !== filters.category) return false;
      if (!availabilityMatch(tour, filters.availability, now)) return false;

      return true;
    });

    return filtered.sort((a, b) => {
      if (filters.sortBy === "price-asc") return parseEuroPrice(a.price) - parseEuroPrice(b.price);

      if (filters.sortBy === "upcoming") {
        const aTime = a.departureDate ? new Date(a.departureDate).getTime() : Number.POSITIVE_INFINITY;
        const bTime = b.departureDate ? new Date(b.departureDate).getTime() : Number.POSITIVE_INFINITY;
        return aTime - bTime;
      }

      const score = (tour: Tour) => {
        if (tour.badge === "Bestseller") return 3;
        if (POPULAR_BADGES.has(tour.badge ?? "")) return 2;
        return 1;
      };

      return score(b) - score(a);
    });
  }, [filters, tours]);

  return (
    <>
      <ToursFilterBar resultCount={filteredAndSortedTours.length} filters={filters} onFiltersChange={setFilters} />
      <ToursGrid tours={filteredAndSortedTours} />
    </>
  );
}
