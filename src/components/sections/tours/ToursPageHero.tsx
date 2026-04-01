import React from "react";
import Link from "next/link";
import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type ToursPageHeroProps = {
  eyebrow?: string;
  title: string;
  intro: string;
  breadcrumb?: BreadcrumbItem[];
};

export function ToursPageHero({
  eyebrow,
  title,
  intro,
  breadcrumb = [
    { label: "Home", href: "/" },
    { label: "All Tours" },
  ],
}: ToursPageHeroProps) {
  return (
    <Section
      variant="image"
      id="tours-hero"
      backgroundImage="/images/hero.jpg"
      style={{
        paddingTop: "calc(var(--header-height) + var(--space-lg))",
        paddingBottom: "var(--space-xl)",
      }}
    >
      <nav aria-label="Breadcrumb" style={{ marginBottom: "0.875rem" }}>
        <ol
          role="list"
          style={{
            listStyle: "none",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flexWrap: "wrap",
            color: "rgba(255,255,255,0.8)",
            fontSize: "0.8125rem",
          }}
        >
          {breadcrumb.map((item, idx) => {
            const isLast = idx === breadcrumb.length - 1;
            return (
              <li key={`${item.label}-${idx}`} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {item.href && !isLast ? (
                  <Link href={item.href} style={{ color: "rgba(255,255,255,0.85)" }}>
                    {item.label}
                  </Link>
                ) : (
                  <span style={{ color: isLast ? "#ffffff" : "rgba(255,255,255,0.85)" }}>
                    {item.label}
                  </span>
                )}
                {!isLast ? <span aria-hidden="true">/</span> : null}
              </li>
            );
          })}
        </ol>
      </nav>

      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={intro}
        titleAs="h1"
        inverse
        style={{ marginBottom: 0, maxWidth: "720px" }}
      />
    </Section>
  );
}
