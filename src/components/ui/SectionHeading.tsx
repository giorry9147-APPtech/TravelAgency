import React from "react";
import type { TextAlign } from "../../types/layout";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: TextAlign;
  titleAs?: "h1" | "h2" | "h3";
  /** White text variant — use on dark/image backgrounds */
  inverse?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleAs: Title = "h2",
  inverse = false,
  className,
  style,
}: SectionHeadingProps) {
  return (
    <div
      className={className}
      style={{
        textAlign: align,
        marginBottom: "var(--space-lg)",
        ...(align === "center"
          ? { marginLeft: "auto", marginRight: "auto" }
          : {}),
        ...style,
      }}
    >
      {eyebrow && (
        <span
          className="text-eyebrow"
          style={{
            display: "block",
            marginBottom: "0.625rem",
            ...(inverse ? { color: "rgba(255,255,255,0.7)" } : {}),
          }}
        >
          {eyebrow}
        </span>
      )}

      <Title
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
          fontWeight: 700,
          lineHeight: 1.2,
          color: inverse ? "var(--color-text-inverse)" : "var(--color-text-primary)",
          marginBottom: description ? "var(--space-sm)" : 0,
        }}
      >
        {title}
      </Title>

      {description && (
        <p
          style={{
            fontSize: "1.0625rem",
            lineHeight: 1.75,
            color: inverse
              ? "rgba(255,255,255,0.8)"
              : "var(--color-text-secondary)",
            maxWidth: align === "center" ? "560px" : undefined,
            margin: align === "center" ? "0 auto" : undefined,
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
