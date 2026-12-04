/**
 * Sandbox: 2-page report preview (page 1 = live layout, page 2 = Blueprint Breakdown).
 * Does NOT affect live /gouti/report-preview or /report/[id].
 */
import Image from "next/image";
import type { ReactNode } from "react";
import { inter } from "@/app/fonts";
import BlueprintHeadingStar from "@/components/gouti/BlueprintHeadingStar";
import {
  previewReportData,
  type ReportData,
} from "@/lib/report-preview-data";

export type { ReportData };

/** Page sheet size — matches live report card */
const PAGE_W = 2214;
const PAGE_H = 3365;
const PAGE_GAP = 56;
/** Outer article: inset + page1 + gap + page2 + bottom air */
const ARTICLE_W = 2356;
const ARTICLE_H = 80 + PAGE_H + PAGE_GAP + PAGE_H + 80;

/** AI generation ceiling for page-2 Blueprint Breakdown body. */
export const BLUEPRINT_BREAKDOWN_WORD_LIMIT = 450;

type TwoPageReportData = ReportData & {
  blueprintBreakdown: string[];
};

const previewTwoPageData: TwoPageReportData = {
  ...previewReportData,
  // Placeholder fill copy (≤450 words) — swap for real AI output later
  blueprintBreakdown: [
    "Content creation is the process of producing and sharing various forms of content such as text, images, audio, and video, designed to engage and inform a specific audience. It plays a crucial role in digital marketing, branding, and online communication and brand awareness. Content can be created for a range of platforms, including social media, websites, blogs, and multimedia channels. Whether it's through written articles, compelling photography, or engaging videos, content creation helps businesses build a connection with their audience, increase visibility, and drive traffic.",
    "The process typically involves identifying the target audience, brainstorming ideas, creating the content, and distributing it across various channels. Successful content creation combines creativity with strategic planning, considering audience preferences, trends, and platform characteristics to achieve marketing and branding goals.",
    "Content creation is the process of producing and sharing various forms of content such as text, images, audio, and video, designed to engage and inform a specific audience. It plays a crucial role in digital marketing, branding, and online communication and brand awareness. Content can be created for a range of platforms, including social media, websites, blogs, and multimedia channels. Whether it's through written articles, compelling photography, or engaging videos, content creation helps businesses build a connection with their audience, increase visibility, and drive traffic.",
    "Content creation is the process of producing and sharing various forms of content such as text, images, audio, and video, designed to engage and inform a specific audience. It plays a crucial role in digital marketing, branding, and online communication and brand awareness. Content can be created for a range of platforms, including social media, websites, blogs, and multimedia channels. Whether it's through written articles, compelling photography, or engaging videos, content creation helps businesses build a connection with their audience, increase visibility, and drive traffic, The process typically involves identifying the target audience, brainstorming ideas, creating the content, and distributing it across various channels. Successful content creation combines creativity with strategic planning, considering audience preferences, trends, and platform characteristics to achieve marketing and branding goals",
    "Content creation is the process of producing and sharing various forms of content such as text, images, audio, and video, designed to engage and inform a specific audience. It plays a crucial role in digital marketing, branding, and online communication and brand awareness. Content can be created for a range of platforms, including social media, websites, blogs, and multimedia channels. Whether it's through written articles, compelling photography, or engaging videos, content creation helps businesses build a connection with their audience, increase visibility, and drive traffic, The process typically involves identifying the target audience, brainstorming ideas, creating the content, and distributing it across various channels.",
  ],
};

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

