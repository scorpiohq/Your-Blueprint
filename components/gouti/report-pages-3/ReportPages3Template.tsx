"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { inter } from "@/app/fonts";
import {
  DECK_STAGE_H,
  DECK_STAGE_W,
  SINGLE_PAGE_CANVAS_H,
  SINGLE_PAGE_CANVAS_W,
  SINGLE_PAGE_PAD_TOP,
  SINGLE_PAGE_PAD_X,
  SINGLE_PAGE_STAGE_H,
  ReportPages3Deck,
} from "@/app/gouti/report-pages-3/ReportPages3Deck";
import BlueprintHeadingStar from "@/components/gouti/BlueprintHeadingStar";
import type { ReportData } from "@/lib/report-preview-data";
import type { TwoPageReportData } from "@/lib/report-two-page";

const CANVAS_BG = "#F4F0EF";

function ReportHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="m-0 text-[52px] font-bold leading-[63px] tracking-[-0.04em] text-[#FF9914]">
      <BlueprintHeadingStar />
      {children}
    </h2>
  );
}

function ReportCard({
  title,
  items,
  description,
}: {
  title: string;
  items: string[];
  description: string;
}) {
  return (
    <section className="h-[669px] w-[966px] border border-black bg-white px-[39px] py-[47px]">
      <ReportHeading>{title}</ReportHeading>
      <ol className="mb-[28px] mt-[29px] list-decimal space-y-[22px] pl-[48px] text-[40px] leading-[49px] tracking-[-0.01em]">
        {items.slice(0, 3).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
      <p className="m-0 max-h-[250px] overflow-hidden text-[40px] leading-[50px] tracking-[-0.01em]">
        {description}
      </p>
    </section>
  );
}

function ReportPageChrome({
  name,
  exportMode,
  nameColor = "#FF9914",
}: {
  name: string;
  exportMode: boolean;
  nameColor?: string;
}) {
  return (
    <>
      {exportMode ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logo-dp.svg"
          alt="Your Blueprint"
          width={168}
          height={168}
          className="absolute right-[120px] top-[96px] h-[168px] w-[168px]"
        />
      ) : (
        <Image
          src="/logo-dp.svg"
          alt="Your Blueprint"
          width={168}
          height={168}
          className="absolute right-[120px] top-[96px] h-[168px] w-[168px]"
        />
      )}
      <header className="absolute left-[121px] right-[109px] top-[96px] h-[254px] border-b border-black">
        <p className="m-0 text-[72px] font-bold leading-[87px] tracking-[-0.04em]">
          Personalized Creator Blueprint
        </p>
        <h1
          className="m-[6px_0_0] whitespace-nowrap text-[100px] font-bold leading-[121px] tracking-[-0.04em]"
          style={{ color: nameColor }}
        >
          {name.toUpperCase()}
        </h1>
      </header>
    </>
  );
}

function ReportPageCanvas({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative h-full w-full"
      style={{ backgroundColor: CANVAS_BG }}
    >
      <div className="absolute left-[71px] top-[80px] h-[3365px] w-[2214px] rounded-[25px] border-[0.3px] border-black bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
        {children}
      </div>
    </div>
  );
}

