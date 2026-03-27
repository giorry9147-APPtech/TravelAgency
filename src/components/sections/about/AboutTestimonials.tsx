import { Section } from "../../layout/Section";
import { SectionHeading } from "../../ui/SectionHeading";
import { ReviewGrid } from "../../features/testimonials/ReviewGrid";
import { testimonials } from "../../../data/testimonials";

interface AboutTestimonialsProps {
  testimonialIds?: string[];
}

export function AboutTestimonials({ testimonialIds }: AboutTestimonialsProps) {
  const selected = testimonialIds?.length
    ? testimonials.filter((item) => testimonialIds.includes(item.id))
    : testimonials.slice(0, 3);

  return (
    <Section variant="muted">
      <SectionHeading
        eyebrow="Social proof"
        title="What travellers remember most"
        description="Real experiences from guests who explored Suriname with our team."
        align="center"
        style={{ maxWidth: "620px", marginLeft: "auto", marginRight: "auto" }}
      />

      <ReviewGrid items={selected} columns={3} />
    </Section>
  );
}
