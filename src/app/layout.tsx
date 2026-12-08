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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
