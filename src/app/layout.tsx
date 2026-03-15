import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elchinworks.ca"),
  title: {
    default: "ElchinWorks | Home Repairs & Renovations in Canada",
    template: "%s | ElchinWorks",
  },
  description:
    "ElchinWorks provides professional home repairs, handyman services, and renovations across the Greater Toronto Area. Reliable workmanship, clear estimates, and quality results.",
  keywords: [
    "home repairs",
    "handyman",
    "renovations",
    "Toronto",
    "GTA",
    "drywall",
    "painting",
    "flooring",
    "bathroom renovation",
    "home improvement",
    "Canada",
  ],
  authors: [{ name: "ElchinWorks" }],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://elchinworks.ca",
    siteName: "ElchinWorks",
    title: "ElchinWorks | Home Repairs & Renovations in Canada",
    description:
      "Professional home repairs, handyman services, and renovations across the Greater Toronto Area.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ElchinWorks | Home Repairs & Renovations in Canada",
    description:
      "Professional home repairs and renovations across the Greater Toronto Area.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={geistSans.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
