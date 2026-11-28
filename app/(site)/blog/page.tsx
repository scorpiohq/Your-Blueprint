import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Landing2BlogChrome from "@/components/gouti/landing2/Landing2BlogChrome";
import { getAllPosts } from "@/lib/blog";
import { BLOG_PATH } from "@/lib/site-paths";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blogs | Your Blueprint",
  description:
    "Creator/Writer sharing what I'm learning, building, and Exploring.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <Landing2BlogChrome>
      {posts.length === 0 ? (
        <p className="l2-blog-grid__empty">
          This is where the writing will live. First post is on the way.
        </p>
      ) : (
        <ul className="l2-blog-grid">
          {posts.map((post) => (
            <li key={post.slug} className="l2-blog-card">
              <Link
                href={`${BLOG_PATH}/${post.slug}`}
                className="l2-blog-card__link"
              >
                <div className="l2-blog-card__frame">
                  {post.image ? (
                    <Image
                      src={post.image}
                      alt={post.imageAlt || post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="l2-blog-card__img"
                    />
                  ) : null}
                </div>
                <h2 className="l2-blog-card__title">{post.title}</h2>
                {post.description ? (
                  <p className="l2-blog-card__lead">{post.description}</p>
                ) : null}
                <span className="l2-blog-card__cta">Read Full Post</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Landing2BlogChrome>
  );
}