function ReportPageOne({
  data,
  exportMode,
  bare,
}: {
  data: ReportData;
  exportMode: boolean;
  /** Flat 2214×3365 card for `/blueprint-export` (no deck canvas / scale). */
  bare?: boolean;
}) {
  const page = (
    <>
      <ReportPageChrome name={data.name} exportMode={exportMode} />

      <section className="absolute left-[102px] top-[420px] h-[901px] w-[2001px] border-b border-black">
        <div className="absolute left-0 top-0 h-[556px] w-[516px] rotate-[-2deg] rounded-[30px] bg-[#d9d9d9]" />
        {exportMode ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={data.profileImage}
            alt={data.name}
            width={522}
            height={510}
            className="absolute left-[33px] top-[14px] h-[510px] w-[522px] rounded-[30px] object-cover"
          />
        ) : (
          <Image
            src={data.profileImage}
            alt={data.name}
            width={522}
            height={510}
            unoptimized
            className="absolute left-[33px] top-[14px] h-[510px] w-[522px] rounded-[30px] object-cover"
          />
        )}
        <div className="absolute left-[683px] top-[37px] w-[1305px]">
          <div className="grid grid-cols-[1fr_1.35fr] gap-y-[27px] text-[48px] leading-[58px]">
            <p className="col-span-2 m-0 whitespace-nowrap">
              <b>NAME:</b> {data.name}
            </p>
            <p className="m-0">
              <b>AGE:</b> {data.age}
            </p>
            <p className="m-0 whitespace-nowrap">
              <b>BASED:</b> {data.location}
            </p>
            <p className="col-span-2 m-0">
              <b>GOAL:</b>{" "}
              {data.goal.includes("help me") ? (
                <>
                  {data.goal.split("help me")[0]}help me
                  <br />
                  {data.goal.split("help me")[1]?.trim()}
                </>
              ) : (
                data.goal
              )}
            </p>
          </div>
          <h2 className="mb-0 mt-[57px] text-[72px] font-bold leading-[87px] tracking-[-0.04em]">
            Your Creator Identity:
          </h2>
          <p className="m-0 text-[64px] font-bold leading-[77px] tracking-[-0.04em] text-[#FF9914]">
            {data.creatorIdentity}
          </p>
        </div>
        <p className="absolute left-0 top-[657px] m-0 w-full text-[48px] leading-[62px] tracking-[-0.01em]">
          {data.identityDescription}
        </p>
      </section>

      <section className="absolute left-[104px] top-[1387px] w-[2001px] pb-[43px]">
        <ReportHeading>Why This Direction Fits You</ReportHeading>
        <ul className="m-[29px_0_28px] grid list-none grid-cols-2 gap-y-[23px] p-0 text-[44px] leading-[53px] tracking-[-0.01em]">
          {data.whyItFits.slice(0, 4).map((item) => (
            <li key={item}>
              <span className="mr-[17px] text-[#ffb553]">✓</span>
              {item}
            </li>
          ))}
          {data.whyItFits[4] && (
            <li className="col-span-2" key={data.whyItFits[4]}>
              <span className="mr-[17px] text-[#ffb553]">✓</span>
              {data.whyItFits[4]}
            </li>
          )}
        </ul>
        <p className="m-0 mt-[24px] text-[48px] leading-[62px] tracking-[-0.01em]">
          {data.whyItFitsDescription}
        </p>
      </section>

      <div className="absolute left-[104px] top-[1967px] flex gap-[73px]">
        <ReportCard
          title="Strengths You Already Have"
          items={data.strengths}
          description={data.strengthsDescription}
        />
        <ReportCard
          title="Things Holding You Back"
          items={data.blockers}
          description={data.blockersDescription}
        />
      </div>

      <section className="absolute left-[104px] top-[2747px] grid w-[2001px] grid-cols-2 gap-[73px]">
        <div>
          <ReportHeading>Your Next Move?</ReportHeading>
          <ul className="m-[30px_0_0] list-none space-y-[23px] p-0 text-[44px] leading-[53px] tracking-[-0.01em]">
            {data.nextMoves.slice(0, 6).map((move, index) => (
              <li key={`${move}-${index}`}>- {move}</li>
            ))}
          </ul>
        </div>
        <div className="flex min-h-[420px] flex-col">
          <ReportHeading>What&apos;s still missing?</ReportHeading>
          <p className="m-[29px_0_0] line-clamp-3 whitespace-normal text-[44px] leading-[53px] tracking-[-0.01em]">
            {[
              data.gameplanCopyLine1,
              data.gameplanCopyLine2,
              data.gameplanCopyLine3,
            ]
              .join(" ")
              .replace(/\s+/g, " ")
              .trim()}
          </p>
          <div className="m-[53px_0_0] whitespace-normal text-[44px] leading-[53px] tracking-[-0.01em]">
            <p className="m-0">
              Take action from here, or keep wasting time, even with the
              Blueprint in your hands.
            </p>
            <p className="m-0 mt-[40px]">Either way, you already started.</p>
          </div>
        </div>
      </section>
    </>
  );

  if (bare) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-white text-black">
        {page}
      </div>
    );
  }

  return <ReportPageCanvas>{page}</ReportPageCanvas>;
}

