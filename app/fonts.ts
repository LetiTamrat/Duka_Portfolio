import { Inter } from "next/font/google";
import localFont from "next/font/local";

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const rumelaz = localFont({
  src: [
    {
      path: "./fonts/RumelazGekinsa-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/RumelazGekinsa-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-rumelaz",
});
