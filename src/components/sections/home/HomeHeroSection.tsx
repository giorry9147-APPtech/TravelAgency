import React from "react";
import Link from "next/link";
import { Container } from "../../layout/Container";

type TrustItem = { label: string; icon: string };

const TRUST_ITEMS: TrustItem[] = [
  { icon: "✓", label: "Local experts" },
  { icon: "✓", label: "500+ happy travellers" },
  { icon: "✓", label: "All-inclusive packages" },
];

export function HomeHeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        backgroundImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.6) 100%), url(/images/hero.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#fff",
      }}
    >
      <Container>
        <div
          style={{
            paddingTop: "calc(var(--header-height) + 2rem)",
            paddingBottom: "6rem",
            maxWidth: "700px",
          }}
        >
          {/* Eyebrow */}
          <span
            style={{
              display: "inline-block",
              fontSize: "0.8125rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.8)",
              marginBottom: "1.125rem",
              borderLeft: "3px solid var(--color-brand-orange)",
              paddingLeft: "0.75rem",
            }}
          >
            Suriname — Going beyond expectations
          </span>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 700,
              lineHeight: 1.08,
              marginBottom: "1.375rem",
              textShadow: "0 2px 20px rgba(0,0,0,0.3)",
              letterSpacing: "-0.01em",
            }}
          >
            Discover Suriname
            <br />
            <span style={{ color: "var(--color-brand-orange)" }}>
              Like Never Before
            </span>
          </h1>

          {/* Sub-headline */}
          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.9)",
              maxWidth: "520px",
              marginBottom: "2.5rem",
              textShadow: "0 1px 8px rgba(0,0,0,0.2)",
            }}
          >
            Expert-guided tours through Suriname&apos;s rainforests, rivers and
            cultural heritage. Unforgettable experiences crafted by locals, for
            every type of traveller.
          </p>

          {/* CTA buttons */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "2rem",
            }}
          >
            <Link href="/tours" className="btn btn-primary">
              Explore Tours
            </Link>
            <a
              href="https://wa.me/yourphonenumber"
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Book via WhatsApp
            </a>
          </div>

          {/* Trust indicators */}
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            {TRUST_ITEMS.map((item) => (
              <span
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  fontSize: "0.875rem",
                  color: "rgba(255,255,255,0.82)",
                  fontWeight: 500,
                }}
              >
                <span
                  style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    backgroundColor: "var(--color-brand-orange)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </span>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </Container>

      {/* Scroll hint */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: 0.55,
          animation: "hero-bounce 2s ease-in-out infinite",
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      <style>{`
        @keyframes hero-bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(6px); }
        }
      `}</style>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