/** Design-only under-sheet — no Stage 3 / AI copy (e.g. /gouti/blueprint stack). */
function ReportPageTwoIllusion({
  name,
  exportMode,
}: {
  name: string;
  exportMode: boolean;
}) {
  return (
    <ReportPageCanvas>
      <ReportPageChrome name={name} exportMode={exportMode} />

      <section className="absolute left-[121px] right-[109px] top-[420px] w-auto">
        <h2 className="m-0 text-[72px] font-bold leading-[87px] tracking-[-0.04em]">
          Your Blueprint Breakdown:
        </h2>
        <div
          className="report-page2-illusion mt-[40px] flex flex-col gap-[52px]"
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((block) => (
            <div key={`illusion-${block}`} className="flex flex-col gap-[18px]">
              {Array.from({ length: block === 3 ? 4 : 5 }).map((_, line) => (
                <span
                  key={`line-${block}-${line}`}
                  className="report-page2-illusion__line"
                  style={{
                    width: `${88 - (line % 3) * 12}%`,
                    opacity: block === 0 ? 0.42 : block === 1 ? 0.34 : 0.26,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </section>
    </ReportPageCanvas>
  );
}

function ReportPageTwo({
  data,
  exportMode,
}: {
  data: TwoPageReportData;
  exportMode: boolean;
}) {
  return (
    <ReportPageCanvas>
      <ReportPageChrome name={data.name} exportMode={exportMode} />

      <section className="absolute left-[121px] right-[109px] top-[420px] w-auto">
        <h2 className="m-0 text-[72px] font-bold leading-[87px] tracking-[-0.04em]">
          Your Blueprint Breakdown:
        </h2>
        <div className="mt-[40px] flex flex-col gap-[62px]">
          {data.blueprintBreakdown.map((paragraph, index) => (
            <p
              key={`breakdown-${index}`}
              className="m-0 text-[48px] leading-[62px] tracking-[-0.01em]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>
    </ReportPageCanvas>
  );
}

export default function ReportPages3Template({
  data,
  exportMode = false,
  showDeckChrome = true,
  singlePage = false,
  page2Illusion = false,
  enablePageFlip = true,
}: {
  data: TwoPageReportData;
  exportMode?: boolean;
  /** Side arrows + page counter on the 2-page deck. */
  showDeckChrome?: boolean;
  /** One page only — same card design, no flip deck or page 2. */
  singlePage?: boolean;
  /** Stack + flip with a non-data page 2 (design preview only). */
  page2Illusion?: boolean;
  /** Click-to-flip motion + page sound (independent of showDeckChrome). */
  enablePageFlip?: boolean;
}) {
  if (singlePage && exportMode) {
    return (
      <main
        className={`report-page-main ${inter.className} min-h-0`}
        style={{
          width: SINGLE_PAGE_CANVAS_W,
          height: SINGLE_PAGE_CANVAS_H,
          backgroundColor: CANVAS_BG,
        }}
      >
        <div
          id="report-pdf-source"
          className="relative h-full w-full overflow-visible"
          style={{
            width: SINGLE_PAGE_CANVAS_W,
            height: SINGLE_PAGE_CANVAS_H,
            backgroundColor: CANVAS_BG,
          }}
        >
          <ReportPageOne data={data} exportMode />
        </div>
      </main>
    );
  }

  if (singlePage) {
    return (
      <main
        className={`report-page-main ${inter.className} ${exportMode ? "bg-white" : "min-h-screen overflow-x-hidden bg-[#f4f0ef] pb-3 sm:pb-6 lg:pb-10"}`}
      >
        <div className="report-viewport mx-auto -mt-[11px] w-full">
          <article
            className="relative origin-top-left bg-transparent text-black"
            style={{
              width: DECK_STAGE_W,
              height: SINGLE_PAGE_STAGE_H,
            }}
          >
            <div
              id="report-pdf-source"
              className="absolute"
              style={{
                left: SINGLE_PAGE_PAD_X,
                top: SINGLE_PAGE_PAD_TOP,
                width: SINGLE_PAGE_CANVAS_W,
                height: SINGLE_PAGE_CANVAS_H,
              }}
            >
              <ReportPageOne data={data} exportMode={exportMode} />
            </div>
          </article>
        </div>
      </main>
    );
  }

  return (
    <main
      className={`report-page-main ${inter.className} ${exportMode ? "bg-white" : "min-h-screen overflow-x-hidden bg-[#f4f0ef] pb-3 sm:pb-6 lg:pb-10"}`}
    >
      <div className="report-viewport mx-auto -mt-[11px] w-full">
        <article
          className="relative origin-top-left bg-transparent text-black"
          style={{
            width: DECK_STAGE_W,
            height: DECK_STAGE_H,
          }}
        >
          <div id="report-pdf-source" className="relative h-full w-full">
            <ReportPages3Deck
              showChrome={showDeckChrome}
              enablePageFlip={enablePageFlip}
              page1={<ReportPageOne data={data} exportMode={exportMode} />}
              page2={
                page2Illusion ? (
                  <ReportPageTwoIllusion
                    name={data.name}
                    exportMode={exportMode}
                  />
                ) : (
                  <ReportPageTwo data={data} exportMode={exportMode} />
                )
              }
            />
          </div>
        </article>
      </div>
    </main>
  );
}