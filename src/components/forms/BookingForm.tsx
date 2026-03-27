"use client";

import React, { useState } from "react";
import type {
  BookingFormData,
  BookingFormErrors,
  BookingFormStatus,
  TourSummary,
} from "../../types/booking";

type BookingFormProps = {
  tour?: TourSummary;
  onSuccess?: (data: BookingFormData) => void;
};

const INITIAL: BookingFormData = {
  fullName: "",
  email: "",
  phone: "",
  guests: 1,
  preferredDate: "",
  pickupPreference: "unsure",
  extras: "",
  notes: "",
};

function validate(data: BookingFormData): BookingFormErrors {
  const errors: BookingFormErrors = {};
  if (!data.fullName.trim()) errors.fullName = "Full name is required.";
  if (!data.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
    errors.email = "Enter a valid email address.";
  if (!data.phone.trim()) errors.phone = "Phone number is required.";
  if (!data.preferredDate) errors.preferredDate = "Please select a preferred date.";
  return errors;
}

const labelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.35rem",
  fontSize: "0.875rem",
  fontWeight: 500,
  color: "var(--color-text-primary)",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  minHeight: "44px",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-md)",
  padding: "0.625rem 0.75rem",
  fontSize: "0.9375rem",
  fontFamily: "var(--font-sans)",
  color: "var(--color-text-primary)",
  backgroundColor: "#fff",
  transition: "border-color 0.15s ease",
};

const errorStyle: React.CSSProperties = {
  fontSize: "0.8rem",
  color: "#c0392b",
  marginTop: "0.2rem",
};

export function BookingForm({ tour, onSuccess }: BookingFormProps) {
  const [data, setData] = useState<BookingFormData>(INITIAL);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [status, setStatus] = useState<BookingFormStatus>("idle");

  const set = (field: keyof BookingFormData, value: string | number) =>
    setData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(data);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("submitting");

    // Placeholder: replace with real API call
    await new Promise((res) => setTimeout(res, 900));
    setStatus("success");
    onSuccess?.(data);
  };

  if (status === "success") {
    return null; // parent handles success state via onSuccess
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: "grid", gap: "1rem" }}>
      {/* Name + Email */}
      <div className="booking-form-2col" style={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}>
        <label style={labelStyle}>
          Full Name *
          <input
            type="text"
            autoComplete="name"
            value={data.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            style={{
              ...inputStyle,
              borderColor: errors.fullName ? "#c0392b" : "var(--color-border)",
            }}
            aria-describedby={errors.fullName ? "err-name" : undefined}
          />
          {errors.fullName && <span id="err-name" style={errorStyle}>{errors.fullName}</span>}
        </label>

        <label style={labelStyle}>
          Email Address *
          <input
            type="email"
            autoComplete="email"
            value={data.email}
            onChange={(e) => set("email", e.target.value)}
            style={{
              ...inputStyle,
              borderColor: errors.email ? "#c0392b" : "var(--color-border)",
            }}
            aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email && <span id="err-email" style={errorStyle}>{errors.email}</span>}
        </label>
      </div>

      {/* Phone + Guests */}
      <div className="booking-form-2col" style={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}>
        <label style={labelStyle}>
          Phone Number *
          <input
            type="tel"
            autoComplete="tel"
            value={data.phone}
            onChange={(e) => set("phone", e.target.value)}
            style={{
              ...inputStyle,
              borderColor: errors.phone ? "#c0392b" : "var(--color-border)",
            }}
            aria-describedby={errors.phone ? "err-phone" : undefined}
          />
          {errors.phone && <span id="err-phone" style={errorStyle}>{errors.phone}</span>}
        </label>

        <label style={labelStyle}>
          Number of Guests
          <select
            value={data.guests}
            onChange={(e) => set("guests", Number(e.target.value))}
            style={inputStyle}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}</option>
            ))}
            <option value={9}>9+ people (group)</option>
          </select>
        </label>
      </div>

      {/* Preferred Date */}
      <label style={labelStyle}>
        Preferred Date *
        <input
          type="date"
          value={data.preferredDate}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => set("preferredDate", e.target.value)}
          style={{
            ...inputStyle,
            borderColor: errors.preferredDate ? "#c0392b" : "var(--color-border)",
          }}
          aria-describedby={errors.preferredDate ? "err-date" : undefined}
        />
        {errors.preferredDate && <span id="err-date" style={errorStyle}>{errors.preferredDate}</span>}
      </label>

      {/* Pickup preference */}
      <fieldset style={{ border: "none", padding: 0 }}>
        <legend style={{ ...labelStyle, display: "block", marginBottom: "0.5rem" }}>
          Pickup from Paramaribo?
        </legend>
        <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
          {(["yes", "no", "unsure"] as const).map((val) => (
            <label key={val} style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", fontWeight: 400 }}>
              <input
                type="radio"
                name="pickupPreference"
                value={val}
                checked={data.pickupPreference === val}
                onChange={() => set("pickupPreference", val)}
              />
              {val === "yes" ? "Yes please" : val === "no" ? "No, I have transport" : "Not sure yet"}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Optional extras */}
      <label style={labelStyle}>
        Optional Extras
        <select value={data.extras} onChange={(e) => set("extras", e.target.value)} style={inputStyle}>
          <option value="">Select an optional extra (if applicable)</option>
          <option>Private transport upgrade</option>
          <option>Vegetarian / special diet meal</option>
          <option>Extra guide for large group</option>
        </select>
      </label>

      {/* Special requests */}
      <label style={labelStyle}>
        Special Requests or Notes
        <textarea
          rows={3}
          value={data.notes}
          onChange={(e) => set("notes", e.target.value)}
          placeholder="Allergies, accessibility needs, group arrangement, anything else..."
          style={{ ...inputStyle, minHeight: "90px", resize: "vertical" }}
        />
      </label>

      {/* Tour hidden reference */}
      {tour && (
        <input type="hidden" name="tourSlug" value={tour.slug} />
      )}

      <button
        type="submit"
        className="btn btn-primary"
        disabled={status === "submitting"}
        style={{ marginTop: "0.5rem", fontSize: "1rem", padding: "0.875rem 2rem", width: "100%" }}
      >
        {status === "submitting" ? "Sending request…" : "Reserve My Spot"}
      </button>

      <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", textAlign: "center" }}>
        No payment required now. We will confirm availability and contact you within 24 hours.
      </p>

      <style>{`
        @media (max-width: 600px) {
          .booking-form-2col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  );
}
