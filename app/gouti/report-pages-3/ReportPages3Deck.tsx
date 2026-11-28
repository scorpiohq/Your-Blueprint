"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const CANVAS_W = 2356;
const CANVAS_H = 3525;
/** Room for side arrows + ±2° rotation */
const STAGE_PAD_X = 240;
/** Top air so ±2° tilt doesn’t clip */
const STAGE_PAD_TOP = 100;
/** Room for 1 / 2 under the stack */
const STAGE_PAD_BOTTOM = 140;
const SETTLE_MS = 2000;
const LIFT_MS = 420;

export const DECK_STAGE_W = CANVAS_W + STAGE_PAD_X * 2;
export const DECK_STAGE_H = CANVAS_H + STAGE_PAD_TOP + STAGE_PAD_BOTTOM;

/** Single-page craft surface — no pager, arrows, or under-stack label. */
export const SINGLE_PAGE_STAGE_H = CANVAS_H + STAGE_PAD_TOP + 48;
export const SINGLE_PAGE_PAD_X = STAGE_PAD_X;
export const SINGLE_PAGE_PAD_TOP = STAGE_PAD_TOP;
export const SINGLE_PAGE_CANVAS_W = CANVAS_W;
export const SINGLE_PAGE_CANVAS_H = CANVAS_H;

const PAGE_SOUND_SRC = "/page-sound.wav";

