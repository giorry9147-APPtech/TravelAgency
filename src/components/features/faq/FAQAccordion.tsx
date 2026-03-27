"use client";

import React, { useState } from "react";
import type { FAQItem } from "../../../types/faq";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.25s ease",
        flexShrink: 0,
      }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

interface FAQAccordionProps {
  items: FAQItem[];
  /** id of the item that starts open, if any */
  defaultOpenId?: string;
}

export function FAQAccordion({ items, defaultOpenId }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  if (items.length === 0) return null;

  return (
    <div>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
            <button
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                padding: "1.25rem 0",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                color: isOpen ? "var(--color-brand-orange)" : "var(--color-text-primary)",
                fontFamily: "var(--font-sans)",
                fontSize: "1.0625rem",
                fontWeight: 600,
                lineHeight: 1.4,
                transition: "color 0.2s ease",
              }}
            >
              {item.question}
              <ChevronIcon open={isOpen} />
            </button>

            <div
              style={{
                overflow: "hidden",
                maxHeight: isOpen ? "600px" : "0",
                transition: "max-height 0.3s ease",
              }}
            >
              <p
                style={{
                  margin: "0 0 1.25rem",
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.7,
                  fontSize: "0.9375rem",
                }}
              >
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
