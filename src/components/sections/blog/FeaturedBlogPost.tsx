import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "../../../types/blog";

interface FeaturedBlogPostProps {
  post: BlogPost;
}

export function FeaturedBlogPost({ post }: FeaturedBlogPostProps) {
  const publishedLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(post.publishedAt));

  return (
    <div
      className="featured-blog-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "1.2fr 0.9fr",
        gap: "var(--space-lg)",
        alignItems: "stretch",
      }}
    >
      <Link href={`/blog/${post.slug}`}>
        <div
          style={{
            position: "relative",
            minHeight: "380px",
            height: "100%",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 900px) 100vw, 55vw"
            priority
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(rgba(16,20,30,0.14), rgba(16,20,30,0.28))",
            }}
          />
        </div>
      </Link>

      <div
        style={{
          background: "#fff",
          borderRadius: "var(--radius-xl)",
          border: "1px solid var(--color-border)",
          padding: "var(--space-md)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <span className="text-eyebrow" style={{ marginBottom: "0.45rem" }}>
          Featured article
        </span>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(1.6rem, 3vw, 2.35rem)",
            lineHeight: 1.2,
            marginBottom: "0.75rem",
            color: "var(--color-text-primary)",
          }}
        >
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, marginBottom: "1rem" }}>
          {post.excerpt}
        </p>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.85rem", marginBottom: "1rem" }}>
          {publishedLabel} · {post.author} · {post.readTime}
        </p>

        <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap", marginBottom: "1.1rem" }}>
          {post.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "0.35rem 0.7rem",
                borderRadius: "999px",
                background: "var(--color-brand-orange-light)",
                color: "var(--color-brand-orange)",
                fontSize: "0.78rem",
                fontWeight: 600,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link href={`/blog/${post.slug}`} className="btn btn-primary">
            Read Featured Story
          </Link>
          <Link href="/tours" className="btn btn-outline-dark">
            Explore Tours
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .featured-blog-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}