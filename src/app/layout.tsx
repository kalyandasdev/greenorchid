import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

// Nunito is a variable font, so every weight (200–1000) is available.
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Green Orchid — Luxury Hotel & Residences",
  description:
    "A new landmark of quiet luxury. Skyline suites in the heart of the city, signature dining and a rooftop spa. Reserve your stay at Green Orchid.",
  // Link previews (WhatsApp, Facebook, X...). The banner image is src/app/opengraph-image.jpg;
  // on Vercel, Next.js turns it into a full URL using the deployment's production domain.
  openGraph: {
    type: "website",
    siteName: "Green Orchid Hotel & Residences",
    title: "Green Orchid — Luxury Hotel in Hatigaon, Guwahati",
    description: "Skyline rooms, signature dining and a rooftop spa in the heart of Guwahati. Reserve your stay.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
