import { PageShell } from "../../components/layout/PageShell";
import { Section } from "../../components/layout/Section";
import { ToursCalendarExperience } from "../../components/sections/tours/ToursCalendarExperience";

export default function TourCalendarPage() {
  return (
    <PageShell headerVariant="solid">
      <Section
        variant="image"
        backgroundImage="/images/hero.png"
        style={{
          paddingTop: "calc(var(--header-height) + var(--space-lg))",
        }}
      >
        <div style={{ marginBottom: "1.25rem" }}>
          <p
            style={{
              margin: 0,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontSize: "0.78rem",
              fontWeight: 700,
              color: "rgba(255,255,255,0.82)",
            }}
          >
            Tour calendar
          </p>
          <h1
            style={{
              margin: "0.3rem 0 0.55rem",
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 4.8vw, 3rem)",
              color: "#ffffff",
            }}
          >
            Live Departure Calendar
          </h1>
          <p style={{ margin: 0, maxWidth: "70ch", color: "rgba(255,255,255,0.9)", lineHeight: 1.7 }}>
            Browse the real departure dates for all current tours, jump between months, and click any date to
            inspect what is leaving that day.
          </p>
        </div>

        <ToursCalendarExperience />
      </Section>
    </PageShell>
  );
}
