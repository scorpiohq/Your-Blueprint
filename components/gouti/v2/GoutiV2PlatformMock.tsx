"use client";

import { useEffect, useState } from "react";

const OPTIONS = [
  "Instagram",
  "YouTube",
  "TikTok",
  "Threads / X",
  "Not sure yet",
] as const;

const SELECTED = 1; // YouTube

/**
 * Same tilted mock frame as the other steps — platform question filled in
 * (was empty/blurred bars before).
 */
export default function GoutiV2PlatformMock() {
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    let clickTimeout: number | undefined;
    const id = window.setInterval(() => {
      setClicking(true);
      clickTimeout = window.setTimeout(() => setClicking(false), 160);
    }, 1600);
    return () => {
      window.clearInterval(id);
      if (clickTimeout) window.clearTimeout(clickTimeout);
    };
  }, []);

  return (
    <div className="gouti-v2-canvas__mock gouti-v2-canvas__mock--platform" aria-hidden>
      <div className="gouti-v2-canvas__mock-bar">
        <span />
        <span />
        <span />
      </div>
      <p className="gouti-v2-canvas__mock-label">14 / 18</p>
      <p className="gouti-v2-canvas__mock-q">
        Which platform do you want to start on?
      </p>
      <ul className="gouti-v2-canvas__mock-opts-list">
        {OPTIONS.map((label, index) => {
          const selected = index === SELECTED;
          return (
            <li
              key={label}
              className={`gouti-v2-canvas__mock-opt${selected ? " is-selected" : ""}`}
            >
              <span className="gouti-v2-canvas__mock-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{label}</span>
              {selected ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className={`gouti-v2-canvas__mock-cursor${clicking ? " is-clicking" : ""}`}
                  src="/hand-pointer-cursor.png"
                  alt=""
                  width={22}
                  height={22}
                  draggable={false}
                />
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="gouti-v2-canvas__mock-btn">OK</div>
    </div>
  );
}
