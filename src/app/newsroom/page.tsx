import type { Metadata } from "next";
import { BLOG_POSTS, getAllTags } from "@/data/posts";
import { NewsroomClient } from "@/components/NewsroomClient";

export const metadata: Metadata = {
  title: "Newsroom",
  description:
    "Spiritual articles and temple updates in Tamil, including Sri Bala's Avatar, Sri Vidya Navavarana Pooja, and Sri K.M. Subramanian (Sugavanam).",
};

export default function NewsroomPage() {
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="mb-8 border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          Newsroom
        </h1>
        <p className="mt-2 text-sm text-temple-muted">
          Articles, spiritual insights, and updates from the temple.
        </p>
      </header>
      <NewsroomClient posts={BLOG_POSTS} tags={tags} />
    </div>
  );
}
