import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/announcement-bar";
import { MenuExplorer } from "@/components/menu-explorer";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Regional Food Guide in Dhangadhi",
  description:
    "Explore Thakali, Far-West hill, and western Terai food traditions in Aagan Thakali’s regional menu guide for Dhangadhi, Kailali.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <SiteHeader />
      <AnnouncementBar />
      <main className="public-page menu-page">
        <section className="menu-page-hero content-container">
          <p className="eyebrow"><span aria-hidden="true" /> AAGAN THAKALI · DHANGADHI</p>
          <h1>
            Explore
            <br />
            <em>our menu.</em>
          </h1>
          <p className="menu-page-intro">
            Authentic Thakali khana, local chicken &amp; mutton specials,
            tandoori dishes, momos, and refreshing drinks.
          </p>
        </section>
        <section className="menu-listing content-container" aria-label="Regional dishes">
          <MenuExplorer />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
