import React from "react";

type InfoStep = {
  icon: string;
  title: string;
  body: string;
};

const STEPS: InfoStep[] = [
  {
    icon: "📋",
    title: "Submit your request",
    body: "Fill in the form with your details and preferred date. No payment needed at this stage.",
  },
  {
    icon: "📲",
    title: "We confirm within 24 hours",
    body: "Our team will check availability and contact you by email and WhatsApp to confirm.",
  },
  {
    icon: "💳",
    title: "Pay to secure your spot",
    body: "Once confirmed, a deposit secures your booking. Final balance is due before departure.",
  },
  {
    icon: "🌴",
    title: "Enjoy your adventure",
    body: "On the day, we handle transport, the guide, and the experience. You just show up.",
  },
];

const REASSURANCE = [
  { label: "Free cancellation", detail: "Cancel up to 7 days before departure for a full refund." },
  { label: "Flexible payment", detail: "Deposit now, balance before departure — we keep it simple." },
  { label: "Local expert guides", detail: "Every tour runs with a vetted, experienced local guide." },
  { label: "All-inclusive packages", detail: "Transport, meals and entrance fees are included unless stated." },
];

export function BookingInfoBlock() {
  return (
    <section style={{ marginTop: "var(--space-lg)" }}>
      {/* How it works */}
      <h2
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "1.25rem",
          marginBottom: "1rem",
        }}
      >
        How Booking Works
      </h2>

      <div
        className="booking-steps-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: "0.75rem",
          marginBottom: "var(--space-lg)",
        }}
      >
        {STEPS.map((step, i) => (
          <div
            key={step.title}
            style={{
              background: "#fff",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "1rem",
              display: "grid",
              gap: "0.4rem",
            }}
          >
            <span style={{ fontSize: "1.5rem" }}>{step.icon}</span>
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                color: "var(--color-brand-orange)",
              }}
            >
              Step {i + 1}
            </span>
            <strong style={{ fontSize: "0.9rem" }}>{step.title}</strong>
            <p style={{ fontSize: "0.8125rem", color: "var(--color-text-secondary)" }}>{step.body}</p>
          </div>
        ))}
      </div>

      {/* Reassurance row */}
      <div
        className="booking-reassurance-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "0.625rem",
        }}
      >
        {REASSURANCE.map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "flex-start",
              background: "#fff",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "0.75rem",
            }}
          >
            <span
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                backgroundColor: "var(--color-brand-orange)",
                color: "#fff",
                fontSize: "0.65rem",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                marginTop: "0.1rem",
              }}
            >
              ✓
            </span>
            <div>
              <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{item.label}</p>
              <p style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 860px) {
          .booking-steps-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 540px) {
          .booking-steps-grid { grid-template-columns: 1fr !important; }
          .booking-reassurance-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
