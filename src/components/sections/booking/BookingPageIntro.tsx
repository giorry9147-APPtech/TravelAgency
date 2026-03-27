import React from "react";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";

type BookingPageIntroProps = {
  title?: string;
  intro?: string;
};

export function BookingPageIntro({
  title = "Reserve Your Spot",
  intro = "Fill in your details below and we will confirm your booking within 24 hours. No payment required to reserve.",
}: BookingPageIntroProps) {
  return (
    <Section
      variant="muted"
      id="booking-intro"
      style={{
        paddingTop: "calc(var(--header-height) + var(--space-lg))",
        paddingBottom: "var(--space-lg)",
      }}
    >
      <SectionHeading
        eyebrow="Book a Tour"
        title={title}
        description={intro}
        titleAs="h1"
        style={{ marginBottom: 0, maxWidth: "640px" }}
      />

      {/* Trust strip */}
      <div
        style={{
          display: "flex",
          gap: "1.25rem",
          flexWrap: "wrap",
          marginTop: "1.25rem",
        }}
      >
        {[
          "✓ No payment required now",
          "✓ Response within 24 hours",
          "✓ Free cancellation 7+ days before",
          "✓ WhatsApp support available",
        ].map((item) => (
          <span
            key={item}
            style={{
              fontSize: "0.8125rem",
              fontWeight: 500,
              color: "var(--color-text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: "0.3rem",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </Section>
  );
}
