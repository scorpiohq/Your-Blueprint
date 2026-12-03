import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import {
  BlogShell,
  blogBricolage,
  blogDmSans,
  blogGaramond,
} from "@/components/blog/BlogShell";
import { BLOG_BASE, formatPostDate, type BlogPost } from "@/lib/blog";

const essayLink =
  "font-semibold text-[#121212] underline decoration-[#121212] decoration-1 underline-offset-[3px] hover:text-black";

function BookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
      <path d="M4 5.5V21.5" strokeLinecap="round" />
    </svg>
  );
}

function EssayLink({
  href,
  children,
}: {
  href?: string;
  children?: ReactNode;
}) {
  const url = href || "/";
  const className = essayLink;
  if (url.startsWith("/") && !url.startsWith("//")) {
    return (
      <Link href={url} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={url} className={className}>
      {children}
    </a>
  );
}

export default function BlogPostLayout({
  post,
  morePosts = [],
  blogBase = BLOG_BASE,
  header,
  footer,
  moreVariant = "list",
}: {
  post: BlogPost;
  morePosts?: BlogPost[];
  /** Override when mounting a copy under another path (e.g. /landing2/blog). */
  blogBase?: string;
  /** Pass through to BlogShell (replace or omit chrome). */
  header?: ReactNode | null;
  footer?: ReactNode | null;
  /** Related posts: classic underlined list, or Basecamp-style chips. */
  moreVariant?: "list" | "chips";
}) {
  return (
    <BlogShell canvas="white" header={header} footer={footer}>
      <article className="mx-auto w-full max-w-3xl">
        <header className="mb-8 flex flex-col items-start text-left sm:mb-10">
          <span
            className="invisible mb-5 inline-flex items-center gap-2 border border-black bg-[#E5C4A1] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-black shadow-[3px_3px_0_0_#000] sm:mb-6 sm:text-xs"
            style={blogBricolage}
            aria-hidden="true"
          >
            <BookIcon />
            ARTICLES
          </span>

          <Link
            href={blogBase}
            className="mb-4 inline-block text-sm font-medium text-[#6B6B6B] no-underline hover:text-[#121212] sm:mb-5 sm:text-base"
            style={blogDmSans}
          >
            ← Blogs
          </Link>

          <h1
            className="mb-4 text-[clamp(2rem,5.5vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#2f3d66]"
            style={blogGaramond}
          >
            {post.title}
          </h1>

          {post.description ? (
            <p
              className="mb-6 max-w-xl border-l-2 border-[#121212] pl-3 text-sm leading-relaxed text-[#6B6B6B] sm:mb-7 sm:text-base"
              style={blogDmSans}
            >
              {post.description}
            </p>
          ) : null}

          <p
            className="text-sm font-normal text-[#5c676d] sm:text-[0.95rem]"
            style={blogDmSans}
          >
            {formatPostDate(post.date)}
            <span className="mx-2 text-[#5c676d]/70" aria-hidden="true">
              |
            </span>
            Andy
          </p>

          <div className="mt-8 h-px w-full bg-black/15 sm:mt-10" />
        </header>

        <div
          className="l2-blog-post__prose text-[1.125rem] leading-[1.65] text-[#243038]"
          style={blogDmSans}
        >
          <ReactMarkdown
            components={{
              h2: ({ children }) => (
                <h2
                  className="mb-4 mt-10 text-[1.35rem] font-bold leading-snug tracking-[-0.02em] text-[#243038] first:mt-0"
                  style={blogBricolage}
                >
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3
                  className="mb-3 mt-8 text-[1.15rem] font-bold leading-snug text-[#243038]"
                  style={blogBricolage}
                >
                  {children}
                </h3>
              ),
              p: ({ children }) => <p className="mb-6">{children}</p>,
              ul: ({ children }) => (
                <ul className="mb-6 list-disc space-y-2 pl-6">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="mb-6 list-decimal space-y-2 pl-6">{children}</ol>
              ),
              a: ({ href, children }) => (
                <EssayLink href={href}>{children}</EssayLink>
              ),
              strong: ({ children }) => (
                <strong className="font-bold">{children}</strong>
              ),
              em: ({ children }) => <em className="italic">{children}</em>,
            }}
          >
            {post.body}
          </ReactMarkdown>
        </div>

        <footer className="mt-10 flex items-center gap-4 sm:mt-12">
          <Image
            src="/dp.jpg"
            alt="Andy, founder of Your Blueprint"
            width={64}
            height={64}
            className="h-14 w-14 shrink-0 rounded-full object-cover"
          />
          <div style={blogDmSans}>
            <p className="text-[1.05rem] leading-snug text-[#243038]">
              <span className="font-semibold">Andy</span>
              {", "}
              <a href="mailto:andy@your-blueprint.com" className={essayLink}>
                andy@your-blueprint.com
              </a>
            </p>
            <p className="mt-0.5 text-[0.95rem] text-[#5c676d]">
              Founder & creator
            </p>
          </div>
        </footer>

        {morePosts.length > 0 ? (
          moreVariant === "chips" ? (
            <nav
              aria-label="Other blogs"
              className="l2-blog-more mt-16 w-full border-t border-[#243038]/10 pt-10 sm:mt-20"
            >
              <p className="l2-blog-more__heading">
                <svg
                  viewBox="0 0 24 24"
                  className="l2-blog-more__icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M8 4.5h6.5L18 8v10.5A1.5 1.5 0 0 1 16.5 20h-8A1.5 1.5 0 0 1 7 18.5v-12A2 2 0 0 1 9 4.5Z" />
                  <path d="M14.5 4.5V8H18" />
                  <path d="M10 12h4.5M10 15.5h4.5" />
                </svg>
                Other Blogs
              </p>
              <ul className="l2-blog-more__list">
                {morePosts.map((related, index) => (
                  <li key={related.slug} className="l2-blog-more__item">
                    <Link
                      href={`${blogBase}/${related.slug}`}
                      className="l2-blog-more__chip"
                    >
                      {index < 2 ? (
                        <span className="l2-blog-more__new" aria-hidden>
                          NEW!
                        </span>
                      ) : null}
                      {related.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <nav
              aria-label="Few more articles"
              className="mt-16 w-full border-t border-[#243038]/10 pt-10 text-left sm:mt-20"
            >
              <p
                className={`mb-5 text-[1.05rem] font-semibold leading-snug ${essayLink}`}
                style={blogBricolage}
              >
                ✵ Few More Articles
              </p>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {morePosts.map((related) => (
                  <li key={related.slug} className="m-0 p-0">
                    <Link
                      href={`${blogBase}/${related.slug}`}
                      className={`text-[1.05rem] leading-snug ${essayLink}`}
                      style={blogDmSans}
                    >
                      {related.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )
        ) : null}
      </article>
    </BlogShell>
  );
}