function playPageFlipSfx(audio: HTMLAudioElement | null) {
  if (!audio) return;
  try {
    audio.currentTime = 0;
    void audio.play();
  } catch {
    // Audio optional — never block the flip
  }
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 88 48" fill="none" aria-hidden className="h-auto w-[120px]">
      <path
        d="M34 10.5L8.5 24.2 34 37.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33.5 24.2C48 22.5 62 21 82 20.2"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 88 48" fill="none" aria-hidden className="h-auto w-[120px]">
      <path
        d="M54 10.5L79.5 24.2 54 37.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M54.5 24.2C40 22.5 26 21 6 20.2"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ReportPages3Deck({
  page1,
  page2,
  showChrome = true,
  enablePageFlip = true,
}: {
  page1: ReactNode;
  page2: ReactNode;
  /** Side arrows + 1/2 indicator (/gouti/blueprint hides these). */
  showChrome?: boolean;
  /** Click flip + lift/tilt animation + page sound (/blueprint keeps this on). */
  enablePageFlip?: boolean;
}) {
  const [front, setFront] = useState<1 | 2>(1);
  /** Degrees for each sheet — front settles to 0° after SETTLE_MS */
  const [deg1, setDeg1] = useState(0);
  const [deg2, setDeg2] = useState(-2);
  const [lifting, setLifting] = useState(false);
  const pageSoundRef = useRef<HTMLAudioElement | null>(null);
  const audioPrimedRef = useRef(false);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const liftTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const primePageSound = useCallback(() => {
    const audio = pageSoundRef.current;
    if (!audio || audioPrimedRef.current) return;
    try {
      const prevVolume = audio.volume;
      audio.volume = 0;
      void audio
        .play()
        .then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.volume = prevVolume;
          audioPrimedRef.current = true;
        })
        .catch(() => {
          audio.volume = prevVolume;
        });
    } catch {
      // optional
    }
  }, []);

  const clearSettleTimer = useCallback(() => {
    if (settleTimerRef.current) {
      clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(PAGE_SOUND_SRC);
    audio.preload = "auto";
    pageSoundRef.current = audio;
    return () => {
      audio.pause();
      pageSoundRef.current = null;
      clearSettleTimer();
      if (liftTimerRef.current) clearTimeout(liftTimerRef.current);
    };
  }, [clearSettleTimer]);

  const flipTo = useCallback(
    (which: 1 | 2) => {
      if (!enablePageFlip) return;
      primePageSound();
      setFront((prev) => {
        if (prev === which) return prev;

        playPageFlipSfx(pageSoundRef.current);

        clearSettleTimer();
        if (liftTimerRef.current) clearTimeout(liftTimerRef.current);
        setLifting(true);
        liftTimerRef.current = setTimeout(() => {
          setLifting(false);
          liftTimerRef.current = null;
        }, LIFT_MS);

        // Peek pose first: page1 +2°, page2 -2° (same as before)
        setDeg1(2);
        setDeg2(-2);

        // After 5s, only the front page settles to 0°; under page stays tilted
        settleTimerRef.current = setTimeout(() => {
          if (which === 1) {
            setDeg1(0);
          } else {
            setDeg2(0);
          }
          settleTimerRef.current = null;
        }, SETTLE_MS);

        return which;
      });
    },
    [clearSettleTimer, enablePageFlip, primePageSound],
  );

  const toggle = useCallback(() => {
    flipTo(front === 1 ? 2 : 1);
  }, [flipTo, front]);

  const sheet = (which: 1 | 2, content: ReactNode) => {
    const isFront = front === which;
    const deg = which === 1 ? deg1 : deg2;
    const liftY = enablePageFlip && isFront && lifting ? -56 : 0;
    const canFlip = enablePageFlip;
    return (
      <div
        role={canFlip ? "button" : undefined}
        tabIndex={canFlip ? 0 : undefined}
        aria-label={
          !canFlip
            ? undefined
            : isFront
              ? `Page ${which} (on top). Click to flip to the other page.`
              : `Page ${which} (under). Click to bring to front.`
        }
        onPointerDown={canFlip ? primePageSound : undefined}
        onClick={
          canFlip
            ? () => {
                if (isFront) toggle();
                else flipTo(which);
              }
            : undefined
        }
        onKeyDown={
          canFlip
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (isFront) toggle();
                  else flipTo(which);
                }
              }
            : undefined
        }
        className={`absolute origin-center transition-[transform,box-shadow] duration-500 ease-out${canFlip ? " cursor-pointer" : ""}`}
        style={{
          left: STAGE_PAD_X,
          top: STAGE_PAD_TOP,
          width: CANVAS_W,
          height: CANVAS_H,
          zIndex: isFront ? 20 : 10,
          transform: `translateY(${liftY}px) rotate(${deg}deg)`,
          boxShadow: isFront
            ? "0 28px 60px rgba(0,0,0,0.18)"
            : "0 12px 28px rgba(0,0,0,0.1)",
        }}
      >
        {content}
      </div>
    );
  };

  const arrowTop = STAGE_PAD_TOP + CANVAS_H / 2;

  return (
    <div className="relative" style={{ width: DECK_STAGE_W, height: DECK_STAGE_H }}>
      {showChrome ? (
        <>
          <button
            type="button"
            onClick={() => flipTo(1)}
            aria-label="Previous blueprint page"
            className="absolute z-30 flex -translate-y-1/2 items-center justify-center text-[#072333] transition hover:scale-105 active:scale-95"
            style={{
              left: 40,
              top: arrowTop,
              width: 160,
              height: 120,
            }}
          >
            <ArrowLeftIcon />
          </button>

          <button
            type="button"
            onClick={() => flipTo(2)}
            aria-label="Next blueprint page"
            className="absolute z-30 flex -translate-y-1/2 items-center justify-center text-[#072333] transition hover:scale-105 active:scale-95"
            style={{
              right: 40,
              top: arrowTop,
              width: 160,
              height: 120,
            }}
          >
            <ArrowRightIcon />
          </button>
        </>
      ) : null}

      {front === 1 ? (
        <>
          {sheet(2, page2)}
          {sheet(1, page1)}
        </>
      ) : (
        <>
          {sheet(1, page1)}
          {sheet(2, page2)}
        </>
      )}

      {showChrome ? (
        <p
          className="absolute left-1/2 z-30 -translate-x-1/2 font-semibold tracking-[0.08em] text-[#8b93a5]"
          style={{
            bottom: 30,
            fontSize: 42,
          }}
          aria-live="polite"
        >
          {front} / 2
        </p>
      ) : null}
    </div>
  );
}
