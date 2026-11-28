import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

import { BLOG_PATH } from "@/lib/site-paths";

const BLOG = BLOG_PATH;

/**
 * Basecamp-style topic chips under the landing2 newsletter opt-in.
 * Pulled from real blog posts so every chip opens a post.
 */
export default function Landing2NewsletterTopics() {
  const posts = getAllPosts();

  if (posts.length === 0) return null;

  return (
    <nav className="l2-newsletter-topics" aria-label="From the blog">
      <ul className="l2-newsletter-topics__list">
        {posts.map((post, index) => (
          <li key={post.slug} className="l2-newsletter-topics__item">
            <Link
              href={`${BLOG}/${post.slug}`}
              className="l2-newsletter-topics__chip"
            >
              {index < 2 ? (
                <span className="l2-newsletter-topics__new" aria-hidden>
                  NEW!
                </span>
              ) : null}
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
