"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogPost } from "@/data/posts";

interface NewsroomClientProps {
  posts: BlogPost[];
  tags: { tag: string; count: number }[];
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function NewsroomClient({ posts, tags }: NewsroomClientProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredPosts = selectedTag
    ? posts.filter((post) => post.tags.includes(selectedTag))
    : posts;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
      {/* Main posts feed */}
      <div className="space-y-6">
        {selectedTag && (
          <div className="flex items-center justify-between rounded-lg border border-temple-border bg-temple-ice-light px-4 py-2.5 text-sm">
            <span>
              Filtering by tag: <strong className="text-temple-navy">{selectedTag}</strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className="font-medium text-temple-blue-mid underline hover:text-temple-navy"
            >
              Clear filter
            </button>
          </div>
        )}

        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="overflow-hidden rounded-lg border border-temple-border bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className={post.image ? "grid sm:grid-cols-[220px_1fr]" : ""}>
              {post.image && (
                <Link href={`/newsroom/${post.slug}`} className="block bg-temple-ice-light">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full max-h-56 w-full object-cover sm:max-h-full"
                  />
                </Link>
              )}
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-temple-muted">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <span>•</span>
                  <span>{post.readTime}</span>
                  <span>•</span>
                  <span>Updated {formatDate(post.updatedAt)}</span>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-temple-navy">
                  <Link href={`/newsroom/${post.slug}`} className="hover:text-temple-blue-mid">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-temple-slate">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSelectedTag(tag)}
                        className="rounded-full bg-temple-ice-light px-2.5 py-0.5 text-xs font-medium text-temple-navy hover:bg-temple-ice"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                  <Link
                    href={`/newsroom/${post.slug}`}
                    className="text-sm font-semibold text-temple-blue-mid hover:text-temple-navy"
                  >
                    Read Article →
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Sidebar matching Wix Newsroom */}
      <aside className="space-y-8">
        <section className="rounded-lg border border-temple-border bg-temple-ice-light p-5">
          <h2 className="border-b border-temple-border pb-2 text-base font-semibold text-temple-navy">
            Recent Posts
          </h2>
          <ul className="mt-3 space-y-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/newsroom/${post.slug}`}
                  className="text-sm font-medium text-temple-navy hover:text-temple-blue-mid"
                >
                  {post.title}
                </Link>
                <p className="text-xs text-temple-muted">{formatDate(post.publishedAt)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-temple-border bg-temple-ice-light p-5">
          <h2 className="border-b border-temple-border pb-2 text-base font-semibold text-temple-navy">
            Archive
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-temple-slate">
            <li className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className="hover:text-temple-navy hover:underline"
              >
                February 2018
              </button>
              <span className="rounded bg-white px-2 py-0.5 text-xs text-temple-muted">
                {posts.length}
              </span>
            </li>
          </ul>
        </section>

        <section className="rounded-lg border border-temple-border bg-temple-ice-light p-5">
          <h2 className="border-b border-temple-border pb-2 text-base font-semibold text-temple-navy">
            Search By Tags
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map(({ tag, count }) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedTag === tag
                    ? "border-temple-navy bg-temple-navy text-white"
                    : "border-temple-border bg-white text-temple-navy hover:bg-temple-ice"
                }`}
              >
                {tag} ({count})
              </button>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}
