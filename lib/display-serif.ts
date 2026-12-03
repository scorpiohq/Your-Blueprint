/** Sitewide display serif — Ivy Presto first, Instrument Serif fallback (`app/globals.css`). */
export const DISPLAY_SERIF_FAMILY = "var(--font-display-serif)" as const;

export const displaySerifStyle = {
  fontFamily: DISPLAY_SERIF_FAMILY,
  fontFeatureSettings: "normal",
  fontVariant: "normal",
} as const;