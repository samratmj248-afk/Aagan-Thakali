import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from AAGAN Thakali And Restaurant in Dhangadhi—our authentic Thakali khana, dining room, and hospitality.",
  alternates: { canonical: "/gallery" },
};

const galleryItems = [
  {
    src: "/gallery/gallery-2.jpg",
    alt: "Authentic Thakali Khana platter served at Aagan Thakali",
    caption: "Signature Thakali Khana",
  },
  {
    src: "/gallery/gallery-3.jpg",
    alt: "Guests dining together at Aagan Thakali & Restaurant",
    caption: "Warm Courtyard & Dining",
  },
  {
    src: "/gallery/gallery-1.jpg",
    alt: "Aagan Thakali & Restaurant entrance in Dhangadhi",
    caption: "Our Dhangadhi Welcome",
  },
];

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <main className="public-page">
        <section className="menu-page-hero content-container">
          <p className="eyebrow">
            <span aria-hidden="true" /> AAGAN THAKALI · DHANGADHI
          </p>
          <h1>
            Moments &amp; <em>flavors.</em>
          </h1>
          <p className="menu-page-intro">
            A glimpse inside our kitchen, dining room, and the authentic Thakali
            hospitality we share every day.
          </p>
        </section>

        <section className="content-container" style={{ paddingBottom: "84px" }} aria-label="Restaurant photo gallery">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {galleryItems.map((item) => (
              <figure
                key={item.src}
                style={{
                  margin: 0,
                  background: "var(--paper)",
                  border: "1px solid var(--line)",
                  borderRadius: "14px",
                  overflow: "hidden",
                  boxShadow: "0 12px 28px rgba(24, 66, 31, 0.08)",
                }}
              >
                <div style={{ position: "relative", height: "280px" }}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <figcaption
                  style={{
                    padding: "14px 18px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    color: "var(--ink)",
                  }}
                >
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
