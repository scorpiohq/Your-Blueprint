import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const blogBricolage = {
  fontFamily: 'var(--font-bricolage), "Bricolage Grotesque", sans-serif',
} as const;

/** Serif display — EB Garamond (replaces Apple Garamond on blog chrome + post titles). */
export const blogGaramond = {
  fontFamily:
    'var(--font-garamond), "EB Garamond", Georgia, "Times New Roman", serif',
  fontFeatureSettings: "normal",
  fontVariant: "normal",
} as const;

export const blogDmSans = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
} as const;

export function BlogShell({
  children,
  wide = false,
  canvas = "paper",
  header,
  footer,
}: {
  children: ReactNode;
  wide?: boolean;
  /** `white` matches the policies page. `paper` is the essay canvas. */
  canvas?: "paper" | "white";
  /** Pass a node to replace the default header, or `null` to omit it. */
  header?: ReactNode | null;
  /** Pass a node to replace the default footer, or `null` to omit it. */
  footer?: ReactNode | null;
}) {
  return (
    <div
      className={`blog-shell flex min-h-full flex-col ${canvas === "white" ? "bg-[#fefefe]" : "bg-[#f4f7f4]"}`}
    >
      {header === undefined ? <Header surface="soft" /> : header}
      <main
        className={`flex-1 py-12 sm:py-16 ${wide ? "px-6 sm:px-10 lg:px-16" : "px-6 sm:px-8"}`}
      >
        <div
          className={`mx-auto w-full ${wide ? "max-w-6xl" : "max-w-3xl"}`}
        >
          {children}
        </div>
      </main>
      {footer === undefined ? <Footer surface="soft" /> : footer}
    </div>
  );
}
