"use client";

import React, { useState } from "react";
import { BookingForm } from "../../forms/BookingForm";
import { SelectedTourSummary } from "./SelectedTourSummary";
import { BookingInfoBlock } from "./BookingInfoBlock";
import { BookingHelpSection } from "./BookingHelpSection";
import { BookingSuccessState } from "./BookingSuccessState";
import type { BookingFormData, TourSummary } from "../../../types/booking";

type BookingClientProps = {
  tour?: TourSummary;
};

export function BookingClient({ tour }: BookingClientProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitterName, setSubmitterName] = useState("");

  const handleSuccess = (data: BookingFormData) => {
    setSubmitterName(data.fullName.split(" ")[0]);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div style={{ padding: "var(--space-xl) 0" }}>
        <BookingSuccessState
          name={submitterName}
          onReset={() => {
            setSubmitted(false);
            setSubmitterName("");
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="booking-layout"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 340px",
        gap: "var(--space-lg)",
        alignItems: "start",
        paddingTop: "var(--space-xl)",
        paddingBottom: "var(--space-2xl)",
      }}
    >
      {/* Left column: form + info blocks */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
        <div
          style={{
            background: "#fff",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-lg)",
            padding: "1.75rem",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.25rem",
              marginBottom: "1.25rem",
            }}
          >
            Your Details
          </h2>
          <BookingForm tour={tour} onSuccess={handleSuccess} />
        </div>

        <BookingInfoBlock />
        <BookingHelpSection />
      </div>

      {/* Right column: sticky tour summary */}
      {tour && <SelectedTourSummary tour={tour} />}

      <style>{`
        @media (max-width: 880px) {
          .booking-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
