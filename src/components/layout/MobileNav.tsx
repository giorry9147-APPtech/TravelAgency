"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink } from "../../types/layout";

type MobileNavProps = {
  id?: string;
  links: NavLink[];
  isOpen: boolean;
  onClose: () => void;
};

export function MobileNav({ id, links, isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  // Prevent background scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 150,
          background: "rgba(0,0,0,0.5)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.25s ease",
        }}
      />

      {/* Drawer panel */}
      <nav
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          zIndex: 200,
          width: "min(320px, 85vw)",
          backgroundColor: "#fff",
          boxShadow: "-4px 0 32px rgba(0,0,0,0.18)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Drawer header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 1.25rem",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 700,
              fontSize: "1rem",
              color: "var(--color-text-primary)",
            }}
          >
            Packed &amp; Ready Travel
          </span>
          <button
            onClick={onClose}
            aria-label="Close navigation menu"
            style={{ padding: "0.375rem", color: "var(--color-text-primary)" }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <ul
          role="list"
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "0.5rem 0",
            listStyle: "none",
          }}
        >
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "0.875rem 1.5rem",
                    fontSize: "1rem",
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "var(--color-brand-orange)" : "var(--color-text-primary)",
                    borderBottom: "1px solid var(--color-border)",
                    borderLeft: isActive ? "3px solid var(--color-brand-orange)" : "3px solid transparent",
                    background: isActive ? "var(--color-brand-orange-light)" : "transparent",
                    transition: "color var(--transition-base), background var(--transition-base)",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bottom CTAs */}
        <div
          style={{
            padding: "1.25rem",
            borderTop: "1px solid var(--color-border)",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <Link
            href="/book"
            className="btn btn-primary"
            onClick={onClose}
            style={{ textAlign: "center" }}
          >
            Book Now
          </Link>
          <a
            href="https://wa.me/yourphonenumber"
            className="btn btn-outline-dark"
            onClick={onClose}
            style={{ textAlign: "center" }}
          >
            WhatsApp Us
          </a>
        </div>
      </nav>
    </>
  );
}
