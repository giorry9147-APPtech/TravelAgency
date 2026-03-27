import React from "react";
import { Container } from "./Container";
import type { SectionVariant, ContainerSize } from "../../types/layout";

type SectionProps = {
  children: React.ReactNode;
  variant?: SectionVariant;
  backgroundImage?: string;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  containerSize?: ContainerSize;
  /** Skip the inner Container wrapper — useful for full-bleed layouts */
  noContainer?: boolean;
};

const baseSection: React.CSSProperties = {
  position: "relative",
};

const variantStyles: Record<SectionVariant, React.CSSProperties> = {
  default: {
    backgroundColor: "var(--color-bg)",
    paddingTop: "var(--space-2xl)",
    paddingBottom: "var(--space-2xl)",
  },
  muted: {
    backgroundColor: "var(--color-bg-muted)",
    paddingTop: "var(--space-2xl)",
    paddingBottom: "var(--space-2xl)",
  },
  dark: {
    backgroundColor: "var(--color-bg-dark)",
    color: "var(--color-text-inverse)",
    paddingTop: "var(--space-2xl)",
    paddingBottom: "var(--space-2xl)",
  },
  image: {
    paddingTop: "var(--space-3xl)",
    paddingBottom: "var(--space-3xl)",
    color: "var(--color-text-inverse)",
  },
  compact: {
    backgroundColor: "var(--color-bg)",
    paddingTop: "var(--space-lg)",
    paddingBottom: "var(--space-lg)",
  },
};

export function Section({
  children,
  variant = "default",
  backgroundImage,
  id,
  className,
  style,
  containerSize = "lg",
  noContainer = false,
}: SectionProps) {
  const isImageVariant = variant === "image";

  const sectionStyle: React.CSSProperties = {
    ...baseSection,
    ...variantStyles[variant],
    ...(isImageVariant && backgroundImage
      ? {
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }
      : {}),
    ...style,
  };

  return (
    <section id={id} className={className} style={sectionStyle}>
      {noContainer ? (
        children
      ) : (
        <Container size={containerSize}>{children}</Container>
      )}
    </section>
  );
}
