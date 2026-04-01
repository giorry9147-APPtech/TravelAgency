"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Section } from "../../layout/Section";
import { Container } from "../../layout/Container";

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const SUBJECTS = [
  "Tour information",
  "Group booking",
  "Custom trip request",
  "Payment & pricing",
  "Existing booking",
  "Other",
];

const INFO_ITEMS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Location",
    value: "Paramaribo, Suriname",
    sub: "Tours depart from the city centre",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: "Phone / WhatsApp",
    value: "+597 000 0000",
    sub: "Mon–Sat · 08:00 – 18:00",
    href: "https://wa.me/5970000000",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: "Email",
    value: "info@packedandready.sr",
    sub: "We reply within 24 hours",
    href: "mailto:info@packedandready.sr",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: "Response time",
    value: "Within 24 hours",
    sub: "Urgent? Use WhatsApp",
  },
];

const fieldBase: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem 1rem",
  border: "1.5px solid #dddad4",
  borderRadius: "10px",
  fontSize: "0.9375rem",
  color: "#1a1a1a",
  background: "#fdfcfb",
  outline: "none",
  transition: "border-color 0.2s",
};

export function ContactPageClient() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate an async send (replace with real API call)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <>
      {/* Hero */}
      <Section
        variant="image"
        backgroundImage="/images/hero.jpg"
        style={{ paddingTop: "calc(var(--header-height) + var(--space-xl))", paddingBottom: "var(--space-2xl)" }}
      >
        <Container size="md">
          <p
            style={{
              margin: "0 0 0.5rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            Get in touch
          </p>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              color: "#fff",
              lineHeight: 1.15,
              marginBottom: "0.75rem",
            }}
          >
            We'd love to hear from you
          </h1>
          <p
            style={{
              maxWidth: "560px",
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.75,
              fontSize: "1.0625rem",
            }}
          >
            Questions about a tour, a custom trip, or a group booking? Drop us a message and we'll get back to you within 24 hours.
          </p>
        </Container>
      </Section>

      {/* Main content */}
      <Section variant="default" style={{ paddingTop: "var(--space-2xl)" }}>
        <Container size="lg">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.6fr",
              gap: "var(--space-xl)",
              alignItems: "start",
            }}
            className="contact-grid"
          >
            {/* Left: Info */}
            <div style={{ display: "grid", gap: "1.25rem" }}>
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.5rem",
                    color: "#1a1a1a",
                    marginBottom: "0.4rem",
                  }}
                >
                  Contact information
                </h2>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9375rem", lineHeight: 1.7 }}>
                  Reach us through any of the channels below or fill in the form and we'll follow up.
                </p>
              </div>

              {INFO_ITEMS.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    gap: "1rem",
                    alignItems: "flex-start",
                    padding: "1rem 1.125rem",
                    borderRadius: "14px",
                    border: "1px solid #eae6de",
                    background: "#faf8f5",
                  }}
                >
                  <div
                    style={{
                      flexShrink: 0,
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "var(--color-brand-orange-light)",
                      color: "var(--color-brand-orange)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--color-text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        style={{
                          display: "block",
                          fontWeight: 600,
                          fontSize: "0.9375rem",
                          color: "var(--color-brand-orange)",
                          textDecoration: "none",
                          margin: "0.15rem 0 0.1rem",
                        }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p style={{ margin: "0.15rem 0 0.1rem", fontWeight: 600, fontSize: "0.9375rem", color: "#1a1a1a" }}>
                        {item.value}
                      </p>
                    )}
                    <p style={{ margin: 0, fontSize: "0.8325rem", color: "var(--color-text-muted)" }}>{item.sub}</p>
                  </div>
                </div>
              ))}

              {/* WhatsApp quick CTA */}
              <a
                href="https://wa.me/5970000000"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.6rem",
                  padding: "0.85rem 1.25rem",
                  borderRadius: "12px",
                  background: "#25D366",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.9375rem",
                  textDecoration: "none",
                }}
              >
                <WhatsAppIcon />
                Chat via WhatsApp
              </a>

              {/* FAQ link */}
              <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)", textAlign: "center" }}>
                Looking for quick answers?{" "}
                <Link href="/faq" style={{ color: "var(--color-brand-orange)", fontWeight: 600 }}>
                  See our FAQ →
                </Link>
              </p>
            </div>

            {/* Right: Form */}
            <div
              style={{
                background: "#fff",
                border: "1px solid #e8e4de",
                borderRadius: "20px",
                padding: "2rem 2.25rem",
                boxShadow: "0 12px 40px rgba(15,30,45,0.08)",
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "50%",
                      background: "var(--color-brand-orange-light)",
                      color: "var(--color-brand-orange)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 1.25rem",
                      fontSize: "1.8rem",
                    }}
                  >
                    ✓
                  </div>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", marginBottom: "0.5rem" }}>
                    Message sent!
                  </h3>
                  <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.7, maxWidth: "380px", margin: "0 auto 1.5rem" }}>
                    Thanks for reaching out. We'll get back to you within 24 hours. For quicker responses, try WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setForm(INITIAL_FORM); setSubmitted(false); }}
                    className="btn btn-outline-dark"
                    style={{ fontSize: "0.875rem" }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate style={{ display: "grid", gap: "1.125rem" }}>
                  <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "#1a1a1a", marginBottom: "0.25rem" }}>
                    Send us a message
                  </h2>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="form-row">
                    <label style={{ display: "grid", gap: "0.35rem" }}>
                      <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#3b3328" }}>
                        Full name <span style={{ color: "var(--color-brand-orange)" }}>*</span>
                      </span>
                      <input
                        style={fieldBase}
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        autoComplete="name"
                      />
                    </label>
                    <label style={{ display: "grid", gap: "0.35rem" }}>
                      <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#3b3328" }}>
                        Email address <span style={{ color: "var(--color-brand-orange)" }}>*</span>
                      </span>
                      <input
                        style={fieldBase}
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </label>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="form-row">
                    <label style={{ display: "grid", gap: "0.35rem" }}>
                      <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#3b3328" }}>Phone / WhatsApp</span>
                      <input
                        style={fieldBase}
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+597 ..."
                        autoComplete="tel"
                      />
                    </label>
                    <label style={{ display: "grid", gap: "0.35rem" }}>
                      <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#3b3328" }}>
                        Subject <span style={{ color: "var(--color-brand-orange)" }}>*</span>
                      </span>
                      <select
                        style={{ ...fieldBase, appearance: "none", cursor: "pointer" }}
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a subject</option>
                        {SUBJECTS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label style={{ display: "grid", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#3b3328" }}>
                      Message <span style={{ color: "var(--color-brand-orange)" }}>*</span>
                    </span>
                    <textarea
                      style={{ ...fieldBase, minHeight: "160px", resize: "vertical" }}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us what you're looking for — tour type, dates, group size, any questions..."
                    />
                  </label>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                    style={{
                      fontSize: "0.9375rem",
                      padding: "0.85rem 1.5rem",
                      opacity: loading ? 0.7 : 1,
                      cursor: loading ? "not-allowed" : "pointer",
                    }}
                  >
                    {loading ? "Sending…" : "Send message →"}
                  </button>

                  <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", textAlign: "center" }}>
                    We never share your data. See our{" "}
                    <Link href="/terms-conditions" style={{ color: "var(--color-brand-orange)" }}>
                      terms &amp; conditions
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
