import SoftCta from "@/components/gouti/landing2/SoftCta";
import GoutiV2PlatformMock from "@/components/gouti/v2/GoutiV2PlatformMock";
import { LandingStoryYouGotchu } from "@/components/gouti/LandingStorytelling";
import ReportPreviewStack from "@/components/ReportPreviewStack";
import Landing2BlueprintPager from "@/components/gouti/landing2/Landing2BlueprintPager";

type Mini = { title: string; body: string; icon: string };

type Beat = {
  id: string;
  badge?: string;
  title: string;
  lead?: string;
  frameLabel: string;
  minis: Mini[];
  /** Text-only numbered points (beat 4) */
  points?: string[];
  /** Closing sum-up under the points list */
  sumUp?: string;
  /** About-the-creator paragraphs (beat 5) */
  aboutParas?: string[];
  /** showcase / story / howto / points / about */
  layout?: "default" | "showcase" | "story" | "howto" | "points" | "about";
};

/** In-frame list for beat 1 showcase */
const BLUEPRINT_CALLOUTS: Mini[] = [
  {
    icon: "01",
    title: "Your Creative Direction.",
    body: "Know what to create, something you’ll enjoy making.",
  },
  {
    icon: "02",
    title: "Why it fits you.",
    body: "See why this creative direction suits you perfectly.",
  },
  {
    icon: "03",
    title: "Your strengths.",
    body: "What you already have, and how it gives you an edge.",
  },
  {
    icon: "04",
    title: "What’s holding you back.",
    body: "Find the real reason you haven’t started yet.",
  },
  {
    icon: "05",
    title: "Your Next Move.",
    body: "Know exactly what to do from here, so you don’t have to guess.",
  },
];

const BEATS: Beat[] = [
  {
    id: "clarify",
    layout: "showcase",
    badge: "What it is",
    title: "What is Your Blueprint?",
    lead: "Your Blueprint is a personalized starting plan for your social media journey. You answer 18 questions, and you get a Blueprint built around you.",
    frameLabel: "Blueprint preview",
    minis: BLUEPRINT_CALLOUTS,
  },
  {
    id: "direction",
    layout: "story",
    badge: "it's for",
    title: "This is for you, if you",
    lead: "",
    frameLabel: "This is you",
    minis: [],
  },
  {
    id: "strengths",
    layout: "howto",
    badge: "it’s simple",
    title: "How it works.",
    lead: "I did the work, so you don’t have to. Three simple steps. About 5 minutes. That’s all it takes.",
    frameLabel: "Frame — how it works",
    minis: [
      {
        icon: "01",
        title: "Answer",
        body: "Tell me about you. 18 simple questions, nothing tricky.",
      },
      {
        icon: "02",
        title: "I build",
        body: "I turn your answers into your Blueprint, in under a minute.",
      },
      {
        icon: "03",
        title: "You get it",
        body: "A clear plan, ready to help you start on.",
      },
    ],
  },
  {
    id: "plan",
    layout: "points",
    badge: "why this",
    title: "So, what makes this different?",
    lead: "Most advice is made for everyone. Your Blueprint is made for you.",
    frameLabel: "",
    minis: [],
    points: [
      "Built from your answers, not made for everyone.",
      "One clear direction, not 100 “you could do this or this.”",
      "Tells you exactly what to do first, so you don’t have to guess.",
      "Shows you if this path even fits you.",
      "Straight talk, not hype that fades in a day.",
      "Made by someone who was stuck for 2 years too.",
    ],
    sumUp:
      "Others tell you what worked for them. Your Blueprint shows you what works for you, and what to do first.",
  },
  {
    id: "about",
    layout: "about",
    badge: "about",
    title: "About the Creator",
    frameLabel: "",
    minis: [],
    aboutParas: [
      "Hey, I’m Andy. About 3 years ago, I was exactly where you are.",
      "I wanted to start on social media. I just didn’t know how.",
      "It took me 2 years to finally begin. Not because I didn’t want it. Because I never knew where to start.",
      "What to create. What to do. What to post.",
      "The day I started, everything got easier. The hard part was never the work. It was the start.",
      "Since then, I’ve grown to 100k followers and made well over $40k. That’s not much compared to others. But for me, it’s way more than being at 0 for years.",
      "I can’t get those 2 years back. If I’d had a clear starting point back then, I would’ve started sooner. That’s why I built Your Blueprint: my way of helping as many people as possible start theirs.",
    ],
  },
];

