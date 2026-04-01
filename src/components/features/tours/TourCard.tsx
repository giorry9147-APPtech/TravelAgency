import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Tour } from "../../../types/tour";

type TourCardProps = {
  tour: Tour;
  /** compact = smaller card for use in sidebars or featured rows */
  compact?: boolean;
};

const BADGE_COLORS: Record<string, { bg: string; text: string }> = {
  Popular:        { bg: "#e8620e", text: "#fff" },
  Bestseller:     { bg: "#1a1a2e", text: "#fff" },
  New:            { bg: "#0d7a4f", text: "#fff" },
  "Limited Spots":{ bg: "#b91c1c", text: "#fff" },
};

export function TourCard({ tour, compact = false }: TourCardProps) {
  const badge = tour.badge ? BADGE_COLORS[tour.badge] : null;

  return (
    <article
      style={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#fff",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "var(--shadow-card)",
        transition:
          "transform var(--transition-base), box-shadow var(--transition-base)",
      }}
      className="tour-card"
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          height: compact ? "170px" : "210px",
          flexShrink: 0,
        }}
      >
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          sizes={compact ? "(max-width: 900px) 50vw, 33vw" : "(max-width: 900px) 50vw, 33vw"}
          style={{ objectFit: "cover" }}
        />
        {/* Duration badge */}
        <span
          style={{
            position: "absolute",
            top: "0.75rem",
            left: "0.75rem",
            backgroundColor: "rgba(0,0,0,0.65)",
            color: "#fff",
            fontSize: "0.75rem",
            fontWeight: 700,
            padding: "0.25rem 0.625rem",
            borderRadius: "var(--radius-full)",
            backdropFilter: "blur(4px)",
          }}
        >
          {tour.duration} day{tour.duration > 1 ? "s" : ""}
        </span>

        {/* Status badge */}
        {badge && (
          <span
            style={{
              position: "absolute",
              top: "0.75rem",
              right: "0.75rem",
              backgroundColor: badge.bg,
              color: badge.text,
              fontSize: "0.7rem",
              fontWeight: 700,
              padding: "0.25rem 0.625rem",
              borderRadius: "var(--radius-full)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {tour.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div
        style={{
          padding: compact ? "1rem" : "1.25rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          flex: 1,
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: compact ? "0.9875rem" : "1.0625rem",
            fontWeight: 600,
            lineHeight: 1.35,
            color: "var(--color-text-primary)",
          }}
        >
          {tour.title}
        </h3>

        {!compact && (
          <p
            style={{
              fontSize: "0.875rem",
              lineHeight: 1.65,
              color: "var(--color-text-secondary)",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {tour.description}
          </p>
        )}

        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--color-text-muted)",
            marginTop: compact ? 0 : "0.25rem",
          }}
        >
          📅 {tour.availability}
          {tour.groupSize && (
            <span style={{ marginLeft: "0.75rem" }}>👥 {tour.groupSize}</span>
          )}
        </p>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "auto",
            paddingTop: "0.875rem",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 700,
              fontSize: "1.0625rem",
              color: "var(--color-brand-orange)",
            }}
          >
            {tour.price}
          </span>

          <Link
            href={`/tours/${tour.slug}`}
            className="btn btn-primary"
            style={{ fontSize: "0.8125rem", padding: "0.5rem 1rem" }}
          >
            View Details
          </Link>
        </div>
      </div>

      {/* Hover effect via inline style injection */}
      <style>{`
        .tour-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-card-hover);
        }
      `}</style>
    </article>
  );
}
