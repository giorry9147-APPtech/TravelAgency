import { PageShell } from "../components/layout/PageShell";
import { HomeHeroSection } from "../components/sections/home/HomeHeroSection";
import { WhyChooseUsSection } from "../components/sections/home/WhyChooseUsSection";
import { UpcomingToursSection } from "../components/sections/home/UpcomingToursSection";
import { BookingStepsSection } from "../components/sections/home/BookingStepsSection";
import { TestimonialsSection } from "../components/sections/home/TestimonialsSection";
import { FAQPreviewSection } from "../components/sections/home/FAQPreviewSection";
import { CTASection } from "../components/sections/shared/CTASection";

export default function HomePage() {
  return (
    <PageShell headerVariant="transparent">
      <HomeHeroSection />
      <UpcomingToursSection />
      <WhyChooseUsSection />
      <BookingStepsSection />
      <TestimonialsSection />
      <FAQPreviewSection />
      <CTASection
        eyebrow="Ready to explore?"
        title="Book Your Suriname Adventure Today"
        description="Join hundreds of travellers who have discovered the magic of Suriname with us."
        primaryCta={{ label: "See All Tours", href: "/tours" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
        variant="orange"
      />
    </PageShell>
  );
}
