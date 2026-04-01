import Link from "next/link";
import { PageShell } from "../../components/layout/PageShell";
import { Section } from "../../components/layout/Section";
import { Container } from "../../components/layout/Container";
import { CTASection } from "../../components/sections/shared/CTASection";
import { tours } from "../../data/tours";

export const metadata = {
  title: "Deals",
  description:
    "Bekijk tijdelijke acties en promoties voor Suriname tours. Beperkte plekken beschikbaar.",
};

type DealConfig = {
  slug: string;
  tag: string;
  percentOff: number;
  note: string;
  validUntil: string;
};

const dealConfigs: DealConfig[] = [
  {
    slug: "2-day-bigi-pan-tour",
    tag: "Hot Deal",
    percentOff: 15,
    note: "Includes mangrove boat transfer",
    validUntil: "May 31, 2026",
  },
  {
    slug: "rayleigh-falls-adventure",
    tag: "Limited",
    percentOff: 12,
    note: "Guide + lunch included",
    validUntil: "June 15, 2026",
  },
  {
    slug: "danpaati-cultural-tour",
    tag: "Weekend Promo",
    percentOff: 10,
    note: "Small-group departure",
    validUntil: "June 22, 2026",
  },
  {
    slug: "historic-paramaribo-tour",
    tag: "City Special",
    percentOff: 20,
    note: "Best value half-day tour",
    validUntil: "June 10, 2026",
  },
];

function parsePrice(price: string): number {
  const num = Number((price.match(/\d+/g) ?? ["0"]).join(""));
  return Number.isNaN(num) ? 0 : num;
}

function formatPrice(value: number): string {
  return `€${value}`;
}

export default function DealsPage() {
  const deals = dealConfigs
    .map((cfg) => {
      const tour = tours.find((t) => t.slug === cfg.slug);
      if (!tour) return null;

      const base = parsePrice(tour.price);
      const discounted = Math.max(0, Math.round(base * (1 - cfg.percentOff / 100)));

      return {
        ...cfg,
        tour,
        base,
        discounted,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <PageShell headerVariant="solid">
      <Section
        variant="image"
        backgroundImage="/images/hero.jpg"
        style={{
          paddingTop: "calc(var(--header-height) + var(--space-xl))",
          paddingBottom: "var(--space-xl)",
        }}
      >
        <Container size="md">
          <p
            style={{
              margin: "0 0 0.55rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.78)",
            }}
          >
            Special offers
          </p>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5.2vw, 3.4rem)",
              lineHeight: 1.13,
              color: "#fff",
              maxWidth: "760px",
            }}
          >
            Current Deals For Your Next Suriname Trip
          </h1>
          <p
            style={{
              margin: "0.9rem 0 0",
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.75,
              maxWidth: "650px",
              fontSize: "1.05rem",
            }}
          >
            Grab limited promotions on selected departures. Prices update when spots run out, so secure your booking while these offers are active.
          </p>
        </Container>
      </Section>

      <Section variant="default" style={{ paddingTop: "var(--space-xl)" }}>
        <Container size="lg">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "var(--space-md)",
            }}
            className="deals-grid"
          >
            {deals.map((deal) => (
              <article
                key={deal.slug}
                style={{
                  border: "1px solid #e8e3da",
                  borderRadius: "18px",
                  overflow: "hidden",
                  background: "#fff",
                  boxShadow: "0 8px 26px rgba(12, 27, 40, 0.08)",
                }}
              >
                <div
                  style={{
                    height: "190px",
                    backgroundImage: `linear-gradient(rgba(18,27,39,0.2), rgba(18,27,39,0.35)), url(${deal.tour.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "0.8rem",
                      left: "0.8rem",
                      background: "var(--color-brand-orange)",
                      color: "#fff",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      padding: "0.35rem 0.6rem",
                      borderRadius: "999px",
                    }}
                  >
                    {deal.tag}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      top: "0.8rem",
                      right: "0.8rem",
                      background: "#13283a",
                      color: "#fff",
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      padding: "0.35rem 0.6rem",
                      borderRadius: "999px",
                    }}
                  >
                    -{deal.percentOff}%
                  </span>
                </div>

                <div style={{ padding: "1rem 1.1rem 1.15rem" }}>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.2rem",
                      lineHeight: 1.3,
                      color: "#1d1a14",
                    }}
                  >
                    {deal.tour.title}
                  </h2>
                  <p style={{ margin: "0.4rem 0 0", color: "var(--color-text-secondary)", fontSize: "0.9rem" }}>
                    {deal.note}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "0.6rem",
                      marginTop: "0.85rem",
                    }}
                  >
                    <span style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--color-brand-orange)" }}>
                      {formatPrice(deal.discounted)}
                    </span>
                    <span
                      style={{
                        fontSize: "0.95rem",
                        color: "var(--color-text-muted)",
                        textDecoration: "line-through",
                      }}
                    >
                      {formatPrice(deal.base)}
                    </span>
                  </div>

                  <p style={{ margin: "0.55rem 0 0", fontSize: "0.82rem", color: "#7c6f5e" }}>
                    Valid until {deal.validUntil}
                  </p>

                  <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.95rem", flexWrap: "wrap" }}>
                    <Link href={`/book?tour=${deal.tour.slug}`} className="btn btn-primary" style={{ fontSize: "0.84rem" }}>
                      Claim Deal
                    </Link>
                    <Link href="/tours" className="btn btn-outline-dark" style={{ fontSize: "0.84rem" }}>
                      View Tour
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <style>{`
            @media (max-width: 900px) {
              .deals-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </Container>
      </Section>

      <Section variant="muted" style={{ paddingTop: "var(--space-lg)", paddingBottom: "var(--space-lg)" }}>
        <Container size="md">
          <div
            style={{
              border: "1px dashed #d7cec0",
              borderRadius: "14px",
              background: "#fffdf9",
              padding: "1rem 1.1rem",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "1rem", color: "#2a2218" }}>Deal terms</h3>
            <p style={{ margin: "0.45rem 0 0", color: "#6a6053", lineHeight: 1.65, fontSize: "0.9rem" }}>
              Promotions are subject to seat availability and cannot be combined with other discounts. Final confirmation is provided after your booking request.
            </p>
          </div>
        </Container>
      </Section>

      <CTASection
        eyebrow="Need a custom offer?"
        title="Tell Us Your Dates And Group Size"
        description="For families, private groups or multi-tour combinations, we can create a tailored package."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Explore All Tours", href: "/tours" }}
        variant="dark"
      />
    </PageShell>
  );
}
