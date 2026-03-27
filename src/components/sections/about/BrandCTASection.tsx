import { CTASection } from "../shared/CTASection";
import type { BrandCTAContent } from "../../../types/brand";

interface BrandCTASectionProps {
  content: BrandCTAContent;
}

export function BrandCTASection({ content }: BrandCTASectionProps) {
  return (
    <CTASection
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
      primaryCta={content.primary}
      secondaryCta={content.secondary}
      variant="orange"
    />
  );
}
