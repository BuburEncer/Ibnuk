import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { siteDescription, siteOpenGraph } from "../lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
});

// On Vercel, Next.js resolves og:image URLs from the production domain, so no metadataBase.
export const metadata: Metadata = {
  title: { default: "Ibnu Qayyim", template: "%s | Ibnu Qayyim" },
  description: siteDescription,
  openGraph: siteOpenGraph,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={cormorant.className}>{children}</body>
    </html>
  );
}
