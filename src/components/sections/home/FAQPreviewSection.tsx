import React from "react";
import Link from "next/link";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import { FAQAccordion } from "../../features/faq/FAQAccordion";
import { homepageFaqs } from "../../../data/faq";

export function FAQPreviewSection() {
  return (
    <Section variant="default" id="faq">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "calc(var(--space-xl) * 1.5)",
          alignItems: "start",
        }}
        className="faq-layout"
      >
        {/* Left column */}
        <div className="faq-intro">
          <SectionHeading
            eyebrow="Got questions?"
            title="Frequently Asked Questions"
            description="Everything you need to know about booking a tour with Packed &amp; Ready Travel."
            style={{ marginBottom: "var(--space-lg)" }}
          />
          <Link href="/faq" className="btn btn-primary">
            View All FAQs
          </Link>
        </div>

        {/* Right column — accordion */}
        <FAQAccordion items={homepageFaqs} />
      </div>

      <style>{`
        @media (max-width: 820px) {
          .faq-layout {
            grid-template-columns: 1fr !important;
            gap: var(--space-lg) !important;
          }
          .faq-intro a {
            display: none;
          }
        }
      `}</style>
    </Section>
  );
}
