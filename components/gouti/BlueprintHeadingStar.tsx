/** Inline star for blueprint headings — draws in PDF (unlike ✰ in Inter). */
export default function BlueprintHeadingStar({
  className = "mr-[0.2em] inline-block h-[0.82em] w-[0.82em] shrink-0 align-[-0.06em]",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      {/* 6-point heavy asterisk, close to ✰ */}
      <path d="M12 1.2c.55 0 1 .45 1 1v6.05l5.24-3.03a1 1 0 0 1 1.37.37 1 1 0 0 1-.37 1.37L14 11l5.24 3.03a1 1 0 1 1-1 1.73L13 12.73V18.8a1 1 0 1 1-2 0v-6.07l-5.24 3.03a1 1 0 1 1-1-1.73L10 11 4.76 7.96a1 1 0 0 1-.37-1.37 1 1 0 0 1 1.37-.37L11 8.25V2.2c0-.55.45-1 1-1Z" />
    </svg>
  );
}
