"use client";

import Landing2NewsletterJoinModal from "@/components/gouti/landing2/Landing2NewsletterJoinModal";

/**
 * Blog-post popup — same Join our Newsletter block as /landing2 #newsletter.
 */
export default function Landing2BlogJoinPopup() {
  return (
    <Landing2NewsletterJoinModal
      delayMs={5000}
      dismissible
      persistKey="yb_blog_newsletter_popup_done"
      subscribeSource="landing2_blog_popup"
      sectionId="blog-join-popup"
    />
  );
}