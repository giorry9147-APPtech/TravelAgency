import type { ReactNode } from "react";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import type { ValueIconKey, WhyChooseItem } from "../../../types/brand";

interface WhyChooseUsExtendedProps {
  items: WhyChooseItem[];
}

export function WhyChooseUsExtended({ items }: WhyChooseUsExtendedProps) {
  return (
    <Section variant="muted">
      <SectionHeading
        eyebrow="Why choose us"
        title="Designed for confidence, not guesswork"
        description="Every step is built to reduce uncertainty and give you a smoother travel experience."
        align="center"
        style={{ maxWidth: "660px", marginLeft: "auto", marginRight: "auto" }}
      />

      <div
        className="about-why-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "var(--space-md)",
        }}
      >
        {items.map((item) => (
          <article
            key={item.id}
            style={{
              background: "#fff",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              padding: "1.25rem",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "var(--radius-md)",
                background: "var(--color-brand-orange-light)",
                color: "var(--color-brand-orange)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "0.6rem",
              }}
            >
              {renderIcon(item.iconKey)}
            </div>
            <h3
              style={{
                margin: "0 0 0.4rem",
                fontFamily: "var(--font-serif)",
                color: "var(--color-text-primary)",
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                margin: 0,
                color: "var(--color-text-secondary)",
                lineHeight: 1.7,
                fontSize: "0.94rem",
              }}
            >
              {item.description}
            </p>
            {item.proofLine && (
              <p
                style={{
                  margin: "0.7rem 0 0",
                  color: "var(--color-text-muted)",
                  fontSize: "0.82rem",
                  lineHeight: 1.6,
                }}
              >
                {item.proofLine}
              </p>
            )}
          </article>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-why-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 620px) {
          .about-why-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
}

function renderIcon(iconKey?: ValueIconKey): ReactNode {
  switch (iconKey) {
    case "map":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "sparkles":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 3.9L18 8.8l-3 2.9.7 4.2L12 13.8 8.3 16l.7-4.2-3-2.9 4.1-.9L12 3z" />
        </svg>
      );
    case "calendar":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "users":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "shield":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "heart":
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      );
  }
}
