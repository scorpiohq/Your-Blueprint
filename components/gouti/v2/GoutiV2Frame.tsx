import type { ReactNode } from "react";

/**
 * Clay-style dotted canvas overlapping the hero (warm band + soft exits).
 * Drop section content inside `.gouti-v2-frame__card`.
 */
export default function GoutiV2Frame({ children }: { children?: ReactNode }) {
  return (
    <section className="gouti-v2-frame" aria-label="Content">
      <div className="gouti-v2-frame__card">{children}</div>
    </section>
  );
}
