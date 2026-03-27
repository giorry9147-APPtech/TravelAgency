import { Section } from "../../layout/Section";
import type { MissionVisionContent } from "../../../types/brand";

interface MissionVisionBlockProps {
  content: MissionVisionContent;
}

export function MissionVisionBlock({ content }: MissionVisionBlockProps) {
  const items = [
    { key: "mission", label: "Mission", text: content.mission },
    { key: "vision", label: "Vision", text: content.vision },
    ...(content.promise
      ? [{ key: "promise", label: "Promise", text: content.promise }]
      : []),
  ];

  return (
    <Section variant="muted">
      <div
        className="mission-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "var(--space-md)",
        }}
      >
        {items.map((item) => (
          <article
            key={item.key}
            style={{
              background: "#fff",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-md)",
            }}
          >
            <span
              className="text-eyebrow"
              style={{
                display: "inline-block",
                marginBottom: "0.45rem",
              }}
            >
              {item.label}
            </span>
            <p
              style={{
                margin: 0,
                color: "var(--color-text-secondary)",
                lineHeight: 1.75,
                fontSize: "0.95rem",
              }}
            >
              {item.text}
            </p>
          </article>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .mission-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
}
