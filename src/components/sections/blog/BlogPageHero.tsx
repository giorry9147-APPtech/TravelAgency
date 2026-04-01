import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";

export function BlogPageHero() {
  return (
    <Section
      variant="image"
      backgroundImage="/images/hero.png"
      style={{
        paddingTop: "calc(var(--header-height) + var(--space-xl))",
      }}
    >
      <SectionHeading
        eyebrow="Travel Journal"
        title="Stories, tips, and local insight for exploring Suriname"
        description="A cleaner, more useful blog experience with practical travel advice, destination inspiration, and local context before you book."
        align="center"
        inverse
        style={{ maxWidth: "760px", marginLeft: "auto", marginRight: "auto", marginBottom: "var(--space-md)" }}
      />

      <div
        className="blog-hero-points"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        {[
          "Destination advice",
          "Packing guidance",
          "Local culture tips",
          "Experience-led travel ideas",
        ].map((item) => (
          <span
            key={item}
            style={{
              padding: "0.45rem 0.9rem",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.45)",
              background: "rgba(255,255,255,0.15)",
              fontSize: "0.85rem",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </Section>
  );
}