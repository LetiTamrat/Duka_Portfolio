import type { Metadata } from "next";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Providers } from "@/components/site/Providers";
import { inter, rumelaz } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Duka | We're different, you should be too.",
    template: "%s | Duka",
  },
  description:
    "Duka is a strategy-led branding and digital agency. Strategy-led. Built to last.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${rumelaz.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
