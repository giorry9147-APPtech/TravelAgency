import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { TourSummary } from "../../../types/booking";

type SelectedTourSummaryProps = {
  tour: TourSummary;
};

export function SelectedTourSummary({ tour }: SelectedTourSummaryProps) {
  return (
    <aside
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        backgroundColor: "#fff",
        boxShadow: "var(--shadow-card)",
        overflow: "hidden",
        position: "sticky",
        top: "calc(var(--header-height) + 1rem)",
        alignSelf: "start",
      }}
    >
      {/* Tour image */}
      <div
        style={{
          position: "relative",
          height: "160px",
          backgroundImage: `url(${tour.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        role="img"
        aria-label={tour.title}
      />

      {/* Tour info */}
      <div style={{ padding: "1rem", display: "grid", gap: "0.625rem" }}>
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--color-brand-orange)",
          }}
        >
          Your selected tour
        </span>

        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.0625rem",
            lineHeight: 1.3,
            color: "var(--color-text-primary)",
          }}
        >
          {tour.title}
        </h2>

        <div style={{ display: "grid", gap: "0.35rem" }}>
          {[
            { label: "Duration", value: `${tour.duration} day${tour.duration > 1 ? "s" : ""}` },
            { label: "Availability", value: tour.availability },
            ...(tour.location ? [{ label: "Location", value: tour.location }] : []),
          ].map((f) => (
            <div key={f.label} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
              <span style={{ color: "var(--color-text-muted)" }}>{f.label}</span>
              <span style={{ fontWeight: 500 }}>{f.value}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            paddingTop: "0.75rem",
            borderTop: "1px solid var(--color-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>Starting from</p>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--color-brand-orange)",
                fontWeight: 700,
                fontSize: "1.125rem",
              }}
            >
              {tour.price}
            </p>
          </div>
          <Link
            href={`/tours/${tour.slug}`}
            style={{
              fontSize: "0.8rem",
              color: "var(--color-text-secondary)",
              textDecoration: "underline",
            }}
          >
            View details
          </Link>
        </div>
      </div>
    </aside>
  );
}
