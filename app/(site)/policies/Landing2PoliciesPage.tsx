import type { ReactNode } from "react";
import type { Metadata } from "next";
import Landing2BlogChrome from "@/components/gouti/landing2/Landing2BlogChrome";

export const metadata: Metadata = {
  title: "Our Policies | Landing 2",
  description: "All our policies, in one place.",
  robots: { index: false, follow: false },
};

/** Same stroke language as footer social icons. */
function PolicyIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 text-[#2f3d66]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function RefundIcon() {
  return (
    <PolicyIcon>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.1-5.6" />
      <path d="M3.5 4.5v4h4" />
    </PolicyIcon>
  );
}

function AccessIcon() {
  return (
    <PolicyIcon>
      <path d="M14 3.5H8.5A2.5 2.5 0 0 0 6 6v12a2.5 2.5 0 0 0 2.5 2.5h7A2.5 2.5 0 0 0 18 18V8.5L14 3.5Z" />
      <path d="M14 3.5V8.5h4.5" />
      <path d="M9.5 13h5M9.5 16.5h5" />
    </PolicyIcon>
  );
}

function TermsIcon() {
  return (
    <PolicyIcon>
      <path d="M8 4.5h6.5L18 8v10.5A1.5 1.5 0 0 1 16.5 20h-8A1.5 1.5 0 0 1 7 18.5v-12A2 2 0 0 1 9 4.5Z" />
      <path d="M14.5 4.5V8H18" />
      <path d="M10 12h4.5M10 15.5h4.5" />
    </PolicyIcon>
  );
}

function LockIcon() {
  return (
    <PolicyIcon>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </PolicyIcon>
  );
}

function SupportIcon() {
  return (
    <PolicyIcon>
      <path d="M4.5 11.5a7.5 7.5 0 0 1 15 0v2.2a2.3 2.3 0 0 1-2.3 2.3h-.7" />
      <path d="M4.5 13.5v1.2A2.3 2.3 0 0 0 6.8 17H8" />
      <path d="M9.5 19.5h5" />
      <circle cx="12" cy="19.5" r="1.2" fill="currentColor" stroke="none" />
    </PolicyIcon>
  );
}

function TldrIcon() {
  return (
    <PolicyIcon>
      <path d="M5 6.5h14M5 12h10M5 17.5h12" />
    </PolicyIcon>
  );
}

function NewsletterIcon() {
  return (
    <PolicyIcon>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </PolicyIcon>
  );
}

function CookiesIcon() {
  return (
    <PolicyIcon>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="9" cy="10" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="9.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="11" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="0.9" fill="currentColor" stroke="none" />
    </PolicyIcon>
  );
}

const sections: Array<{
  id: string;
  Icon: () => ReactNode;
  title: string;
  paragraphs?: ReactNode[];
  bullets?: string[];
}> = [
  {
    id: "tldr",
    Icon: TldrIcon,
    title: "TL;DR",
    bullets: [
      "You get a 7-day money-back guarantee.",
      "Your answers are used only to build your Blueprint.",
      "Your answers are processed by an AI service to build it.",
      "I don't sell your data.",
      "No promises of followers, income, or results. Your Blueprint is a starting point.",
      "You can ask me to delete your data anytime.",
    ],
  },
  {
    id: "refunds",
    Icon: RefundIcon,
    title: "Refund Policy",
    paragraphs: [
      "If your Blueprint doesn't give you a clear next step, email me within 7 days and I'll refund you in full. No questions asked.",
      <>
        Write to <strong>hello@your-blueprint.com</strong> from the address you
        used at checkout. Refunds go back to your original payment method and may
        take 3-4 business days to show up, depending on your bank.
      </>,
      "If something goes wrong on my end, like a payment issue, a broken link, or anything technical, I'll make it right either way.",
    ],
  },
  {
    id: "delivery",
    Icon: AccessIcon,
    title: "Blueprint Access",
    paragraphs: [
      "Once you unlock your Blueprint, it's built in about 15-30 seconds and shows on your screen. A copy is also sent to the email you provided. Don't see it? Check your spam or promotions folder.",
      "Still nothing? Email me and I'll sort it out. If something fails while your Blueprint is being built, I'll fix it, send it to you, or refund you.",
      "Lifetime access: your Blueprint stays available to you for as long as Your Blueprint is running, and you can come back to it anytime by signing in with the email you used at checkout.",
    ],
  },
  {
    id: "terms",
    Icon: TermsIcon,
    title: "Terms of Use",
    paragraphs: [
      "Your Blueprint is built for you, from your answers, and it's for your personal use. It won't make sense to anyone else, and it won't work the same way for them. You're welcome to share it on social. If you tag me, I'll appreciate it.",
      "It's a starting point, not a guarantee of followers, income, or results. What you do with it is up to you.",
      "Please don't resell or republish it as your own product. The Blueprint system and templates belong to me.",
      "If you have a win that I'd love to share, I'll always ask you first.",
    ],
  },
  {
    id: "your-data",
    Icon: LockIcon,
    title: "Privacy Policy",
    paragraphs: [
      "What I collect: your name, age, location, your answers, and your email.",
      "Why: to build your Blueprint, deliver it to you, handle payment, and support you.",
      "Who handles it: to run the tool, your data passes through a few services. A payment provider Lemon Squeezy handles your payment, and I never see your card details. An AI service OpenAI turns your answers into Your Blueprint. Supabase stores your data. Resend sends your emails. I don't sell your data or share it with anyone beyond these services.",
      "Your photo: I don't ask for one. Your Blueprint uses an avatar instead, so there's nothing to upload and nothing to share. Some people don't like sharing their photo, and you shouldn't have to.",
      "How long I keep it: your answers and Blueprint stay with you for as long as you have lifetime access, or until you ask me to delete them. If you start the form and don't finish, your answers are deleted after 30 days.",
      "Updates: I only send you newsletters or updates if you've signed up for them, and every email has an unsubscribe link.",
    ],
  },
  {
    id: "newsletter",
    Icon: NewsletterIcon,
    title: "Newsletter",
    paragraphs: [
      "If you join the newsletter, you'll get two emails a week with honest tips, guides, and Blueprint updates. Every email has an unsubscribe link. It's free, and it's separate from buying a Blueprint.",
    ],
  },
  {
    id: "cookies",
    Icon: CookiesIcon,
    title: "Cookies",
    paragraphs: [
      "I keep this simple. The site uses a few basic cookies so it works properly:",
      <>
        <strong>Analytics:</strong> I use Google Analytics to see which pages people
        visit and whether they finish checkout. It helps me improve Your Blueprint.
      </>,
      <>
        <strong>Saved progress:</strong> Your form answers are saved in your
        browser, so you don&apos;t lose them if you leave halfway.
      </>,
      <>
        <strong>Payments:</strong> Checkout is handled by Lemon Squeezy, which
        may use its own cookies while you pay. I never see your card details.
      </>,
      "That's it.",
    ],
  },
  {
    id: "support",
    Icon: SupportIcon,
    title: "Support",
    paragraphs: [
      "You're not alone in this.",
      <>
        Email <strong>hello@your-blueprint.com</strong>. I reply within 24 hours,
        usually faster. Or DM me on Instagram <strong>@creatorandy</strong>.
      </>,
      "Support covers access problems, payment problems, and anything about your Blueprint.",
    ],
  },
];