function BadgeMark() {
  return (
    <svg
      className="l2-flow__badge-mark"
      viewBox="0 0 520 92"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M12 48c28-22 74-34 128-36 62-2 118 8 178 6 48-2 92-10 138-4 22 3 40 12 48 22 6 8 2 20-12 26-36 14-92 12-148 14-70 2-138-4-206 2-42 4-88 8-112-6-14-8-12-18-2-24 8-5 18-4 28 0Z"
        fill="rgb(255, 201, 64)"
      />
    </svg>
  );
}

function SpineIcon({ n }: { n: number }) {
  return (
    <span className="l2-flow__spine-icon" aria-hidden>
      {String(n).padStart(2, "0")}
    </span>
  );
}

function MediaFrame({ label }: { label: string }) {
  return (
    <div className="l2-flow__frame" role="img" aria-label={label}>
      <div className="l2-flow__frame-chrome">
        <span />
        <span />
        <span />
      </div>
      <div className="l2-flow__frame-body">
        <p className="l2-flow__frame-label">{label}</p>
        <p className="l2-flow__frame-hint">Asset placeholder — swap later</p>
      </div>
    </div>
  );
}

/** YOU cloud + I GOTCHU only — no nested .landing-story card shell. */
function StoryFrame({ label }: { label: string }) {
  return (
    <div className="l2-flow__story-embed" aria-label={label}>
      <LandingStoryYouGotchu showIntro={false} />
    </div>
  );
}

function BeatCopy({ beat }: { beat: Beat }) {
  return (
    <>
      {beat.badge ? (
        <span className="l2-flow__badge">
          <BadgeMark />
          <span className="l2-flow__badge-text">{beat.badge}</span>
        </span>
      ) : null}
      <h3 className="l2-flow__beat-title">{beat.title}</h3>
      {beat.lead ? <p className="l2-flow__beat-lead">{beat.lead}</p> : null}
    </>
  );
}

