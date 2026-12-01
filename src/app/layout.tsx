import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rishana — Designer & Developer",
  description: "Rishana — UI/UX designer and frontend developer. Thoughtful digital experiences where creativity meets purpose.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="stylesheet" href="/assets/fonts.css" /></head><body>{children}</body></html>;
}

