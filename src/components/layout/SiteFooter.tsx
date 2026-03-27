import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "./Container";

const QUICK_LINKS = [
  { label: "All Tours", href: "/tours" },
  { label: "Tour Calendar", href: "/tourcalendar" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "Deals & Offers", href: "/deals" },
];

const TOP_TOURS = [
  { label: "1-Day Brownsberg Tour", href: "/tours/1-daagse-brownsberg-tour" },
  { label: "2-Day Bigi Pan Tour", href: "/tours/2-day-bigi-pan-tour" },
  { label: "3 Days Isadou", href: "/tours/3-days-isadou" },
  { label: "Afobaka Day Trip", href: "/tours/afobaka-resort-day-trip" },
  { label: "Historic Paramaribo", href: "/tours/historic-paramaribo-tour" },
  { label: "Frans Guyana Shopping", href: "/tours/frans-guyana-shopping-tour" },
];

const footerLinkStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "rgba(255,255,255,0.6)",
  transition: "color var(--transition-base)",
  display: "inline-block",
};

const columnHeadingStyle: React.CSSProperties = {
  fontSize: "0.75rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "#ffffff",
  marginBottom: "1.125rem",
};

export function SiteFooter() {
  return (
    <footer style={{ backgroundColor: "var(--color-brand-dark)", color: "rgba(255,255,255,0.85)" }}>
      {/* Main grid */}
      <Container>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-xl)",
            paddingTop: "var(--space-2xl)",
            paddingBottom: "var(--space-xl)",
          }}
        >
          {/* Brand column */}
          <div>
            <Link href="/" aria-label="Packed and Ready Travel — home" style={{ display: "inline-block", marginBottom: "1rem" }}>
              <Image
                src="/brand/PR-logo.png"
                alt="Packed and Ready Travel"
                width={130}
                height={82}
                style={{
                  height: "40px",
                  width: "auto",
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                }}
              />
            </Link>
            <p
              style={{
                fontSize: "0.9rem",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.6)",
                marginBottom: "1.5rem",
                maxWidth: "260px",
              }}
            >
              Going beyond your expectations. Discover the beauty of Suriname
              with expert-guided tours.
            </p>
            <div style={{ display: "flex", gap: "0.625rem" }}>
              {SOCIALS.map((s) => (
                <SocialButton key={s.icon} {...s} />
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p style={columnHeadingStyle}>Quick Links</p>
            <ul role="list" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} style={footerLinkStyle}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular tours */}
          <div>
            <p style={columnHeadingStyle}>Popular Tours</p>
            <ul role="list" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {TOP_TOURS.map((tour) => (
                <li key={tour.href}>
                  <Link href={tour.href} style={footerLinkStyle}>
                    {tour.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + CTA */}
          <div>
            <p style={columnHeadingStyle}>Contact</p>
            <address
              style={{
                fontStyle: "normal",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.6)",
                marginBottom: "1.5rem",
              }}
            >
              <span>📍 Paramaribo, Suriname</span>
              <a
                href="mailto:info@packedandreadytravel.com"
                style={{ ...footerLinkStyle, display: "flex", gap: "0.375rem" }}
              >
                ✉️ info@packedandreadytravel.com
              </a>
              <a
                href="https://wa.me/yourphonenumber"
                style={{ ...footerLinkStyle, display: "flex", gap: "0.375rem" }}
              >
                💬 WhatsApp Us
              </a>
            </address>
            <Link href="/book" className="btn btn-primary" style={{ fontSize: "0.875rem" }}>
              Book a Tour
            </Link>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <Container>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.75rem",
              paddingTop: "1.125rem",
              paddingBottom: "1.125rem",
              fontSize: "0.8125rem",
              color: "rgba(255,255,255,0.35)",
            }}
          >
            <span>
              © {new Date().getFullYear()} Packed and Ready Travel. All rights
              reserved.
            </span>
            <div style={{ display: "flex", gap: "1.25rem" }}>
              <Link href="/terms" style={{ color: "inherit" }}>
                Terms &amp; Conditions
              </Link>
              <Link href="/privacy" style={{ color: "inherit" }}>
                Privacy Policy
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

/* ── Social icon button ── */

type Social = { label: string; href: string; icon: string };

const SOCIALS: Social[] = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "WhatsApp", href: "https://wa.me/yourphonenumber", icon: "whatsapp" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
];

function SocialButton({ label, href, icon }: Social) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "38px",
        height: "38px",
        borderRadius: "var(--radius-full)",
        backgroundColor: "rgba(255,255,255,0.1)",
        color: "#fff",
        flexShrink: 0,
        transition: "background var(--transition-base)",
      }}
    >
      {icon === "facebook" && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      )}
      {icon === "instagram" && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
        </svg>
      )}
      {icon === "whatsapp" && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      )}
      {icon === "youtube" && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
          <polygon fill="#1a1a2e" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
        </svg>
      )}
    </a>
  );
}
