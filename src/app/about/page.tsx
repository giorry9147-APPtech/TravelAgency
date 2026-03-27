import { PageShell } from "../../components/layout/PageShell";
import { AboutHero } from "../../components/sections/about/AboutHero";
import { UpcomingToursSection } from "../../components/sections/home/UpcomingToursSection";
import { BrandStorySection } from "../../components/sections/about/BrandStorySection";
import { MissionVisionBlock } from "../../components/sections/about/MissionVisionBlock";
import { ValuesGrid } from "../../components/sections/about/ValuesGrid";
import { WhyChooseUsExtended } from "../../components/sections/about/WhyChooseUsExtended";
import { TeamSection } from "../../components/sections/about/TeamSection";
import { ExperienceStats } from "../../components/sections/about/ExperienceStats";
import { AboutTestimonials } from "../../components/sections/about/AboutTestimonials";
import { BrandCTASection } from "../../components/sections/about/BrandCTASection";
import { aboutPageData } from "../../data/brand";

export const metadata = {
  title: "About Us | Packed and Ready Travel",
  description:
    "Learn who we are, why travellers choose us, and how Packed and Ready Travel creates trusted Suriname experiences.",
};

export default function AboutPage() {
  return (
    <PageShell headerVariant="solid">
      <AboutHero content={aboutPageData.hero} />
      <UpcomingToursSection />
      <BrandStorySection content={aboutPageData.story} />
      <MissionVisionBlock content={aboutPageData.missionVision} />
      <ValuesGrid items={aboutPageData.values} />
      <WhyChooseUsExtended items={aboutPageData.whyChoose} />
      <TeamSection members={aboutPageData.team} />
      <ExperienceStats stats={aboutPageData.stats} />
      <AboutTestimonials testimonialIds={aboutPageData.testimonials} />
      <BrandCTASection content={aboutPageData.cta} />
    </PageShell>
  );
}
