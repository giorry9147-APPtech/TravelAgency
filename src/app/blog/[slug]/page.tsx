import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "../../../components/layout/PageShell";
import { Section } from "../../../components/layout/Section";
import { Container } from "../../../components/layout/Container";
import { CTASection } from "../../../components/sections/shared/CTASection";
import { BlogCard } from "../../../components/features/blog/BlogCard";
import { getBlogPostBySlug, getRelatedBlogPosts } from "../../../data/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Blog" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post.slug, 2);
  const publishedLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(post.publishedAt));

  return (
    <PageShell headerVariant="solid">
      <Section
        variant="image"
        backgroundImage="/images/hero.png"
        style={{
          paddingTop: "calc(var(--header-height) + var(--space-xl))",
          color: "var(--color-text-inverse)",
        }}
      >
        <Container size="md">
          <Link href="/blog" style={{ color: "rgba(255,255,255,0.82)", fontSize: "0.88rem" }}>
            Blog / {post.category.replace("-", " ")}
          </Link>
          <p className="text-eyebrow" style={{ color: "rgba(255,255,255,0.72)", marginTop: "1rem", marginBottom: "0.5rem" }}>
            {post.category.replace("-", " ")}
          </p>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5vw, 3.6rem)",
              lineHeight: 1.12,
              maxWidth: "840px",
              marginBottom: "0.85rem",
            }}
          >
            {post.title}
          </h1>
          <p style={{ maxWidth: "720px", lineHeight: 1.8, color: "rgba(255,255,255,0.88)", fontSize: "1.03rem" }}>
            {post.excerpt}
          </p>
          <p style={{ marginTop: "1rem", color: "rgba(255,255,255,0.72)", fontSize: "0.88rem" }}>
            {publishedLabel} · {post.author} · {post.readTime}
          </p>
        </Container>
      </Section>

      <Section variant="default">
        <Container size="md">
          <article style={{ display: "grid", gap: "1.4rem" }}>
            {post.content.map((section, index) => (
              <div key={`${post.slug}-${index}`}>
                {section.heading && (
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.35rem, 2.4vw, 1.8rem)",
                      lineHeight: 1.25,
                      marginBottom: "0.65rem",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {section.heading}
                  </h2>
                )}

                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    style={{
                      color: "var(--color-text-secondary)",
                      lineHeight: 1.85,
                      fontSize: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    {paragraph}
                  </p>
                ))}

                {section.listItems && (
                  <ul style={{ paddingLeft: "1.25rem", display: "grid", gap: "0.55rem", color: "var(--color-text-secondary)" }}>
                    {section.listItems.map((item) => (
                      <li key={item} style={{ lineHeight: 1.7 }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.image && (
                  <figure
                    style={{
                      marginTop: "1rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        height: "340px",
                        borderRadius: "var(--radius-xl)",
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={section.image.src}
                        alt={section.image.alt}
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="(max-width: 960px) 100vw, 960px"
                      />
                    </div>
                    <figcaption
                      style={{
                        marginTop: "0.55rem",
                        color: "var(--color-text-muted)",
                        fontSize: "0.82rem",
                        lineHeight: 1.5,
                      }}
                    >
                      {section.image.alt}
                    </figcaption>
                  </figure>
                )}
              </div>
            ))}
          </article>
        </Container>
      </Section>

      <Section variant="muted">
        <Container size="lg">
          <div style={{ marginBottom: "var(--space-lg)", textAlign: "center" }}>
            <p className="text-eyebrow" style={{ marginBottom: "0.5rem" }}>More from the journal</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.7rem, 3vw, 2.4rem)", lineHeight: 1.2 }}>
              Related reading before you travel
            </h2>
          </div>

          <div className="related-blog-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "var(--space-md)" }}>
            {relatedPosts.map((relatedPost) => (
              <BlogCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>

          <style>{`
            @media (max-width: 720px) {
              .related-blog-grid {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>
        </Container>
      </Section>

      <CTASection
        eyebrow="Ready to go beyond the article?"
        title="Let us help you plan the right Suriname trip"
        description="Read the inspiration, then book the real experience with a team that knows the country firsthand."
        primaryCta={{ label: "Explore Tours", href: "/tours" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
        variant="orange"
      />
    </PageShell>
  );
}