function ReportPageOne({
  data,
  exportMode,
}: {
  data: ReportData;
  exportMode: boolean;
}) {
  return (
    <div
      className={
        exportMode
          ? "relative h-[3365px] w-[2214px] bg-white"
          : "absolute left-[71px] top-[80px] h-[3365px] w-[2214px] rounded-[25px] border-[0.3px] border-black bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
      }
    >
      <ReportPageChrome name={data.name} exportMode={exportMode} />

      <section className="absolute left-[102px] top-[420px] h-[901px] w-[2001px] border-b border-black">
        <div className="absolute left-0 top-0 h-[556px] w-[516px] rotate-[-2deg] rounded-[30px] bg-[#d9d9d9]" />
        {exportMode ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={data.profileImage}
            alt={data.name}
            width={518}
            height={510}
            className="absolute left-[33px] top-[14px] h-[510px] w-[518px] rounded-[30px] object-cover"
          />
        ) : (
          <Image
            src={data.profileImage}
            alt={data.name}
            width={518}
            height={510}
            unoptimized
            className="absolute left-[33px] top-[14px] h-[510px] w-[518px] rounded-[30px] object-cover"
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
    </div>
  );
}

function ReportPageTwo({
  data,
  exportMode,
  top,
}: {
  data: TwoPageReportData;
  exportMode: boolean;
  top: number;
}) {
  return (
    <div
      className={
        exportMode
          ? "relative mt-[56px] h-[3365px] w-[2214px] bg-white"
          : `absolute left-[71px] h-[3365px] w-[2214px] rounded-[25px] border-[0.3px] border-black bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]`
      }
      style={exportMode ? undefined : { top }}
    >
      <ReportPageChrome name={data.name} exportMode={exportMode} />

      <section className="absolute left-[121px] right-[109px] top-[420px] w-auto">
        <h2 className="m-0 text-[72px] font-bold leading-[87px] tracking-[-0.04em]">
          Your Blueprint Breakdown:
        </h2>
        {/* Same type + leading as page-1 identityDescription (48/62) */}
        <div className="mt-[40px] flex flex-col">
          {data.blueprintBreakdown.map((paragraph, index) => {
            // One blank line before/after: "The process typically…" and the long
            // "Content creation… branding goals" block
            const spacedBreak = index === 1 || index === 3;
            return (
              <div key={`breakdown-${index}`}>
                {spacedBreak ? <div className="h-[62px]" aria-hidden /> : null}
                <p className="m-0 text-[48px] leading-[62px] tracking-[-0.01em]">
                  {paragraph}
                </p>
                {spacedBreak ? <div className="h-[62px]" aria-hidden /> : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ReportTemplate({
  data,
  exportMode = false,
}: {
  data: TwoPageReportData;
  exportMode?: boolean;
}) {
  const page2Top = 80 + PAGE_H + PAGE_GAP;

  return (
    <main
      className={`report-page-main ${inter.className} ${exportMode ? "bg-white" : "min-h-screen overflow-x-hidden bg-[#f4f0ef] pb-3 sm:pb-6 lg:pb-10"}`}
    >
      <div
        className={
          exportMode
            ? "report-viewport w-[2214px]"
            : "report-viewport mx-auto -mt-[11px] h-[972px] w-full md:-mt-[21px] md:h-[1855px] xl:-mt-[34px] xl:h-[2945px]"
        }
        style={
          exportMode
            ? { height: PAGE_H * 2 + PAGE_GAP }
            : { height: undefined }
        }
      >
        <article
          className={
            exportMode
              ? "relative w-[2214px] bg-white text-black"
              : "relative w-[2356px] origin-top-left scale-[0.1400679] bg-[#f4f0ef] text-black md:scale-[0.2674024] xl:scale-[0.4244482]"
          }
          style={{
            height: exportMode ? PAGE_H * 2 + PAGE_GAP : ARTICLE_H,
            width: exportMode ? PAGE_W : ARTICLE_W,
          }}
        >
          <div id="report-pdf-source" className="relative">
            <ReportPageOne data={data} exportMode={exportMode} />
            <ReportPageTwo
              data={data}
              exportMode={exportMode}
              top={page2Top}
            />
          </div>
        </article>
      </div>
    </main>
  );
}

export default function ReportPagesPreviewPage() {
  return <ReportTemplate data={previewTwoPageData} />;
}
