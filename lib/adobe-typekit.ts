/** Adobe Fonts kit — https://use.typekit.net/vmi1drl.css */
export const TYPEKIT_KIT_HREF = "https://use.typekit.net/vmi1drl.css" as const;

/**
 * Ivy Presto Display (full family loaded by the kit).
 * Weights: 100, 300, 400, 600, 700 (+ italics). Adobe class: `tk-ivypresto-display`.
 */
export const IVY_PRESTO_DISPLAY_FAMILY =
  '"ivypresto-display", "Ivy Presto Display", Georgia, serif' as const;

/** Prefer {@link DISPLAY_SERIF_FAMILY} so Instrument remains fallback if the kit expires. */
export const ivyPrestoDisplayStyle = {
  fontFamily: "var(--font-display-serif)",
} as const;