function MiniRow({ minis }: { minis: Mini[] }) {
  return (
    <ul className="l2-flow__minis">
      {minis.map((mini) => (
        <li key={mini.title} className="l2-flow__mini">
          <span className="l2-flow__mini-icon" aria-hidden>
            {mini.icon}
          </span>
          <div>
            <p className="l2-flow__mini-title">{mini.title}</p>
            <p className="l2-flow__mini-body">{mini.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Building stack inside the same mock asset shell as step 1. */
function HowBuildingMock() {
  return (
    <div className="gouti-v2-canvas__mock l2-flow__howto-asset" aria-hidden>
      <div className="gouti-v2-canvas__mock-bar">
        <span />
        <span />
        <span />
      </div>
      <p className="gouti-v2-canvas__mock-label">Building…</p>
      <div className="l2-flow__howto-stack">
        <ReportPreviewStack
          stamp={
            <div className="l2-flow__howto-stamp">
              <span className="l2-flow__howto-stamp-num">03</span>
              <span className="l2-flow__howto-stamp-label">seconds to go.</span>
            </div>
          }
        />
      </div>
    </div>
  );
}

/** Ready stack inside the same mock asset shell. */
function HowReadyMock() {
  return (
    <div
      className="gouti-v2-canvas__mock l2-flow__howto-asset l2-flow__howto-asset--ready"
      aria-hidden
    >
      <div className="gouti-v2-canvas__mock-bar">
        <span />
        <span />
        <span />
      </div>
      <p className="gouti-v2-canvas__mock-label">Your Blueprint</p>
      <div className="l2-flow__howto-stack l2-flow__howto-stack--ready">
        <ReportPreviewStack ready />
      </div>
      <div className="gouti-v2-canvas__mock-btn">DOWNLOAD</div>
    </div>
  );
}

const HOWTO_MOCKS = [
  { kind: "platform" as const },
  { kind: "building" as const },
  { kind: "ready" as const },
];

function DiffPoints({
  points,
  sumUp,
}: {
  points: string[];
  sumUp?: string;
}) {
  return (
    <div className="l2-flow__points-wrap">
      <ul className="l2-flow__points">
        {points.map((point) => (
          <li key={point} className="l2-flow__point">
            <span className="l2-flow__point-mark" aria-hidden>
              -
            </span>
            <p className="l2-flow__point-text">{point}</p>
          </li>
        ))}
      </ul>
      {sumUp ? <p className="l2-flow__points-sum">{sumUp}</p> : null}
    </div>
  );
}

function AboutCopy({ paras }: { paras: string[] }) {
  return (
    <div className="l2-flow__about">
      {paras.map((para) => (
        <p key={para} className="l2-flow__about-p">
          {para}
        </p>
      ))}
      <div className="l2-flow__about-sig">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/dp.jpg"
          alt="Andy"
          width={48}
          height={48}
          className="l2-flow__about-sig-dp"
        />
        <div className="l2-flow__about-sig-copy">
          <p className="l2-flow__about-sig-line">
            <span className="l2-flow__about-sig-name">Andy</span>
            {", "}
            <a
              href="https://instagram.com/creatorandy"
              target="_blank"
              rel="noopener noreferrer"
              className="l2-flow__about-sig-social"
            >
              @creatorandy
            </a>
          </p>
          <p className="l2-flow__about-sig-role">creator &amp; founder</p>
        </div>
      </div>
    </div>
  );
}

/**
 * How-it-works columns — mock frame on top, title + body under
 * (same rhythm as the Nodge-style 3-up; no cream callout chips).
 */
function HowSteps({ minis }: { minis: Mini[] }) {
  return (
    <ol className="l2-flow__howto">
      {minis.map((mini, i) => {
        const mock = HOWTO_MOCKS[i];
        return (
          <li key={mini.title} className="l2-flow__howto-col">
            <div
              className={`l2-flow__howto-mock l2-flow__howto-mock--${i + 1}`}
            >
              {mock?.kind === "platform" ? (
                <GoutiV2PlatformMock />
              ) : mock?.kind === "building" ? (
                <HowBuildingMock />
              ) : (
                <HowReadyMock />
              )}
            </div>
            <div className="l2-flow__howto-copy">
              <h4 className="l2-flow__howto-title">
                {i + 1}. {mini.title}
              </h4>
              <p className="l2-flow__howto-body">{mini.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Excalidraw+-style product flow after #intro on /landing2.
 * Beat 1 = showcase (blueprint + callouts). Beat 2 = story frame + CTA.
 */
export default function Landing2ProductFlow({
  ctaHref,
}: {
  ctaHref: string;
}) {
  return (
    <section id="product" className="l2-flow" aria-label="Product">
      <div className="l2-flow__spine">
        {BEATS.map((beat, i) => {
          const showcase = beat.layout === "showcase";
          const story = beat.layout === "story";
          const howto = beat.layout === "howto";
          const points = beat.layout === "points";
          const about = beat.layout === "about";

          return (
            <article key={beat.id} id={beat.id} className="l2-flow__beat">
              <div className="l2-flow__beat-rail" aria-hidden>
                <SpineIcon n={i + 1} />
                {i < BEATS.length - 1 ? (
                  <span className="l2-flow__beat-line" />
                ) : null}
              </div>

              <div className="l2-flow__beat-main">
                {showcase ? (
                  <>
                    <BeatCopy beat={beat} />
                    <div className="l2-flow__frame l2-flow__frame--simple">
                      <div className="l2-flow__frame-body l2-flow__frame-body--blueprint">
                        <div className="l2-flow__showcase">
                          <div className="l2-flow__showcase-media">
                            <Landing2BlueprintPager />
                          </div>
                          <div className="l2-flow__blueprint-list">
                            <h4 className="l2-flow__blueprint-list-title">
                              Your Blueprint, all about you:
                            </h4>
                            <ul className="l2-flow__blueprint-list-items">
                              {beat.minis.map((mini, i) => (
                                <li key={mini.title} className="l2-flow__blueprint-list-row">
                                  <span
                                    className="l2-flow__blueprint-list-num"
                                    aria-hidden
                                  >
                                    {i + 1}
                                  </span>
                                  <div className="l2-flow__blueprint-list-copy">
                                    <p className="l2-flow__blueprint-list-name">
                                      {mini.title}
                                    </p>
                                    <p className="l2-flow__blueprint-list-body">
                                      {mini.body}
                                    </p>
                                  </div>
                                </li>
                              ))}
                            </ul>
                            <p className="l2-flow__blueprint-list-title l2-flow__blueprint-list-title--end">
                              Ready to build yours?
                            </p>
                            <div className="l2-flow__blueprint-list-cta">
                              <SoftCta href={ctaHref}>
                                Build my Blueprint · $9 →
                              </SoftCta>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : story ? (
                  <>
                    <BeatCopy beat={beat} />
                    <StoryFrame label={beat.frameLabel} />
                  </>
                ) : howto ? (
                  <>
                    <BeatCopy beat={beat} />
                    <HowSteps minis={beat.minis} />
                  </>
                ) : points ? (
                  <>
                    <BeatCopy beat={beat} />
                    <DiffPoints points={beat.points ?? []} sumUp={beat.sumUp} />
                  </>
                ) : about ? (
                  <>
                    <BeatCopy beat={beat} />
                    <AboutCopy paras={beat.aboutParas ?? []} />
                  </>
                ) : (
                  <>
                    <BeatCopy beat={beat} />
                    <MediaFrame label={beat.frameLabel} />
                    <MiniRow minis={beat.minis} />
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
