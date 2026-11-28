import Landing2HomePage from "@/components/gouti/landing2/Landing2HomePage";

export const revalidate = 60;

/** Live homepage — soft landing (promoted from /landing2). */
export default function HomePage() {
  return <Landing2HomePage />;
}