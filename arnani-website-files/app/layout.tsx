import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://arnani.co.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ARNANI | Luxury Real Estate & Landmark Development",
    template: "%s | ARNANI"
  },
  description:
    "ARNANI is a premium real estate and development brand building landmarks, creating legacies, and collecting customer interest for residential, commercial, and investment opportunities.",
  keywords: [
    "ARNANI",
    "luxury real estate",
    "real estate development",
    "Surat real estate",
    "premium homes",
    "commercial property",
    "real estate investment"
  ],
  authors: [{ name: "ARNANI" }],
  creator: "ARNANI",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "ARNANI | Building Landmarks. Creating Legacies.",
    description:
      "Premium residential, commercial, and investment-led development with a legacy of trust, quality, and timely delivery.",
    siteName: "ARNANI",
    images: [
      {
        url: "/assets/hero-residence.webp",
        width: 1800,
        height: 1050,
        alt: "Premium ARNANI real estate development"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "ARNANI | Building Landmarks. Creating Legacies.",
    description:
      "Register your interest in premium residential, commercial, and investment opportunities.",
    images: ["/assets/hero-residence.webp"]
  },
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#B98524"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
