import React from "react";

type ValueCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export function ValueCard({ icon, title, description }: ValueCardProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "0.875rem",
        padding: "1.75rem",
        backgroundColor: "#fff",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-sm)",
        border: "1px solid var(--color-border)",
        transition: "box-shadow var(--transition-base), transform var(--transition-base)",
      }}
      className="value-card"
    >
      {/* Icon container */}
      <div
        style={{
          width: "52px",
          height: "52px",
          borderRadius: "var(--radius-md)",
          backgroundColor: "var(--color-brand-orange-light)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-brand-orange)",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "1.0625rem",
          fontWeight: 600,
          color: "var(--color-text-primary)",
          lineHeight: 1.3,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: "0.9rem",
          lineHeight: 1.75,
          color: "var(--color-text-secondary)",
          margin: 0,
        }}
      >
        {description}
      </p>

      <style>{`
        .value-card:hover {
          box-shadow: var(--shadow-card);
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
}
