const FRONT = {
  src: "/blueprint.webp",
  alt: "Sample Personalized Creator Blueprint",
} as const;

const BACK = {
  /* Same asset until a dedicated page-2 export is added — stacked for depth */
  src: "/blueprint.webp",
} as const;

/**
 * Static blueprint stack — back sheet + front sheet (no arrows or page flip).
 */
export default function Landing2BlueprintPager({
  className = "",
}: {
  className?: string;
} = {}) {
  return (
    <div
      className={`l2-flow__blueprint-wrap${className ? ` ${className}` : ""}`}
    >
      <div className="l2-flow__blueprint-stack">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BACK.src}
          alt=""
          width={2356}
          height={3525}
          className="l2-flow__blueprint l2-flow__blueprint--back"
          aria-hidden
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={FRONT.src}
          alt={FRONT.alt}
          width={2356}
          height={3525}
          className="l2-flow__blueprint l2-flow__blueprint--front"
        />
      </div>
    </div>
  );
}