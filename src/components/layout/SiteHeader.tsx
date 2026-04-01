"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MobileNav } from "./MobileNav";
import type { NavLink, SiteHeaderVariant } from "../../types/layout";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "All Tours", href: "/tours" },
  { label: "Calendar", href: "/tourcalendar" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "Deals", href: "/deals" },
];

export type SiteHeaderProps = {
  variant?: SiteHeaderVariant;
  showTopBar?: boolean;
  showSecondaryCta?: boolean;
};

export function SiteHeader({
  variant = "solid",
  showTopBar = false,
  showSecondaryCta = true,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Scroll listener only active for transparent headers
  useEffect(() => {
    if (variant !== "transparent") return;
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant]);

  const isTransparent = variant === "transparent" && !scrolled;

  return (
    <>
      {/* Optional top announcement bar — extend later */}
      {showTopBar && (
        <div
          style={{
            backgroundColor: "var(--color-brand-orange)",
            color: "#fff",
            textAlign: "center",
            fontSize: "0.8125rem",
            fontWeight: 500,
            padding: "0.5rem var(--container-pad-x)",
          }}
        >
          🌴 New tours added for 2026 —{" "}
          <Link href="/tours" style={{ textDecoration: "underline", color: "#fff" }}>
            View all tours
          </Link>
        </div>
      )}

      <header
        style={{
          position: variant === "transparent" ? "fixed" : "sticky",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: "var(--header-height)",
          display: "flex",
          alignItems: "center",
          backgroundColor: isTransparent ? "transparent" : "#ffffff",
          boxShadow: isTransparent ? "none" : "var(--shadow-header)",
          borderBottom: isTransparent ? "none" : "1px solid var(--color-border)",
          transition:
            "background-color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 var(--container-pad-x)",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-sm)",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="Packed and Ready Travel — home"
            style={{ flexShrink: 0, display: "flex", alignItems: "center" }}
          >
            <Image
              src="/brand/PR-logo.png"
              alt="Packed and Ready Travel"
              width={170}
              height={106}
              priority
              style={{
                height: "52px",
                width: "auto",
                objectFit: "contain",
                filter: isTransparent ? "drop-shadow(0 2px 8px rgba(0, 0, 0, 0.35))" : "none",
                transition: "filter 0.3s ease",
              }}
            />
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="header-desktop-nav"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-md)",
              flex: 1,
              marginLeft: "var(--space-sm)",
            }}
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: isActive ? 700 : 500,
                    color: isTransparent
                      ? "rgba(255,255,255,0.92)"
                      : isActive
                      ? "var(--color-brand-orange)"
                      : "var(--color-text-primary)",
                    transition: "color var(--transition-base)",
                    whiteSpace: "nowrap",
                    borderBottom: isActive && !isTransparent ? "2px solid var(--color-brand-orange)" : "2px solid transparent",
                    paddingBottom: "2px",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div
            className="header-ctas"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-xs)",
              marginLeft: "auto",
              flexShrink: 0,
            }}
          >
            {showSecondaryCta && (
              <a
                href="https://wa.me/yourphonenumber"
                aria-label="Chat via WhatsApp"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: isTransparent
                    ? "rgba(255,255,255,0.85)"
                    : "var(--color-text-secondary)",
                  padding: "0.5rem 0.875rem",
                  borderRadius: "var(--radius-md)",
                  transition: "color var(--transition-base)",
                  whiteSpace: "nowrap",
                }}
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            )}
            <Link
              href="/book"
              className="btn btn-primary"
              style={{ fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}
            >
              Book Now
            </Link>
          </div>

          {/* Hamburger — visible only on mobile via CSS */}
          <button
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
            className="header-hamburger"
            style={{
              display: "none",
              padding: "0.5rem",
              marginLeft: "auto",
              color: isTransparent ? "#fff" : "var(--color-text-primary)",
              transition: "color var(--transition-base)",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      <MobileNav
        id="mobile-navigation"
        links={NAV_LINKS}
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* Responsive display rules — no Tailwind dependency */}
      <style>{`
        @media (max-width: 900px) {
          .header-desktop-nav { display: none !important; }
          .header-ctas        { display: none !important; }
          .header-hamburger   { display: flex !important; }
        }
      `}</style>
    </>
  );
}

/* ── Internal icon components ── */

function WhatsAppIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
