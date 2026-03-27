import type { ReactNode } from "react";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import { ValueCard } from "../../ui/ValueCard";
import type { ValueIconKey, ValueItem } from "../../../types/brand";

interface ValuesGridProps {
  items: ValueItem[];
}

export function ValuesGrid({ items }: ValuesGridProps) {
  return (
    <Section variant="default">
      <SectionHeading
        eyebrow="Our values"
        title="How we host every traveller"
        description="These values guide every route, recommendation, and conversation with our guests."
        align="center"
        style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto" }}
      />

      <div
        className="about-values-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "var(--space-md)",
        }}
      >
        {items.map((item) => (
          <div key={item.id}>
            <ValueCard
              icon={renderIcon(item.iconKey)}
              title={item.title}
              description={item.description}
            />
            {item.example && (
              <p
                style={{
                  margin: "0.6rem 0 0",
                  color: "var(--color-text-muted)",
                  fontSize: "0.85rem",
                  lineHeight: 1.6,
                }}
              >
                Example: {item.example}
              </p>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 700px) {
          .about-values-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
}

function renderIcon(iconKey?: ValueIconKey): ReactNode {
  switch (iconKey) {
    case "heart":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      );
    case "map":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "shield":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "users":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "sparkles":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 3.9L18 8.8l-3 2.9.7 4.2L12 13.8 8.3 16l.7-4.2-3-2.9 4.1-.9L12 3z" />
        </svg>
      );
    case "calendar":
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
  }
}
