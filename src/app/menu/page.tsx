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
          <p className="eyebrow"><span aria-hidden="true" /> A TASTE OF SUDURPASCHIM</p>
          <h1>
            A region full
            <br />
            of <em>food stories.</em>
          </h1>
          <p className="menu-page-intro">
            From Thakali meals to Tharu dishes of the western plains, explore
            flavors and food traditions connected to western Nepal.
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
