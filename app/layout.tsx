import type { Metadata } from "next";
import localFont from "next/font/local";
import { Bebas_Neue, Geist, Geist_Mono, Inter, Roboto } from "next/font/google";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import UmamiAnalytics from "@/components/UmamiAnalytics";
import HashScroll from "@/components/HashScroll";
import SiteJsonLd from "@/components/SiteJsonLd";
import UtmCapture from "@/components/UtmCapture";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-hero",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const interBlack = Inter({
  variable: "--font-inter-black",
  subsets: ["latin"],
  display: "swap",
  weight: "900",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "500"],
});

const dmSans = localFont({
  src: "../public/Fonts/DM_Sans/DMSans-Variable.ttf",
  variable: "--font-dm-sans",
  weight: "100 1000",
  display: "swap",
});

/** SIL OFL — commercial serif (replaces Apple Garamond sitewide). */
const garamond = localFont({
  src: [
    {
      path: "../public/Fonts/EB_Garamond/EBGaramond-VariableFont_wght.ttf",
      weight: "100 1000",
      style: "normal",
    },
    {
      path: "../public/Fonts/EB_Garamond/EBGaramond-Italic-VariableFont_wght.ttf",
      weight: "100 1000",
      style: "italic",
    },
  ],
  variable: "--font-garamond",
  display: "swap",
});

const bethanyElingston = localFont({
  src: "../public/Fonts/Bethany Elingston.otf",
  variable: "--font-bethany",
  display: "swap",
});

const azoSansUber = localFont({
  src: "../public/Fonts/fonnts.com-Azo_Sans_Uber_Regular.otf",
  variable: "--font-azo-uber",
  weight: "400",
  display: "swap",
});

const moonGet = localFont({
  src: "../public/Fonts/moon_get/moon_get-Heavy.otf",
  variable: "--font-moon-get",
  weight: "900",
  display: "swap",
});

const cocogooseProBold = localFont({
  src: "../public/Fonts/cocogoose/Cocogoose-Pro-Bold-trial.ttf",
  variable: "--font-cocogoose",
  weight: "700",
  display: "swap",
});

const authorBold = localFont({
  src: "../public/Fonts/Author_Fonts/OTF/Author-Bold.otf",
  variable: "--font-author",
  weight: "700",
  display: "swap",
});

const bricolageGrotesque = localFont({
  src: [
    {
      path: "../public/Fonts/Bricolage_Grotesque/BricolageGrotesque-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/Fonts/Bricolage_Grotesque/BricolageGrotesque-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/Fonts/Bricolage_Grotesque/BricolageGrotesque-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/Fonts/Bricolage_Grotesque/BricolageGrotesque_72pt-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/Fonts/Bricolage_Grotesque/BricolageGrotesque_72pt-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-bricolage",
  display: "swap",
});

const playpenSansDeva = localFont({
  src: [
    {
      path: "../public/Fonts/Playpen_Sans_Deva/static/PlaypenSansDeva-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/Fonts/Playpen_Sans_Deva/static/PlaypenSansDeva-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/Fonts/Playpen_Sans_Deva/static/PlaypenSansDeva-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/Fonts/Playpen_Sans_Deva/static/PlaypenSansDeva-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/Fonts/Playpen_Sans_Deva/static/PlaypenSansDeva-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-playpen",
  display: "swap",
});

const goldyBurst = localFont({
  src: "../public/Fonts/Goldy Burst.ttf",
  variable: "--font-goldy",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL?.startsWith("http")
      ? process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "")
      : "https://your-blueprint.com",
  ),
  title: {
    default: "Your Blueprint - Know Exactly Where to Start on Social Media",
    template: "%s | Your Blueprint",
  },
  description:
    "Stuck on where to Start on Social Media? Answer 18 questions and get a Personalized Creator Blueprint - your exact starting point, built for you.",
  applicationName: "Your Blueprint",
  icons: {
    icon: [
      { url: "/favicon-32.png?v=4", sizes: "32x32", type: "image/png" },
      { url: "/favicon.96.png?v=4", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192.png?v=5", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=4", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://your-blueprint.com",
    siteName: "Your Blueprint",
    title: "Your Blueprint - Know Exactly Where to Start on Social Media",
    description:
      "Stuck on where to Start on Social Media? Answer 18 questions and get a Personalized Creator Blueprint - your exact starting point, built for you.",
    images: [
      {
        url: "https://your-blueprint.com/og-image.png?v=2",
        width: 1230,
        height: 630,
        alt: "Your Blueprint",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Blueprint - Know Exactly Where to Start on Social Media",
    description:
      "Stuck on where to Start on Social Media? Answer 18 questions and get a Personalized Creator Blueprint - your exact starting point, built for you.",
    images: ["https://your-blueprint.com/og-image.png?v=2"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${interBlack.variable} ${bebasNeue.variable} ${roboto.variable} ${dmSans.variable} ${garamond.variable} ${bethanyElingston.variable} ${azoSansUber.variable} ${moonGet.variable} ${cocogooseProBold.variable} ${authorBold.variable} ${bricolageGrotesque.variable} ${playpenSansDeva.variable} ${goldyBurst.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteJsonLd />
        <GoogleAnalytics />
        <UmamiAnalytics />
        <UtmCapture />
        <HashScroll />
        {children}
      </body>
    </html>
  );
}
