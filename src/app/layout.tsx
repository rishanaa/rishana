import "./globals.css";
import { pageMetadata } from "./site";

export const metadata = pageMetadata(
  "/",
  "Rishana A M | UI/UX Designer & Frontend Developer",
  "Rishana A M designs responsive websites, e-commerce experiences, and mobile app interfaces in Figma and builds frontends for teams in the UAE.",
);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="stylesheet" href="/assets/fonts.css" /></head><body>{children}</body></html>;
}

