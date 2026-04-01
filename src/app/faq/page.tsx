import { PageShell } from "../../components/layout/PageShell";
import { Section } from "../../components/layout/Section";
import { Container } from "../../components/layout/Container";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { FAQCategoryBlock } from "../../components/features/faq/FAQCategoryBlock";
import { TrustCTASection } from "../../components/sections/trust/TrustCTASection";
import { faqs, FAQ_CATEGORIES } from "../../data/faq";

export const metadata = {
  title: "FAQ | Packed & Ready Travel",
  description:
    "Answers to your most common questions about booking, payment, transport, packing, and travelling with Packed & Ready Travel.",
};

export default function FAQPage() {
  return (
    <PageShell headerVariant="solid">
      {/* Hero */}
      <Section
        variant="image"
        backgroundImage="/images/hero.png"
        style={{ paddingTop: "calc(var(--header-height) + var(--space-xl))" }}
      >
        <Container size="md">
          <SectionHeading
            eyebrow="Help Centre"
            title="Frequently Asked Questions"
            description="Everything you need to know before, during, and after booking your tour with us. Can't find what you're looking for? Contact us directly."
            align="center"
            inverse
            style={{ marginBottom: 0 }}
          />
        </Container>
      </Section>

      {/* Category navigation pills */}
      <Section variant="default" style={{ paddingTop: "var(--space-lg)", paddingBottom: 0 }}>
        <Container size="lg">
          <nav aria-label="FAQ categories" style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {FAQ_CATEGORIES.map((cat) => {
              const count = faqs.filter((f) => f.category === cat.id).length;
              if (count === 0) return null;
              return (
                <a
                  key={cat.id}
                  href={`#faq-${cat.id}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    padding: "0.4rem 1rem",
                    borderRadius: "999px",
                    border: "1px solid var(--color-border)",
                    background: "var(--color-surface, #fff)",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "var(--color-text-primary)",
                    textDecoration: "none",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                >
                  <span aria-hidden="true">{cat.icon}</span>
                  {cat.label}
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--color-text-secondary)",
                      background: "var(--color-muted, #f5f5f5)",
                      borderRadius: "999px",
                      padding: "0 6px",
                    }}
                  >
                    {count}
                  </span>
                </a>
              );
            })}
          </nav>
        </Container>
      </Section>

      {/* All category blocks */}
      <Section variant="default" style={{ paddingTop: "var(--space-lg)" }}>
        <Container size="lg">
          {FAQ_CATEGORIES.map((cat) => {
            const items = faqs.filter((f) => f.category === cat.id);
            return (
              <FAQCategoryBlock key={cat.id} meta={cat} items={items} />
            );
          })}
        </Container>
      </Section>

      <TrustCTASection
        eyebrow="Still have questions?"
        title="We're happy to help"
        description="Can't find the answer you need? Our team is available via WhatsApp, email, or phone. We usually respond within a few hours."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Browse Tours"
        secondaryHref="/tours"
      />
    </PageShell>
  );
}
