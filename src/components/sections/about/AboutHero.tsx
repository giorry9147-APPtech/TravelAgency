import Image from "next/image";
import Link from "next/link";
import { Section } from "../../layout/Section";
import { Container } from "../../layout/Container";
import { SectionHeading } from "../../ui/SectionHeading";
import type { AboutHeroContent } from "../../../types/brand";

interface AboutHeroProps {
  content: AboutHeroContent;
}

export function AboutHero({ content }: AboutHeroProps) {
  return (
    <Section
      variant="muted"
      style={{ paddingTop: "calc(var(--header-height) + var(--space-xl))" }}
      noContainer
    >
      <Container size="lg">
        <div
          className="about-hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 1fr",
            gap: "var(--space-lg)",
            alignItems: "center",
          }}
        >
          <div>
            <SectionHeading
              eyebrow={content.eyebrow}
              title={content.title}
              description={content.subtitle}
              style={{ marginBottom: "var(--space-md)" }}
            />

            <ul
              style={{
                listStyle: "none",
                margin: "0 0 var(--space-md)",
                padding: 0,
                display: "grid",
                gap: "0.5rem",
                color: "var(--color-text-secondary)",
                fontSize: "0.95rem",
              }}
            >
              {content.trustPoints.map((point) => (
                <li key={point} style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <span aria-hidden="true" style={{ color: "var(--color-brand-orange)", fontWeight: 700 }}>
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <Link href={content.primaryCta.href} className="btn btn-primary">
                {content.primaryCta.label}
              </Link>
              {content.secondaryCta && (
                <Link href={content.secondaryCta.href} className="btn btn-outline-dark">
                  {content.secondaryCta.label}
                </Link>
              )}
            </div>
          </div>

          <div
            style={{
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              width={820}
              height={580}
              style={{ width: "100%", height: "auto", display: "block" }}
              priority
            />
          </div>
        </div>
      </Container>

      <style>{`
        @media (max-width: 900px) {
          .about-hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
}
