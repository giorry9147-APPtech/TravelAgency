import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import type { BrandStoryContent } from "../../../types/brand";

interface BrandStorySectionProps {
  content: BrandStoryContent;
}

export function BrandStorySection({ content }: BrandStorySectionProps) {
  return (
    <Section variant="default">
      <div
        className="brand-story-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr",
          gap: "var(--space-lg)",
          alignItems: "start",
        }}
      >
        <div>
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.intro}
            style={{ marginBottom: "var(--space-md)" }}
          />

          <div style={{ display: "grid", gap: "var(--space-md)" }}>
            {content.blocks.map((block) => (
              <article
                key={block.title}
                style={{
                  borderLeft: "3px solid var(--color-brand-orange)",
                  paddingLeft: "0.875rem",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 0.4rem",
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.1rem",
                    color: "var(--color-text-primary)",
                  }}
                >
                  {block.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    lineHeight: 1.75,
                    color: "var(--color-text-secondary)",
                    fontSize: "0.95rem",
                  }}
                >
                  {block.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        <aside
          style={{
            background: "var(--color-bg-muted)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-lg)",
            padding: "var(--space-md)",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              marginBottom: "0.7rem",
              fontFamily: "var(--font-serif)",
              fontSize: "1.1rem",
              color: "var(--color-text-primary)",
            }}
          >
            What makes us different
          </h3>
          <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "0.45rem" }}>
            {content.differentiators.map((item) => (
              <li key={item} style={{ color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .brand-story-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
}
