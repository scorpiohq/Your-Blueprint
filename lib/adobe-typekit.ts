/**
 * Display serif is self-hosted Instrument Serif (`--font-garamond` / `--font-display-serif`).
 * Adobe Typekit (Ivy Presto) was removed so the homepage does not depend on
 * use.typekit.net (content blockers + slow LCP).
 */

export const IVY_PRESTO_DISPLAY_FAMILY =
  'var(--font-display-serif), Georgia, serif' as const;

export const ivyPrestoDisplayStyle = {
  fontFamily: "var(--font-display-serif)",
} as const;
