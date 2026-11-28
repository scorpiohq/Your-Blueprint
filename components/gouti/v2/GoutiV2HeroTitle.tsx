"use client";

import { useEffect, useState, type ElementType, type ReactNode } from "react";

const DEFAULT_LINES = [
  "Know exactly where to Start,",
  "Your Journey, Your Blueprint.",
] as const;

const CHAR_STAGGER_MS = 48;
const LINE_GAP_MS = 200;
const START_DELAY_MS = 280;

/**
 * Framer-style character reveal: each letter fades in from blur (no caret).
 */
export default function GoutiV2HeroTitle({
  lines = DEFAULT_LINES,
  id = "gouti-v2-title",
  className = "gouti-v2-hero__title",
  lineClassName = "gouti-v2-hero__title-line",
  groupByWord = false,
  as: Tag = "h1",
}: {
  lines?: readonly string[];
  id?: string;
  className?: string;
  lineClassName?: string;
  /** Wrap each word so inline-block letters never break mid-word (hero2 / EB Garamond). */
  groupByWord?: boolean;
  as?: ElementType;
} = {}) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(mq.matches);
      setReady(true);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  let charIndex = 0;

  const renderChar = (char: string, lineIdx: number, key: string) => {
    const globalIndex = charIndex;
    charIndex += 1;
    const delayMs =
      START_DELAY_MS + lineIdx * LINE_GAP_MS + globalIndex * CHAR_STAGGER_MS;

    return (
      <span
        key={key}
        className={
          reducedMotion || !ready
            ? "gouti-v2-hero__char gouti-v2-hero__char--static"
            : "gouti-v2-hero__char"
        }
        style={
          reducedMotion || !ready
            ? undefined
            : { animationDelay: `${delayMs}ms` }
        }
      >
        {char === " " ? "\u00A0" : char}
      </span>
    );
  };

  return (
    <Tag id={id} className={className}>
      {lines.map((line, lineIdx) => {
        let nodes: ReactNode;

        if (groupByWord) {
          const parts = line.split(/(\s+)/);
          nodes = parts.map((part, partIdx) => {
            if (/^\s+$/.test(part)) {
              return (
                <span key={`${lineIdx}-ws-${partIdx}`} aria-hidden="true">
                  {part.includes(",") ? part : part.replace(/ /g, "\u00A0")}
                </span>
              );
            }
            const chars = Array.from(part).map((char, i) =>
              renderChar(char, lineIdx, `${lineIdx}-${partIdx}-${i}`),
            );
            return (
              <span
                key={`${lineIdx}-w-${partIdx}`}
                className="gouti-v2-hero__word"
              >
                {chars}
              </span>
            );
          });
        } else {
          nodes = Array.from(line).map((char, i) =>
            renderChar(char, lineIdx, `${lineIdx}-${i}`),
          );
        }

        return (
          <span key={`${lineIdx}-${line}`} className={lineClassName}>
            {nodes}
          </span>
        );
      })}
    </Tag>
  );
}
