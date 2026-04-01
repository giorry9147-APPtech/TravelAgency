"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { tours } from "../../../data/tours";
import type { Tour } from "../../../types/tour";

type CalendarEvent = {
  key: string;
  date: Date;
  tour: Tour;
};

const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function toKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

function toEuroDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function parseDepartureDate(value?: Date | string): Date | null {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

function buildCalendarGrid(monthDate: Date) {
  const monthStart = startOfMonth(monthDate);
  const monthStartWeekday = monthStart.getDay();
  const gridStart = new Date(monthStart);
  gridStart.setDate(monthStart.getDate() - monthStartWeekday);

  const days: Date[] = [];
  for (let i = 0; i < 42; i += 1) {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    days.push(d);
  }

  return days;
}

export function ToursCalendarExperience() {
  const today = useMemo(() => new Date(), []);
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(today));
  const [selectedDate, setSelectedDate] = useState(today);

  const events = useMemo<CalendarEvent[]>(() => {
    return tours
      .map((tour) => {
        const departure = parseDepartureDate(tour.departureDate);
        if (!departure) return null;
        return {
          key: `${tour.slug}-${toKey(departure)}`,
          date: departure,
          tour,
        };
      })
      .filter((value): value is CalendarEvent => value !== null)
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }, []);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const event of events) {
      const key = toKey(event.date);
      const list = map.get(key) ?? [];
      list.push(event);
      map.set(key, list);
    }
    return map;
  }, [events]);

  const days = useMemo(() => buildCalendarGrid(currentMonth), [currentMonth]);
  const selectedEvents = eventsByDate.get(toKey(selectedDate)) ?? [];
  const upcomingEvents = events.filter((event) => event.date >= today).slice(0, 8);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1.2fr 0.8fr",
        gap: "1.25rem",
      }}
      className="calendar-layout"
    >
      <section
        style={{
          border: "1px solid #d9d8d3",
          borderRadius: "22px",
          overflow: "hidden",
          background:
            "linear-gradient(180deg, rgba(245,234,217,0.65) 0%, rgba(255,255,255,1) 46%, rgba(246,249,252,1) 100%)",
          boxShadow: "0 18px 40px rgba(12, 23, 34, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 1rem 0.75rem",
            borderBottom: "1px solid #e8e5dd",
            background: "rgba(255,255,255,0.7)",
            backdropFilter: "blur(8px)",
          }}
        >
          <button
            type="button"
            aria-label="Previous month"
            onClick={() =>
              setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
            }
            style={{
              border: "1px solid #d5d2c9",
              borderRadius: "999px",
              width: "38px",
              height: "38px",
              fontSize: "1.1rem",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            ◀
          </button>

          <div style={{ textAlign: "center" }}>
            <p
              style={{
                margin: 0,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontSize: "0.72rem",
                color: "#63584a",
                fontWeight: 700,
              }}
            >
              Tour departures
            </p>
            <h2
              style={{
                margin: "0.2rem 0 0",
                fontFamily: "var(--font-serif)",
                fontSize: "1.55rem",
                color: "#241d14",
              }}
            >
              {currentMonth.toLocaleString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Next month"
            onClick={() =>
              setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
            }
            style={{
              border: "1px solid #d5d2c9",
              borderRadius: "999px",
              width: "38px",
              height: "38px",
              fontSize: "1.1rem",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            ▶
          </button>
        </div>

        <div style={{ padding: "0.75rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
              gap: "0.35rem",
              marginBottom: "0.35rem",
            }}
          >
            {dayLabels.map((label) => (
              <div
                key={label}
                style={{
                  textAlign: "center",
                  fontSize: "0.72rem",
                  color: "#75695a",
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  padding: "0.3rem 0",
                }}
              >
                {label}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
              gap: "0.35rem",
            }}
          >
            {days.map((day) => {
              const key = toKey(day);
              const inMonth = day.getMonth() === currentMonth.getMonth();
              const isToday = sameDay(day, today);
              const isSelected = sameDay(day, selectedDate);
              const dayEvents = eventsByDate.get(key) ?? [];

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedDate(day)}
                  style={{
                    borderRadius: "14px",
                    minHeight: "94px",
                    padding: "0.4rem 0.35rem",
                    border: isSelected ? "2px solid #d95a11" : "1px solid #dfddd6",
                    background: isSelected ? "#fff2e8" : "rgba(255,255,255,0.92)",
                    cursor: "pointer",
                    textAlign: "left",
                    opacity: inMonth ? 1 : 0.42,
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "1.7rem",
                      height: "1.7rem",
                      borderRadius: "999px",
                      fontWeight: 700,
                      fontSize: "0.82rem",
                      color: isToday ? "#fff" : "#2b2318",
                      background: isToday ? "#d95a11" : "transparent",
                    }}
                  >
                    {day.getDate()}
                  </span>

                  <div style={{ marginTop: "0.35rem", display: "grid", gap: "0.22rem" }}>
                    {dayEvents.slice(0, 2).map((event) => (
                      <span
                        key={event.key}
                        style={{
                          display: "block",
                          fontSize: "0.62rem",
                          lineHeight: 1.2,
                          padding: "0.18rem 0.3rem",
                          borderRadius: "999px",
                          background: "#17334d",
                          color: "#fff",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                        title={event.tour.title}
                      >
                        {event.tour.title}
                      </span>
                    ))}
                    {dayEvents.length > 2 && (
                      <span
                        style={{
                          fontSize: "0.62rem",
                          color: "#5b554b",
                          fontWeight: 700,
                        }}
                      >
                        +{dayEvents.length - 2} more
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <aside
        style={{
          display: "grid",
          gap: "1rem",
          alignContent: "start",
        }}
      >
        <section
          style={{
            border: "1px solid #dcd9d1",
            borderRadius: "18px",
            background: "#fff",
            boxShadow: "0 12px 30px rgba(14, 32, 46, 0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "linear-gradient(120deg, #10293f, #1e4663)",
              color: "#fff",
              padding: "0.85rem 1rem",
            }}
          >
            <p style={{ margin: 0, fontSize: "0.8rem", opacity: 0.85 }}>Selected day</p>
            <h3 style={{ margin: "0.2rem 0 0", fontFamily: "var(--font-serif)" }}>
              {toEuroDate(selectedDate)}
            </h3>
          </div>

          <div style={{ padding: "0.9rem 1rem" }}>
            {selectedEvents.length === 0 ? (
              <p style={{ margin: 0, color: "#5a5a5a", fontSize: "0.92rem" }}>
                No departures on this date. Pick another day to explore tours.
              </p>
            ) : (
              <div style={{ display: "grid", gap: "0.65rem" }}>
                {selectedEvents.map((event) => (
                  <article
                    key={event.key}
                    style={{
                      border: "1px solid #ece9e2",
                      borderRadius: "12px",
                      padding: "0.65rem 0.75rem",
                      background: "#fff9f4",
                    }}
                  >
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.7rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "#a24f1f",
                        fontWeight: 700,
                      }}
                    >
                      Departure
                    </p>
                    <h4
                      style={{
                        margin: "0.15rem 0 0.2rem",
                        fontSize: "0.95rem",
                        lineHeight: 1.35,
                        color: "#2c2318",
                      }}
                    >
                      {event.tour.title}
                    </h4>
                    <p style={{ margin: 0, fontSize: "0.82rem", color: "#63584a" }}>
                      {event.tour.duration} day{event.tour.duration > 1 ? "s" : ""} • {event.tour.price}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section
          style={{
            border: "1px solid #dcd9d1",
            borderRadius: "18px",
            background: "#fff",
            boxShadow: "0 12px 30px rgba(14, 32, 46, 0.08)",
            padding: "1rem",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontFamily: "var(--font-serif)",
              fontSize: "1.1rem",
              color: "#1f1a13",
            }}
          >
            Upcoming departures
          </h3>

          <div style={{ marginTop: "0.75rem", display: "grid", gap: "0.55rem" }}>
            {upcomingEvents.map((event) => (
              <div
                key={event.key}
                style={{
                  display: "flex",
                  gap: "0.7rem",
                  alignItems: "flex-start",
                  borderBottom: "1px dashed #e8e3d9",
                  paddingBottom: "0.5rem",
                }}
              >
                <div
                  style={{
                    minWidth: "58px",
                    borderRadius: "10px",
                    background: "#f6efe4",
                    border: "1px solid #ead7bd",
                    textAlign: "center",
                    padding: "0.35rem",
                  }}
                >
                  <strong style={{ display: "block", fontSize: "0.82rem", color: "#3a2f21" }}>
                    {event.date.toLocaleString("en-US", { month: "short" })}
                  </strong>
                  <span style={{ fontSize: "1rem", fontWeight: 800, color: "#cf5410" }}>
                    {event.date.getDate()}
                  </span>
                </div>

                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "#2f261b",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                    title={event.tour.title}
                  >
                    {event.tour.title}
                  </p>
                  <p style={{ margin: "0.12rem 0 0", fontSize: "0.78rem", color: "#695c4b" }}>
                    {event.tour.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link href="/book" className="btn btn-primary" style={{ width: "100%", marginTop: "0.9rem" }}>
            Reserve Your Spot
          </Link>
        </section>
      </aside>

      <style>{`
        @media (max-width: 1100px) {
          .calendar-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
