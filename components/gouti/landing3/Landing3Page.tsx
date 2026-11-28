"use client";

import Link from "next/link";
import DrawablyCta from "@/components/gouti/v2/DrawablyCta";

const BASE = "/landing3";
const FORM = "/form";
const PRICING = `${BASE}#pricing`;

function CursorTag({
  className,
  color,
  label,
  tip = "left",
}: {
  className?: string;
  color: string;
  label: string;
  tip?: "left" | "right";
}) {
  return (
    <div
      className={`l3-cursor l3-cursor--tip-${tip} ${className ?? ""}`}
      aria-hidden
    >
      <svg className="l3-cursor__ptr" viewBox="0 0 32 36" width="26" height="30" fill="none">
        <path
          d="M5.2 3.1c-.55-.35-1.25.12-1.15.78L7.6 28.6c.12.72 1.05.96 1.55.38l5.05-5.85 6.7 9.35c.38.53 1.15.55 1.55.05l2.05-2.55c.4-.5.3-1.25-.22-1.58l-6.95-4.35 7.35-1.55c.72-.15.95-1.08.4-1.5L5.2 3.1Z"
          fill={color}
          stroke="#111"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
      <span className="l3-cursor__tag" style={{ backgroundColor: color }}>
        {label}
      </span>
    </div>
  );
}

function HighlighterMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 520 92"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M12 48c28-22 74-34 128-36 62-2 118 8 178 6 48-2 92-10 138-4 22 3 40 12 48 22 6 8 2 20-12 26-36 14-92 12-148 14-70 2-138-4-206 2-42 4-88 8-112-6-14-8-12-18-2-24 8-5 18-4 28 0Z"
        fill="#c6ef8a"
      />
    </svg>
  );
}

function HeroDoodles() {
  return (
    <div className="l3-hero__doodles" aria-hidden>
      <span className="l3-doodle l3-doodle--a" />
      <span className="l3-doodle l3-doodle--b" />
      <span className="l3-doodle l3-doodle--c" />
      <span className="l3-doodle l3-doodle--d" />
      <span className="l3-doodle l3-doodle--e" />
      <span className="l3-doodle l3-doodle--f" />
      <span className="l3-doodle l3-doodle--g" />
      <span className="l3-doodle l3-doodle--h" />
    </div>
  );
}

