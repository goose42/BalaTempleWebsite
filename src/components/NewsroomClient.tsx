"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogPost, TagCount } from "@/data/posts";
import { UI } from "@/i18n/dictionary";
import { pick, type Lang } from "@/i18n/types";
import { useLanguage } from "./LanguageProvider";

interface NewsroomClientProps {
  posts: BlogPost[];
  tags: TagCount[];
}

function formatDate(iso: string, lang: Lang) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(
    lang === "ta" ? "ta-IN" : "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    },
  );
}

export function NewsroomClient({ posts, tags }: NewsroomClientProps) {
  const { lang } = useLanguage();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredPosts = selectedTag
    ? posts.filter((post) => post.tags.some((t) => t.id === selectedTag))
    : posts;

  const selectedTagLabel = selectedTag
    ? tags.find((t) => t.id === selectedTag)?.label
    : undefined;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
      {/* Main posts feed */}
      <div className="space-y-6">
        {selectedTag && selectedTagLabel && (
          <div className="flex items-center justify-between gap-3 rounded-lg border border-temple-border bg-temple-ice-light px-4 py-2.5 text-sm">
            <span>
              {pick(UI.newsroom.filteringBy, lang)}{" "}
              <strong className="text-temple-navy">
                {pick(selectedTagLabel, lang)}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className="shrink-0 font-medium text-temple-blue-mid underline hover:text-temple-navy"
            >
              {pick(UI.newsroom.clearFilter, lang)}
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
                    alt={pick(post.title, lang)}
                    className="h-full max-h-56 w-full object-cover sm:max-h-full"
                  />
                </Link>
              )}
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-temple-muted">
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt, lang)}
                  </time>
                  <span>•</span>
                  <span>{pick(post.readTime, lang)}</span>
                  <span>•</span>
                  <span>
                    {pick(UI.newsroom.updated, lang)} {formatDate(post.updatedAt, lang)}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-temple-navy">
                  <Link href={`/newsroom/${post.slug}`} className="hover:text-temple-blue-mid">
                    {pick(post.title, lang)}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-temple-slate">
                  {pick(post.excerpt, lang)}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((postTag) => (
                      <button
                        key={postTag.id}
                        type="button"
                        onClick={() => setSelectedTag(postTag.id)}
                        className="rounded-full bg-temple-ice-light px-2.5 py-0.5 text-xs font-medium text-temple-navy hover:bg-temple-ice"
                      >
                        {pick(postTag.label, lang)}
                      </button>
                    ))}
                  </div>
                  <Link
                    href={`/newsroom/${post.slug}`}
                    className="text-sm font-semibold text-temple-blue-mid hover:text-temple-navy"
                  >
                    {pick(UI.newsroom.readArticle, lang)}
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
            {pick(UI.newsroom.recentPosts, lang)}
          </h2>
          <ul className="mt-3 space-y-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/newsroom/${post.slug}`}
                  className="text-sm font-medium text-temple-navy hover:text-temple-blue-mid"
                >
                  {pick(post.title, lang)}
                </Link>
                <p className="text-xs text-temple-muted">
                  {formatDate(post.publishedAt, lang)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-temple-border bg-temple-ice-light p-5">
          <h2 className="border-b border-temple-border pb-2 text-base font-semibold text-temple-navy">
            {pick(UI.newsroom.archive, lang)}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-temple-slate">
            <li className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className="hover:text-temple-navy hover:underline"
              >
                {pick(UI.newsroom.february2018, lang)}
              </button>
              <span className="rounded bg-white px-2 py-0.5 text-xs text-temple-muted">
                {posts.length}
              </span>
            </li>
          </ul>
        </section>

        <section className="rounded-lg border border-temple-border bg-temple-ice-light p-5">
          <h2 className="border-b border-temple-border pb-2 text-base font-semibold text-temple-navy">
            {pick(UI.newsroom.searchByTags, lang)}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map(({ id, label, count }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedTag(selectedTag === id ? null : id)}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedTag === id
                    ? "border-temple-navy bg-temple-navy text-white"
                    : "border-temple-border bg-white text-temple-navy hover:bg-temple-ice"
                }`}
              >
                {pick(label, lang)} ({count})
              </button>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}
