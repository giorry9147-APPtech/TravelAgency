import React from "react";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import { TestimonialCard } from "../../features/testimonials/TestimonialCard";
import { testimonials } from "../../../data/testimonials";

export function TestimonialsSection() {
  return (
    <Section variant="muted" id="reviews">
      <SectionHeading
        eyebrow="What our travellers say"
        title="Real Stories, Real Experiences"
        description="Don&apos;t just take our word for it. Here&apos;s what recent travellers have to say about their Suriname adventures with us."
        align="center"
        style={{ maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}
      />

      {/* Aggregate rating badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.625rem",
          marginBottom: "var(--space-lg)",
          marginTop: "-0.75rem",
        }}
      >
        <div style={{ display: "flex", gap: "0.2rem" }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="var(--color-brand-orange)">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
        <span
          style={{
            fontSize: "0.9375rem",
            fontWeight: 600,
            color: "var(--color-text-primary)",
          }}
        >
          5.0 <span style={{ fontWeight: 400, color: "var(--color-text-muted)" }}>· 500+ happy travellers</span>
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "var(--space-md)",
        }}
        className="testimonial-grid"
      >
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} testimonial={t} />
        ))}
      </div>

      <style>{`
        @media (max-width: 700px) {
          .testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  );
}
