import React from "react";

type StepCardProps = {
  number: number;
  title: string;
  description: string;
  icon?: React.ReactNode;
  isLast?: boolean;
  inverse?: boolean;
};

export function StepCard({
  number,
  title,
  description,
  icon,
  isLast = false,
  inverse = false,
}: StepCardProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        flex: 1,
      }}
    >
      {/* Connector line (not on last step) */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="step-connector"
          style={{
            position: "absolute",
            top: "26px",
            left: "calc(50% + 26px)",
            right: "calc(-50% + 26px)",
            height: "2px",
            backgroundColor: inverse ? "rgba(255,255,255,0.78)" : "var(--color-border)",
            zIndex: 0,
          }}
        />
      )}

      {/* Circle */}
      <div
        style={{
          width: "52px",
          height: "52px",
          borderRadius: "50%",
          backgroundColor: "var(--color-brand-orange)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: icon ? "1.25rem" : "1.125rem",
          fontWeight: 700,
          fontFamily: "var(--font-serif)",
          flexShrink: 0,
          position: "relative",
          zIndex: 1,
          boxShadow: "0 4px 16px rgba(232,98,14,0.3)",
          marginBottom: "1.25rem",
        }}
      >
        {icon ?? number}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "1.0625rem",
          fontWeight: 600,
          color: inverse ? "rgba(255,255,255,0.98)" : "var(--color-text-primary)",
          marginBottom: "0.5rem",
          lineHeight: 1.3,
          textShadow: inverse ? "0 1px 8px rgba(0,0,0,0.35)" : "none",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: "0.9rem",
          lineHeight: 1.75,
          color: inverse ? "rgba(255,255,255,0.9)" : "var(--color-text-secondary)",
          maxWidth: "240px",
          textShadow: inverse ? "0 1px 8px rgba(0,0,0,0.3)" : "none",
        }}
      >
        {description}
      </p>

      {/* Hide connector on mobile */}
      <style>{`
        @media (max-width: 640px) {
          .step-connector { display: none; }
        }
      `}</style>
    </div>
  );
}
