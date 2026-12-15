import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Montserrat } from "next/font/google";
import { siteIsIndexable, siteUrl } from "@/lib/site";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aagan Thakali | Thakali Restaurant in Dhangadhi, Kailali",
    template: "%s | Aagan Thakali",
  },
  description:
    "Aagan Thakali is a warm gathering place in Dhangadhi, Kailali, celebrating Thakali hospitality and Far-West flavors inspired by Mahendranagar and Sudurpashchim.",
  applicationName: "Aagan Thakali",
  keywords: [
    "Aagan Thakali",
    "Thakali restaurant in Dhangadhi",
    "restaurant in Dhangadhi Kailali",
    "Far-West Nepal food",
    "Mahendranagar food",
    "Sudurpashchim restaurant",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NP",
    siteName: "Aagan Thakali",
    title: "Aagan Thakali | A taste of the Far West",
    description:
      "Gather around the table at Aagan Thakali in Dhangadhi, Kailali.",
    url: siteUrl,
    images: [{ url: "/icon.svg", width: 512, height: 512, alt: "Aagan Thakali" }],
  },
  twitter: {
    card: "summary",
    title: "Aagan Thakali | Thakali Restaurant in Dhangadhi",
    description:
      "A warm gathering place for Thakali hospitality and Far-West flavors in Dhangadhi, Kailali.",
    images: ["/icon.svg"],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  robots: { index: siteIsIndexable, follow: siteIsIndexable },
};

export const viewport: Viewport = {
  themeColor: "#4a2835",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Aagan Thakali",
    description:
      "A warm gathering place in Dhangadhi, Kailali, celebrating Thakali hospitality and Far-West flavors inspired by Mahendranagar and Sudurpashchim.",
    url: siteUrl,
    servesCuisine: ["Thakali", "Nepali", "Far-West Nepali"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhangadhi",
      addressRegion: "Kailali, Sudurpashchim",
      addressCountry: "NP",
    },
  };

  return (
    <html lang="en" className={`${playfairDisplay.variable} ${montserrat.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