function TrialArrow() {
  return (
    <svg className="l3-hero__nudge-arrow" viewBox="0 0 90 64" fill="none" aria-hidden>
      <path
        d="M78 52C66 48 48 36 34 22 26 14 18 8 8 6"
        stroke="#9b8fe0"
        strokeWidth="2.15"
        strokeLinecap="round"
      />
      <path
        d="M18 3.5L6.5 5.5 12 15"
        stroke="#9b8fe0"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Heart() {
  return (
    <svg className="l3-hero__heart" viewBox="0 0 28 26" fill="none" aria-hidden>
      <path
        d="M14 23s-9.2-5.8-11.4-11.2C1.2 8.2 3.2 4.4 7 4c2.2-.2 4 .9 5 2.4C13 4.9 14.8 3.8 17 4c3.8.4 5.8 4.2 4.4 7.8C19.2 17.2 14 23 14 23Z"
        fill="#ef6b6b"
        stroke="#111"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const TRUST = ["Creators", "Founders", "Students", "Side projects", "Agencies", "Teams"];

const CREATE_POINTS = [
  {
    icon: "01",
    title: "Answer a few questions",
    body: "Platform, skills, goals, and what you actually want to create — not a generic quiz.",
  },
  {
    icon: "02",
    title: "AI builds your path",
    body: "We turn your answers into a clear creator blueprint — niche, content direction, and next steps.",
  },
  {
    icon: "03",
    title: "Download & start",
    body: "One personalized PDF. Open it, follow it, post. No $499 course required.",
  },
];

const USE_CASES = [
  {
    title: "Just starting",
    body: "You want to begin on social media but don’t know where to begin.",
  },
  {
    title: "Have ideas, no plan",
    body: "Motivation is there. Direction isn’t. The blueprint closes that gap.",
  },
  {
    title: "Skills, no niche",
    body: "You can create — you just don’t know what to be consistent about.",
  },
];

const QUOTES = [
  {
    name: "Aisha",
    handle: "@aisha.creates",
    text: "Finally something that didn’t dump another 40-hour course on me. Just clarity.",
  },
  {
    name: "Marcus",
    handle: "@buildwithmarc",
    text: "I had skills and zero direction. The blueprint told me what to post first — that was enough.",
  },
  {
    name: "Priya",
    handle: "@priyawrites",
    text: "Felt personal, not templated. Like someone actually read my answers.",
  },
  {
    name: "Leo",
    handle: "@leostarts",
    text: "Two minutes of questions, then a path I could actually follow. Wild.",
  },
];

function Header() {
  return (
    <header className="l3-header">
      <Link href={BASE} className="l3-header__brand">
        <span className="l3-header__mark" aria-hidden>
          B
        </span>
        <span className="l3-header__name">Your Blueprint</span>
      </Link>

      <nav className="l3-header__nav" aria-label="Primary">
        <a href={`${BASE}#how`}>How it works</a>
        <a href={`${BASE}#use-cases`}>Use cases</a>
        <a href={`${BASE}#love`}>Stories</a>
        <a href={PRICING}>Pricing</a>
      </nav>

      <div className="l3-header__actions">
        <Link href="/signin" className="l3-header__signin">
          Sign in
        </Link>
        <DrawablyCta href={FORM} className="l3-header__cta">
          Get started
        </DrawablyCta>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="l3-hero" aria-label="Hero">
      <CursorTag className="l3-hero__cursor--a" color="#f0a060" label="you" />
      <CursorTag
        className="l3-hero__cursor--b"
        color="#7eb6f2"
        label="creator"
        tip="right"
      />
      <HeroDoodles />

      <div className="l3-hero__center">
        <p className="l3-hero__eyebrow">Try Your Blueprint</p>
        <h1 className="l3-hero__title">
          <HighlighterMark className="l3-hero__mark" />
          <span className="l3-hero__title-text">Your Blueprint</span>
        </h1>
        <p className="l3-hero__sub">
          Clarity for creators who want to start — without the overwhelm.
        </p>

        <div className="l3-hero__cta-wrap">
          <DrawablyCta href={FORM}>Get started →</DrawablyCta>
          <div className="l3-hero__nudge" aria-hidden>
            <TrialArrow />
            <p className="l3-hero__nudge-copy">Takes under 2 minutes</p>
            <Heart />
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="l3-trust" aria-label="Social proof">
      <p className="l3-trust__label">Built for people who actually want to start</p>
      <ul className="l3-trust__row">
        {TRUST.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function Create() {
  return (
    <section id="how" className="l3-section l3-create">
      <div className="l3-section__inner">
        <p className="l3-kicker">How it works</p>
        <h2 className="l3-h2">
          From your answers to{" "}
          <span className="l3-h2-mark">your path</span>
        </h2>
        <p className="l3-lead">
          Simply designed so you get a clear creator blueprint fast — not another
          endless feed of advice.
        </p>

        <div className="l3-create__grid">
          {CREATE_POINTS.map((item) => (
            <article key={item.title} className="l3-card">
              <span className="l3-card__icon">{item.icon}</span>
              <h3 className="l3-card__title">{item.title}</h3>
              <p className="l3-card__body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCases() {
  return (
    <section id="use-cases" className="l3-section l3-usecases">
      <div className="l3-section__inner">
        <p className="l3-kicker">This is for you if</p>
        <h2 className="l3-h2">Common stuck points, one clear next step</h2>
        <p className="l3-lead">
          Meetings with yourself. Brainstorms that go nowhere. Diagrams of
          “someday.” We turn that into a plan you can follow.
        </p>

        <div className="l3-usecases__grid">
          {USE_CASES.map((item) => (
            <article key={item.title} className="l3-use">
              <h3 className="l3-use__title">{item.title}</h3>
              <p className="l3-use__body">{item.body}</p>
              <span className="l3-use__link">See how it helps →</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Love() {
  return (
    <section id="love" className="l3-section l3-love">
      <div className="l3-section__inner">
        <p className="l3-kicker">Loved by starters</p>
        <h2 className="l3-h2">See what people say about their Blueprint</h2>

        <div className="l3-love__grid">
          {QUOTES.map((q) => (
            <blockquote key={q.handle} className="l3-quote">
              <p className="l3-quote__text">{q.text}</p>
              <footer className="l3-quote__meta">
                <strong>{q.name}</strong>
                <span>{q.handle}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="l3-section l3-pricing">
      <div className="l3-section__inner l3-pricing__inner">
        <article className="l3-price-card l3-price-card--soft">
          <p className="l3-price-card__eyebrow">Peek</p>
          <h2 className="l3-price-card__title">See what you get</h2>
          <p className="l3-price-card__body">
            Skim the idea, then build yours when you’re ready.
          </p>
          <DrawablyCta href={`${BASE}#how`}>How it works →</DrawablyCta>
        </article>

        <article className="l3-price-card l3-price-card--main">
          <p className="l3-price-card__eyebrow">Blueprint</p>
          <h2 className="l3-price-card__title">Get your Blueprint</h2>
          <p className="l3-price-card__body">
            Personalized creator path. One-time payment. Lifetime access.
          </p>
          <p className="l3-price-card__price">
            <span className="l3-price-card__was">$18</span>
            <span className="l3-price-card__now">$9</span>
          </p>
          <DrawablyCta href={FORM}>Build my Blueprint →</DrawablyCta>
        </article>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="l3-footer">
      <div className="l3-footer__inner">
        <div className="l3-footer__brand">
          <span className="l3-header__mark" aria-hidden>
            B
          </span>
          <div>
            <p className="l3-footer__name">Your Blueprint</p>
            <p className="l3-footer__tag">Clarity to start creating.</p>
          </div>
        </div>

        <div className="l3-footer__cols">
          <div>
            <h3>Explore</h3>
            <a href={`${BASE}#how`}>How it works</a>
            <a href={`${BASE}#use-cases`}>Use cases</a>
            <a href={`${BASE}#love`}>Stories</a>
          </div>
          <div>
            <h3>Product</h3>
            <a href={PRICING}>Pricing</a>
            <Link href={FORM}>Get started</Link>
            <Link href="/policies">Policies</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="mailto:hello@your-blueprint.com">hello@your-blueprint.com</a>
          </div>
        </div>
      </div>
      <p className="l3-footer__copy">
        © {new Date().getFullYear()} Your Blueprint · Sandbox page (/landing3)
      </p>
    </footer>
  );
}

/**
 * Excalidraw+-inspired full landing sandbox for Your Blueprint.
 */
export default function Landing3Page() {
  return (
    <div className="l3">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Create />
        <UseCases />
        <Love />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
