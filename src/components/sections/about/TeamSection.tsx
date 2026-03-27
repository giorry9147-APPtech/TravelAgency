import Image from "next/image";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import type { TeamMember } from "../../../types/brand";

interface TeamSectionProps {
  members: TeamMember[];
}

export function TeamSection({ members }: TeamSectionProps) {
  return (
    <Section variant="default">
      <SectionHeading
        eyebrow="The people behind the journey"
        title="Meet the team"
        description="Real people who plan, guide, and support your experience from start to finish."
        align="center"
        style={{ maxWidth: "620px", marginLeft: "auto", marginRight: "auto" }}
      />

      <div
        className="about-team-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "var(--space-md)",
        }}
      >
        {members.map((member) => (
          <article
            key={member.id}
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              background: "#fff",
              overflow: "hidden",
            }}
          >
            <Image
              src={member.photo.src}
              alt={member.photo.alt}
              width={640}
              height={420}
              style={{ width: "100%", height: "auto", display: "block" }}
            />

            <div style={{ padding: "1rem" }}>
              <h3
                style={{
                  margin: "0 0 0.3rem",
                  fontFamily: "var(--font-serif)",
                  color: "var(--color-text-primary)",
                }}
              >
                {member.name}
              </h3>
              <p
                style={{
                  margin: "0 0 0.55rem",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: "var(--color-brand-orange)",
                }}
              >
                {member.role}
              </p>
              <p
                style={{
                  margin: 0,
                  lineHeight: 1.7,
                  color: "var(--color-text-secondary)",
                  fontSize: "0.92rem",
                }}
              >
                {member.bio}
              </p>
              {member.favoritePlace && (
                <p
                  style={{
                    margin: "0.6rem 0 0",
                    color: "var(--color-text-muted)",
                    fontSize: "0.82rem",
                  }}
                >
                  Favorite place: {member.favoritePlace}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-team-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 620px) {
          .about-team-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
}
