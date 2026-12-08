import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteDescription =
  "Personal portfolio of Hoàng Đức Chí, a first-year International Economics student at Foreign Trade University (FTU), Hanoi, focusing on international business, market research, foundational data analysis, and organizational operations.";

export const metadata: Metadata = {
  title: "Hoàng Đức Chí | Personal Portfolio",
  description: siteDescription,
  keywords: [
    "Hoàng Đức Chí",
    "International Economics",
    "Foreign Trade University",
    "FTU",
    "Market Research",
    "Data Analysis",
    "Personal Portfolio",
  ],
  authors: [{ name: "Hoàng Đức Chí" }],
  openGraph: {
    title: "Hoàng Đức Chí | Personal Portfolio",
    description: siteDescription,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Hoàng Đức Chí | Personal Portfolio",
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
