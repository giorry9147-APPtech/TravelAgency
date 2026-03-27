import React from "react";

interface TrustBadge {
  icon: string;
  label: string;
}

const DEFAULT_BADGES: TrustBadge[] = [
  { icon: "✓", label: "Free cancellation" },
  { icon: "🏅", label: "Local expert guides" },
  { icon: "⚡", label: "Response within 24h" },
  { icon: "💳", label: "Flexible payment" },
  { icon: "🌿", label: "All-inclusive pricing" },
];

interface TrustBadgeStripProps {
  badges?: TrustBadge[];
  variant?: "light" | "dark" | "orange";
}

export function TrustBadgeStrip({
  badges = DEFAULT_BADGES,
  variant = "light",
}: TrustBadgeStripProps) {
  const bg =
    variant === "dark"
      ? "rgba(255,255,255,0.08)"
      : variant === "orange"
      ? "rgba(255,255,255,0.15)"
      : "var(--color-muted, #f7f4f0)";

  const textColor =
    variant === "light" ? "var(--color-text-secondary)" : "rgba(255,255,255,0.9)";

  const borderColor =
    variant === "light" ? "var(--color-border)" : "rgba(255,255,255,0.15)";

  return (
    <div
      style={{
        background: bg,
        borderTop: `1px solid ${borderColor}`,
        borderBottom: `1px solid ${borderColor}`,
        padding: "0.875rem 0",
      }}
    >
      <ul
        className="trust-strip"
        style={{
          listStyle: "none",
          margin: "0 auto",
          padding: "0 var(--space-lg)",
          maxWidth: "var(--container-lg, 1200px)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "1rem 2rem",
        }}
      >
        {badges.map((b) => (
          <li
            key={b.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: textColor,
              whiteSpace: "nowrap",
            }}
          >
            <span aria-hidden="true" style={{ fontSize: "1rem" }}>
              {b.icon}
            </span>
            {b.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
