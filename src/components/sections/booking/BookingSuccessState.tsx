import React from "react";
import Link from "next/link";

type BookingSuccessStateProps = {
  name?: string;
  onReset?: () => void;
};

export function BookingSuccessState({ name, onReset }: BookingSuccessStateProps) {
  return (
    <section
      style={{
        textAlign: "center",
        padding: "var(--space-xl) var(--space-sm)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
      }}
    >
      {/* Icon */}
      <div
        aria-hidden="true"
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          backgroundColor: "var(--color-brand-orange)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "2rem",
        }}
      >
        ✓
      </div>

      <h2
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(1.5rem, 4vw, 2rem)",
        }}
      >
        Booking Request Received!
      </h2>

      <p
        style={{
          color: "var(--color-text-secondary)",
          fontSize: "1rem",
          lineHeight: 1.7,
          maxWidth: "480px",
        }}
      >
        {name ? `Thank you, ${name}. ` : ""}
        We have received your booking request and will contact you within 24 hours to confirm availability and next steps.
      </p>

      {/* What to expect */}
      <div
        style={{
          background: "var(--color-bg-muted)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-md)",
          padding: "1.25rem",
          textAlign: "left",
          maxWidth: "420px",
          width: "100%",
          display: "grid",
          gap: "0.625rem",
        }}
      >
        <p style={{ fontWeight: 600, marginBottom: "0.25rem" }}>What happens next:</p>
        {[
          "Check your email for a confirmation.",
          "Our team will reach out via WhatsApp or email within 24 hours.",
          "We confirm availability and send payment details.",
          "Pay deposit to secure your spot — balance due before departure.",
        ].map((step) => (
          <p key={step} style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)", display: "flex", gap: "0.5rem" }}>
            <span style={{ color: "var(--color-brand-orange)", flexShrink: 0 }}>→</span>
            {step}
          </p>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center", marginTop: "0.5rem" }}>
        <Link href="/tours" className="btn btn-primary">
          Explore More Tours
        </Link>
        {onReset && (
          <button
            onClick={onReset}
            className="btn btn-outline-dark"
          >
            Make Another Booking
          </button>
        )}
      </div>
    </section>
  );
}
