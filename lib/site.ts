import type { Metadata } from "next";

// Pages that set openGraph replace the layout's whole object, so they spread this base.
export const siteDescription = "Ibnu Qayyim, Software & AI/ML Engineer in Palembang, Indonesia.";

export const siteOpenGraph = {
  type: "website",
  siteName: "Ibnu Qayyim",
  title: "Ibnu Qayyim",
  description: siteDescription,
  images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
} satisfies Metadata["openGraph"];
