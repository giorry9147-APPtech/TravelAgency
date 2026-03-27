import React from "react";
import Link from "next/link";
import { Container } from "../../layout/Container";
import type { CtaLink } from "../../../types/layout";

type CTASectionVariant = "orange" | "dark" | "image";

type CTASectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
  variant?: CTASectionVariant;
  /** Required when variant="image" */
  backgroundImage?: string;
  id?: string;
};

const variantBg: Record<CTASectionVariant, React.CSSProperties> = {
  orange: {
    background:
      "linear-gradient(135deg, var(--color-brand-orange) 0%, var(--color-brand-orange-hover) 100%)",
  },
  dark: {
    backgroundColor: "var(--color-brand-dark)",
  },
  image: {},
};

export function CTASection({
  eyebrow,
  title,
  description,
  primaryCta = { label: "View All Tours", href: "/tours" },
  secondaryCta,
  variant = "orange",
  backgroundImage,
  id,
}: CTASectionProps) {
  const isImage = variant === "image" && backgroundImage;

  return (
    <section
      id={id}
      style={{
        ...variantBg[variant],
        ...(isImage
          ? {
              backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }
          : {}),
        padding: "var(--space-xl) 0",
      }}
    >
      <Container size="md">
        <div
          style={{
            textAlign: "center",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--space-sm)",
          }}
        >
          {eyebrow && (
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.75)",
              }}
            >
              {eyebrow}
            </span>
          )}

          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              maxWidth: "640px",
            }}
          >
            {title}
          </h2>

          {description && (
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.85)",
                maxWidth: "520px",
              }}
            >
              {description}
            </p>
          )}

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
              justifyContent: "center",
              marginTop: "var(--space-sm)",
            }}
          >
            <Link href={primaryCta.href} className="btn btn-white">
              {primaryCta.label}
            </Link>

            {secondaryCta && (
              <Link href={secondaryCta.href} className="btn btn-outline">
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
