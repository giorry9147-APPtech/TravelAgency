import React from "react";
import { CTASection } from "../shared/CTASection";

type CtaLink = {
  label: string;
  href: string;
};

type ToursCTASectionProps = {
  title: string;
  description: string;
  primaryCta: CtaLink;
  secondaryCta?: CtaLink;
};

export function ToursCTASection({
  title,
  description,
  primaryCta,
  secondaryCta,
}: ToursCTASectionProps) {
  return (
    <CTASection
      eyebrow="Need Help?"
      title={title}
      description={description}
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      variant="orange"
      id="tours-cta"
    />
  );
}
