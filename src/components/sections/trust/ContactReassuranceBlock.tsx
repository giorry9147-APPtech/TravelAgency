import React from "react";

const CONTACT_ITEMS = [
  {
    icon: "💬",
    title: "Chat on WhatsApp",
    description: "Fast replies, usually within a few hours.",
    action: {
      label: "Message us",
      href: "https://wa.me/597XXXXXXX?text=Hi%2C%20I%20have%20a%20question%20about%20a%20tour",
    },
  },
  {
    icon: "✉️",
    title: "Send an email",
    description: "We reply to every enquiry within 24 hours.",
    action: {
      label: "info@packedandreadytravel.com",
      href: "mailto:info@packedandreadytravel.com",
    },
  },
  {
    icon: "🗓️",
    title: "Request a callback",
    description: "Tell us when suits you and we'll call back.",
    action: { label: "Book a call", href: "/contact" },
  },
  {
    icon: "🏆",
    title: "Trusted since 2015",
    description: "Hundreds of satisfied travellers every year.",
    action: null,
  },
];

export function ContactReassuranceBlock() {
  return (
    <div
      className="contact-reassurance-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "var(--space-md)",
      }}
    >
      {CONTACT_ITEMS.map((item) => (
        <div
          key={item.title}
          style={{
            background: "var(--color-surface, #fff)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--color-border)",
            padding: "var(--space-md)",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          <span aria-hidden="true" style={{ fontSize: "1.75rem" }}>
            {item.icon}
          </span>
          <strong
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "1rem",
              color: "var(--color-text-primary)",
            }}
          >
            {item.title}
          </strong>
          <p
            style={{
              margin: 0,
              fontSize: "0.875rem",
              color: "var(--color-text-secondary)",
              lineHeight: 1.55,
              flex: 1,
            }}
          >
            {item.description}
          </p>
          {item.action && (
            <a
              href={item.action.href}
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                color: "var(--color-brand-orange)",
                textDecoration: "none",
                marginTop: "0.25rem",
              }}
            >
              {item.action.label} →
            </a>
          )}
        </div>
      ))}

      <style>{`
        @media (max-width: 900px) {
          .contact-reassurance-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .contact-reassurance-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
