import React from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import type { SiteHeaderVariant } from "../../types/layout";

type PageShellProps = {
  children: React.ReactNode;
  /** transparent = fixed header that scrolls into solid. solid = sticky white header. */
  headerVariant?: SiteHeaderVariant;
  showHeaderTopBar?: boolean;
  showHeaderSecondaryCta?: boolean;
};

/**
 * PageShell wraps every page with the shared SiteHeader, main content area,
 * and SiteFooter. Use `headerVariant="transparent"` on pages that have a
 * full-bleed hero image so the header floats over it.
 *
 * Example usage:
 *
 *   // Homepage with hero
 *   <PageShell headerVariant="transparent">
 *     <HeroSection />
 *     <UpcomingToursSection />
 *   </PageShell>
 *
 *   // Inner page (no hero)
 *   <PageShell>
 *     <Section>...</Section>
 *   </PageShell>
 */
export function PageShell({
  children,
  headerVariant = "solid",
  showHeaderTopBar = false,
  showHeaderSecondaryCta = true,
}: PageShellProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      <SiteHeader
        variant={headerVariant}
        showTopBar={showHeaderTopBar}
        showSecondaryCta={showHeaderSecondaryCta}
      />

      <main style={{ flex: 1 }}>{children}</main>

      <SiteFooter />
    </div>
  );
}