const quickLinks = [
  { href: "#refunds", label: "Refund Policy" },
  { href: "#delivery", label: "Blueprint Access" },
  { href: "#terms", label: "Terms to Use" },
  { href: "#your-data", label: "Privacy Policy" },
  { href: "#cookies", label: "Cookies" },
  { href: "#support", label: "Support" },
] as const;

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const garamond = {
  fontFamily:
    'var(--font-garamond), "EB Garamond", Georgia, "Times New Roman", serif',
} as const;

const dmSans = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
} as const;

function LastUpdated() {
  return (
    <span
      className="inline-flex items-center gap-2 border-2 border-black bg-white px-3 py-1.5 text-xs font-medium text-black shadow-[2px_2px_0_0_#000] sm:text-sm"
      style={dmSans}
    >
      <ClockIcon />
      Last Updated on November 12, 2026
    </span>
  );
}

function PolicyQuickLinks() {
  return (
    <nav className="l2-policies__quick l2-slim-footer__nav" aria-label="Policy sections">
      {quickLinks.map((link, index) => (
        <span key={`${link.label}-${link.href}`} className="l2-slim-footer__item">
          {index > 0 ? (
            <span className="l2-slim-footer__sep" aria-hidden>
              ·
            </span>
          ) : null}
          <a href={link.href} className="l2-slim-footer__link">
            {link.label}
          </a>
        </span>
      ))}
    </nav>
  );
}

function PoliciesIntroMeta() {
  return (
    <div className="l2-policies__meta">
      <LastUpdated />
      <div className="l2-policies__meta-rule" aria-hidden />
      <PolicyQuickLinks />
    </div>
  );
}

export default function Landing2PoliciesPage() {
  return (
    <Landing2BlogChrome
      badge="Policies"
      title="Our Policies"
      lead="All our policies, in one place."
      showDecor={false}
      showNudge={false}
      sectionId="policies-intro"
      cta={<PoliciesIntroMeta />}
      footerVariant="slim"
    >
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex flex-col">
          {sections.map(({ id, Icon, title, paragraphs, bullets }) => (
            <section
              key={id}
              id={id}
              className="l2-policies__section border-b border-[#d8d8d4] py-8 last:border-b-0 sm:py-9"
            >
              <h2
                className="mb-3 flex items-center gap-2.5 text-xl font-medium tracking-[-0.02em] text-[#2f3d66] sm:mb-4 sm:text-2xl"
                style={garamond}
              >
                <Icon />
                {title}
              </h2>
              {bullets ? (
                <ul
                  className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#333] sm:text-base"
                  style={dmSans}
                >
                  {bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-3">
                  {(paragraphs ?? []).map((paragraph, index) => (
                    <p
                      key={`${id}-p-${index}`}
                      className="text-sm leading-relaxed text-[#333] sm:text-base"
                      style={dmSans}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </Landing2BlogChrome>
  );
}
