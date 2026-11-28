import type { Metadata } from "next";
import "@/app/landing/landing-soft.css";
import "@/app/landing2-flow.css";
import "./form.css";

export const metadata: Metadata = {
  title: "Build your Blueprint | Your Blueprint",
  description: "Answer a few honest questions — we’ll build your Personalized Creator Blueprint.",
};

export default function FormLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}