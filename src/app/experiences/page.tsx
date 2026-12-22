import type { Metadata } from "next";
import Link from "next/link";
import { GuestReviews } from "@/components/guest-reviews";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Discover the Aagan (आँगन) dining experience in Dhangadhi—authentic Thakali hospitality, family gatherings, and Sudurpaschimeli flavors.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <>
      <SiteHeader />
      <main className="public-page">
        <section className="menu-page-hero content-container">
          <p className="eyebrow">
            <span aria-hidden="true" /> आँगन · THE COURTYARD IN FRONT OF YOU
          </p>
          <h1>
            Everything warm,
            <br />
            <em>right in front of you.</em>
          </h1>
          <p className="menu-page-intro">
            In Nepali, <strong>Aagan (आँगन)</strong> is the open courtyard at
            the front of the home—where guests are welcomed first, stories are
            shared, and freshly cooked Thakali meals are served openly at your
            table.
          </p>
        </section>

        <section className="aagan-meaning-section content-container" aria-label="Dining experiences">
          <div className="aagan-meaning-card">
            <p className="eyebrow">
              <span aria-hidden="true" /> AAGAN THAKALI · DHANGADHI
            </p>
            <h2>
              Gatherings, flavors &amp; <em>hospitality.</em>
            </h2>
            <p>
              From traditional Thakali Khana sets and slow-cooked Local Chicken
              &amp; Mutton specials to evening snacks, momos, and warm tea—every
              detail is crafted for unhurried dining with family and friends.
            </p>
            <div style={{ marginTop: "24px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <Link className="button button-primary" href="/menu">
                Explore Dining Menu <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button" href="/contact" style={{ background: "#ffffff", color: "var(--forest-deep)" }}>
                Book a Table <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <GuestReviews />
      </main>
      <SiteFooter />
    </>
  );
}
