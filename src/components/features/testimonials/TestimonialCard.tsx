import React from "react";
import type { Testimonial } from "../../../types/testimonial";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article
      style={{
        backgroundColor: "#fff",
        borderRadius: "var(--radius-lg)",
        padding: "1.5rem",
        boxShadow: "var(--shadow-card)",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        height: "100%",
      }}
    >
      {/* Stars */}
      <div aria-label={`${testimonial.rating} out of 5 stars`} style={{ display: "flex", gap: "0.2rem" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={i < testimonial.rating ? "var(--color-brand-orange)" : "#e0d8d0"}
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote
        style={{
          fontSize: "0.9375rem",
          lineHeight: 1.75,
          color: "var(--color-text-secondary)",
          fontStyle: "italic",
          flex: 1,
          margin: 0,
        }}
      >
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      {/* Footer */}
      <footer
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          paddingTop: "0.875rem",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        {/* Avatar placeholder */}
        <div
          aria-hidden="true"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            backgroundColor: "var(--color-brand-orange-light)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontWeight: 700,
            fontSize: "1rem",
            color: "var(--color-brand-orange)",
          }}
        >
          {testimonial.name.charAt(0)}
        </div>

        <div>
          <p
            style={{
              fontWeight: 600,
              fontSize: "0.9rem",
              color: "var(--color-text-primary)",
              lineHeight: 1.3,
            }}
          >
            {testimonial.name}
          </p>
          {(testimonial.nationality || testimonial.tourName) && (
            <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
              {testimonial.nationality && <span>{testimonial.nationality}</span>}
              {testimonial.nationality && testimonial.tourName && " · "}
              {testimonial.tourName && (
                <span style={{ fontStyle: "italic" }}>{testimonial.tourName}</span>
              )}
            </p>
          )}
        </div>

        {/* Date */}
        <time
          dateTime={testimonial.date}
          style={{
            fontSize: "0.75rem",
            color: "var(--color-text-muted)",
            marginLeft: "auto",
            flexShrink: 0,
          }}
        >
          {testimonial.date}
        </time>
      </footer>
    </article>
  );
}
