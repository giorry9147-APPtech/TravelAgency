import React from "react";
import Link from "next/link";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import { Container } from "../../layout/Container";

interface TrustCTASectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function TrustCTASection({
  eyebrow = "Ready when you are",
  title = "Plan your Suriname adventure",
  description = "No obligations, no hidden fees. Browse our tours, ask us anything, and book when you're ready. We're here to make your trip unforgettable.",
  primaryLabel = "Browse Tours",
  primaryHref = "/tours",
  secondaryLabel = "Ask a question",
  secondaryHref = "/contact",
}: TrustCTASectionProps) {
  return (
    <Section variant="dark">
      <Container size="md">
        <div style={{ textAlign: "center" }}>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            align="center"
            inverse
            style={{ marginBottom: "var(--space-lg)" }}
          />

          {/* Trust badges under copy */}
          <ul
            style={{
              listStyle: "none",
              margin: "0 0 var(--space-lg)",
              padding: 0,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.5rem 1.5rem",
            }}
          >
            {["Free cancellation", "No payment required now", "Local guides", "24h response"].map(
              (badge) => (
                <li
                  key={badge}
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255,255,255,0.75)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  <span aria-hidden="true" style={{ color: "var(--color-brand-orange)" }}>
                    ✓
                  </span>
                  {badge}
                </li>
              )
            )}
          </ul>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href={primaryHref} className="btn btn-primary">
              {primaryLabel}
            </Link>
            <Link href={secondaryHref} className="btn btn-outline">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
