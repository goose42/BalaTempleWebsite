import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getPostBySlug } from "@/data/posts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function NewsroomPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/newsroom"
        className="text-sm font-medium text-temple-blue-mid hover:text-temple-navy hover:underline"
      >
        ← Back to Newsroom
      </Link>

      <header className="mt-5 border-b border-temple-border pb-6">
        <h1 className="text-2xl font-bold leading-snug text-temple-navy sm:text-3xl">
          {post.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-temple-muted">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>•</span>
          <span>{post.readTime}</span>
          <span>•</span>
          <span>Updated {formatDate(post.updatedAt)}</span>
        </div>
      </header>

      {post.image && (
        <div className="mt-6 overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light">
          <img
            src={post.image}
            alt={post.title}
            className="mx-auto max-h-96 w-auto object-contain"
          />
        </div>
      )}

      <div className="mt-8 space-y-5 text-base leading-relaxed text-temple-slate">
        {post.paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {post.tags.length > 0 && (
        <footer className="mt-10 border-t border-temple-border pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-temple-muted">
            Tags
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-temple-ice-light px-3 py-1 text-xs font-medium text-temple-navy"
              >
                {tag}
              </span>
            ))}
          </div>
        </footer>
      )}
    </article>
  );
}
