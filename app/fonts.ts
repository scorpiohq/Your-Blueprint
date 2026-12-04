import localFont from "next/font/local";

/** All site fonts are local so Vercel builds never depend on Google Fonts network. */

export const geistSans = localFont({
  src: "../public/Fonts/Geist/Geist-Variable.ttf",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

export const geistMono = localFont({
  src: "../public/Fonts/Geist/GeistMono-Variable.ttf",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const bebasNeue = localFont({
  src: "../public/Fonts/Bebas_Neue/BebasNeue-Regular.ttf",
  variable: "--font-hero",
  weight: "400",
  display: "swap",
});

export const inter = localFont({
  src: "../public/Fonts/Inter/Inter-Variable.ttf",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const interBlack = localFont({
  src: "../public/Fonts/Inter/Inter-Variable.ttf",
  variable: "--font-inter-black",
  weight: "900",
  display: "swap",
});

export const roboto = localFont({
  src: [
    {
      path: "../public/Fonts/Roboto/Roboto-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/Fonts/Roboto/Roboto-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/Fonts/Roboto/Roboto-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/Fonts/Roboto/Roboto-Medium.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-roboto",
  display: "swap",
});

export const displaySerif = localFont({
  src: [
    {
      path: "../public/Fonts/Instrument_Serif/InstrumentSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/Fonts/Instrument_Serif/InstrumentSerif-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-garamond",
  display: "swap",
});
