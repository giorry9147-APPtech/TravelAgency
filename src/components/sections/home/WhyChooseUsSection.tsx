import React from "react";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import { ValueCard } from "../../ui/ValueCard";

const VALUE_PROPS = [
  {
    title: "Local Expertise",
    description:
      "Our guides are born and raised in Suriname. We know the hidden gems, the real stories, and the best routes that no guidebook can offer.",
    icon: <MapPinIcon />,
  },
  {
    title: "All-Inclusive Packages",
    description:
      "Transport, entrance fees, meals and a professional guide — everything is included. You just bring yourself and enjoy the experience.",
    icon: <PackageIcon />,
  },
  {
    title: "Easy Online Booking",
    description:
      "Browse, pick your date and book within minutes. Or drop us a WhatsApp message — we make it as simple as possible.",
    icon: <CalendarIcon />,
  },
  {
    title: "Group-Friendly",
    description:
      "From couples to corporate groups — we handle tours of all sizes. Custom itineraries available on request.",
    icon: <UsersIcon />,
  },
  {
    title: "Curated Experiences",
    description:
      "Every tour is carefully designed to deliver the best of Suriname's nature, culture and adventure, without the stress of planning yourself.",
    icon: <StarIcon />,
  },
  {
    title: "Transparent Pricing",
    description:
      "No hidden costs. No surprises. The price you see includes everything listed — we believe in honesty and trust.",
    icon: <ShieldIcon />,
  },
];

export function WhyChooseUsSection() {
  return (
    <Section variant="muted">
      <SectionHeading
        eyebrow="Why travel with us"
        title="The Packed & Ready Difference"
        description="We combine local knowledge, seamless logistics and genuine passion for Suriname to create experiences that stay with you long after you return home."
        align="center"
        style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto" }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "var(--space-md)",
        }}
        className="value-grid"
      >
        {VALUE_PROPS.map((prop) => (
          <ValueCard
            key={prop.title}
            icon={prop.icon}
            title={prop.title}
            description={prop.description}
          />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .value-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .value-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  );
}

/* ── Inline icon components ── */

function MapPinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PackageIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
