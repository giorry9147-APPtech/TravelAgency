import React from "react";
import type { FAQItem, FAQCategoryMeta } from "../../../types/faq";
import { FAQAccordion } from "./FAQAccordion";

interface FAQCategoryBlockProps {
  meta: FAQCategoryMeta;
  items: FAQItem[];
}

export function FAQCategoryBlock({ meta, items }: FAQCategoryBlockProps) {
  if (items.length === 0) return null;

  return (
    <div
      id={`faq-${meta.id}`}
      style={{
        background: "var(--color-surface, #fff)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--color-border)",
        padding: "var(--space-lg)",
        marginBottom: "var(--space-lg)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          marginBottom: "var(--space-md)",
        }}
      >
        <span
          aria-hidden="true"
          style={{ fontSize: "1.5rem", lineHeight: 1 }}
        >
          {meta.icon}
        </span>
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--font-serif)",
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "var(--color-text-primary)",
          }}
        >
          {meta.label}
        </h2>
        <span
          style={{
            marginLeft: "auto",
            fontSize: "0.8125rem",
            color: "var(--color-text-secondary)",
            background: "var(--color-muted, #f5f5f5)",
            borderRadius: "999px",
            padding: "2px 10px",
          }}
        >
          {items.length}
        </span>
      </div>

      <FAQAccordion items={items} />
    </div>
  );
}
