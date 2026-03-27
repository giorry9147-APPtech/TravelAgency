import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import type { StatItem } from "../../../types/brand";

interface ExperienceStatsProps {
  stats: StatItem[];
}

export function ExperienceStats({ stats }: ExperienceStatsProps) {
  return (
    <Section variant="dark">
      <SectionHeading
        eyebrow="Experience and expertise"
        title="A track record travellers can trust"
        description="Clear numbers, consistent service, and years of local knowledge behind every trip."
        align="center"
        inverse
        style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto" }}
      />

      <div
        className="about-stats-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "var(--space-md)",
        }}
      >
        {stats.map((stat) => (
          <article
            key={stat.label}
            style={{
              textAlign: "center",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: "var(--radius-lg)",
              padding: "1rem",
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                color: "var(--color-text-inverse)",
              }}
            >
              {stat.value}
            </p>
            <p
              style={{
                margin: "0.35rem 0 0",
                color: "rgba(255,255,255,0.86)",
                fontSize: "0.9rem",
              }}
            >
              {stat.label}
            </p>
            {stat.note && (
              <p
                style={{
                  margin: "0.35rem 0 0",
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "0.78rem",
                }}
              >
                {stat.note}
              </p>
            )}
          </article>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .about-stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
}
