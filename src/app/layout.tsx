import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Montserrat, Cormorant_Garamond } from "next/font/google";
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

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["italic"],
  variable: "--font-accent",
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
    name: "AAGAN Thakali And Restaurant",
    description:
      "Authentic Thakali cuisine in Dhangadhi, Kailali. Experience the rich flavors of Thakali and Sudurpaschimeli cuisine at our restaurant in the heart of Dhangadhi.",
    url: siteUrl,
    telephone: "+977-985-8426559",
    priceRange: "Rs 1–3,000",
    servesCuisine: ["Thakali", "Sudurpaschimeli", "Nepali", "Far-West Nepali"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Uttar Mukhe Marg",
      addressLocality: "Dhangadhi",
      addressRegion: "Sudurpashchim Province",
      postalCode: "10900",
      addressCountry: "NP",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        closes: "22:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "3.1",
      reviewCount: "42",
    },
    sameAs: [
      "https://www.facebook.com/p/Aagan-Thakali-Restaurant-61578802837180/",
      "https://www.tiktok.com/@aagan_thakali1?_r=1&_t=ZS-9CFfXgwZXEY",
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${montserrat.variable} ${cormorant.variable}`}
    >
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
