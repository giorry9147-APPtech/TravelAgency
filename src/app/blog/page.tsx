import { PageShell } from "../../components/layout/PageShell";
import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { CTASection } from "../../components/sections/shared/CTASection";
import { BlogPageHero } from "../../components/sections/blog/BlogPageHero";
import { FeaturedBlogPost } from "../../components/sections/blog/FeaturedBlogPost";
import { BlogCard } from "../../components/features/blog/BlogCard";
import { featuredBlogPost, latestBlogPosts } from "../../data/blog";

export const metadata = {
  title: "Blog",
  description:
    "Modern travel stories, practical advice, and local tips for exploring Suriname with more confidence.",
};

export default function BlogPage() {
  return (
    <PageShell headerVariant="solid">
      <BlogPageHero />

      <Section variant="default">
        <FeaturedBlogPost post={featuredBlogPost} />
      </Section>

      <Section variant="default" id="latest-articles" style={{ paddingTop: 0 }}>
        <SectionHeading
          eyebrow="Latest articles"
          title="Read before you travel"
          description="A sharper editorial layout for travellers who want guidance before choosing the right experience."
          align="center"
          style={{ maxWidth: "660px", marginLeft: "auto", marginRight: "auto" }}
        />

        <div
          className="blog-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "var(--space-md)",
          }}
        >
          {latestBlogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <style>{`
          @media (max-width: 960px) {
            .blog-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 640px) {
            .blog-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </Section>

      <CTASection
        eyebrow="Need help choosing the right trip?"
        title="Turn inspiration into your next Suriname experience"
        description="Browse our tours or message the team if you want advice based on your dates, pace, and interests."
        primaryCta={{ label: "View All Tours", href: "/tours" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
        variant="dark"
      />
    </PageShell>
  );
}