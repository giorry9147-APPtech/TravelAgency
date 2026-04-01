import React from "react";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import { StepCard } from "../../ui/StepCard";

const STEPS = [
  {
    number: 1,
    title: "Choose Your Tour",
    description:
      "Browse our handpicked selection of Suriname experiences. Filter by duration, type or date and find the perfect adventure for you.",
  },
  {
    number: 2,
    title: "Reserve Your Spot",
    description:
      "Book online with a simple deposit, or contact us via WhatsApp. We confirm your booking within 24 hours and handle all logistics.",
  },
  {
    number: 3,
    title: "Experience Suriname",
    description:
      "We pick you up, take care of everything and guide you through an unforgettable Surinamese adventure. All you do is enjoy.",
  },
];

export function BookingStepsSection() {
  return (
    <Section
      variant="image"
      backgroundImage="/images/hero.png"
      id="how-it-works"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.68)), url(/images/hero.png)",
      }}
    >
      <SectionHeading
        eyebrow="Simple, stress-free booking"
        title="How It Works"
        description="From browsing to boarding — our booking process is designed to be as simple as the experiences are unforgettable."
        align="center"
        inverse
        style={{ maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}
      />

      <div
        style={{
          display: "flex",
          gap: "var(--space-lg)",
          marginTop: "var(--space-lg)",
        }}
        className="steps-row"
      >
        {STEPS.map((step, i) => (
          <StepCard
            key={step.number}
            number={step.number}
            title={step.title}
            description={step.description}
            inverse
            isLast={i === STEPS.length - 1}
          />
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .steps-row {
            flex-direction: column !important;
            align-items: center;
            gap: var(--space-lg);
          }
        }
      `}</style>
    </Section>
  );
}
