import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "../../../types/blog";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const publishedLabel = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(post.publishedAt));

  return (
    <article
      className="blog-card"
      style={{
        background: "#fff",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-card)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Link href={`/blog/${post.slug}`}>
        <div style={{ position: "relative", height: "220px" }}>
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
          />
        </div>
      </Link>

      <div
        style={{
          padding: "1.15rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.6rem",
          flex: 1,
        }}
      >
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
          <span className="text-eyebrow">{post.category.replace("-", " ")}</span>
          <span style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>{publishedLabel}</span>
        </div>

        <h3
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.15rem",
            lineHeight: 1.3,
            color: "var(--color-text-primary)",
          }}
        >
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p
          style={{
            color: "var(--color-text-secondary)",
            lineHeight: 1.7,
            fontSize: "0.93rem",
            flex: 1,
          }}
        >
          {post.excerpt}
        </p>

        <div
          style={{
            paddingTop: "0.85rem",
            borderTop: "1px solid var(--color-border)",
            display: "flex",
            justifyContent: "space-between",
            gap: "0.75rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
            {post.author} · {post.readTime}
          </span>
          <Link href={`/blog/${post.slug}`} className="btn btn-outline-dark" style={{ padding: "0.55rem 1rem", fontSize: "0.82rem" }}>
            Read Article
          </Link>
        </div>
      </div>

      <style>{`
        .blog-card {
          transition: transform var(--transition-base), box-shadow var(--transition-base);
        }
        .blog-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-card-hover);
        }
      `}</style>
    </article>
  );
}