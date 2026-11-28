import type { ReportData } from "@/lib/report-preview-data";
import { previewReportData } from "@/lib/report-preview-data";

export type TwoPageReportData = ReportData & {
  blueprintBreakdown: string[];
};

const MISSING_BREAKDOWN: string[] = [
  "Your Blueprint Breakdown is still being generated. If you just finished checkout, wait on the progress screen until your report is ready, then open this page again.",
];

/** Map Stage 1+2 report data to the 2-page template (page 2 from Stage 3). */
export function toTwoPageReportData(data: ReportData): TwoPageReportData {
  const breakdown =
    data.blueprintBreakdown && data.blueprintBreakdown.length > 0
      ? data.blueprintBreakdown
      : MISSING_BREAKDOWN;
  return { ...data, blueprintBreakdown: breakdown };
}

/**
 * Design preview (Lewis + ~450–480 word page-2 draft; hard ceiling 510 / 3000).
 * Template filler only — not real Stage 3 output.
 */
export const previewTwoPageData: TwoPageReportData = {
  ...previewReportData,
  profileImage: "/avatars/avatar-6.png",
  blueprintBreakdown: [
    "Your Blueprint starts with a simple truth: you already know more than you think, but you have been treating that knowledge like a private notebook instead of a public practice. The direction that fits you is not a random niche pulled from a trend chart. It is the overlap between what you notice without trying, what you have lived through, and what other people keep asking you about. When those three lines meet, the work stops feeling fake. You are not inventing a character. You are packaging a point of view you already carry into rooms and quiet late-night drafts.",
    "That is why this creator identity is built around experience first. People do not need another polished expert who sounds like a template. They need someone who can turn a real week into a useful frame. Your strength is pattern recognition in motion: you spot what feels off, what feels honest, and what would actually help someone one step behind you. The first stretch of content should prove that in public. Short, specific posts. Stories with a clear takeaway. Observations that end in a decision, not a vague vibe that disappears by morning.",
    "Start where the friction is lowest. Pick one platform you will actually open every day. Publish the first piece about why you showed up. Then make ten more without measuring worth by views or a follower count that barely moved. The point of that first stretch is not to win the algorithm. It is to teach your brain that shipping is normal. Consistency is not a personality trait you either have or lack. It is a system you practice until the fear gets quieter than the habit and showing up feels ordinary.",
    "What usually holds you back is not talent. It is the quiet demand for a perfect plan before the first draft. You wait for certainty, then certainty waits for proof, and nothing moves. The honest turn is this: you learn the real plan by making imperfect work in public. The blockers on page one are not verdicts. They are speed bumps. Name them, shrink the next action until it fits today, and keep going. A clear next move beats a beautiful strategy that never leaves the notes app where ideas go to hide.",
    "Keep the standard human. Write like you talk when you help a friend who is stuck. Cut the slogans. Keep the specifics. If a post does not sound like something you would stand behind tomorrow, rewrite it once and then ship. If it does, publish it before doubt rewrites the ending. Over a few weeks that stack becomes evidence: you chose a direction, you showed up, and the Blueprint stopped being a document and started being a practice. That is the point of page two. Not more theory. A readable path you can follow when motivation is average and the day is quiet.",
  ],
};
