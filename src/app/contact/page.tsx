import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/announcement-bar";
import { PushOptIn } from "@/components/push-opt-in";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Visit in Dhangadhi, Kailali",
  description:
    "Find Aagan Thakali in Dhangadhi, Kailali. View map directions and check the latest visit information before you come.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <AnnouncementBar />
      <main className="public-page contact-page">
        <section className="contact-hero content-container">
          <div>
            <p className="eyebrow"><span aria-hidden="true" /> COME ON IN</p>
            <h1>
              Find your way
              <br />
              <em>to Aagan.</em>
            </h1>
            <p className="contact-intro">
              Aagan Thakali is in Dhangadhi, Kailali, in Nepal’s Sudurpashchim
              Province. Use the map search to plan your route.
            </p>
          </div>
          <div className="contact-location-card">
            <span className="location-pin" aria-hidden="true">⌖</span>
            <span className="detail-label">OUR CITY</span>
            <h2>Dhangadhi</h2>
            <p>Kailali · Sudurpashchim Province · Nepal</p>
            <a
              className="button button-primary"
              href="https://www.google.com/maps/search/?api=1&query=Aagan+Thakali+Dhangadhi+Kailali"
              rel="noreferrer"
              target="_blank"
            >
              Open map search <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="contact-details content-container">
          <div className="contact-detail-block">
            <span className="detail-label">BEFORE YOU VISIT</span>
            <h2>Check the latest details.</h2>
            <p>
              The exact street address, phone number, and opening hours have not
              yet been confirmed for publication. Please verify directions and
              availability before making a special trip.
            </p>
            <Link className="text-link" href="/menu">
              Browse the regional food guide <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="contact-update-card">
            <span className="updates-icon" aria-hidden="true">✳</span>
            <h2>Get Aagan updates</h2>
            <p>Opt in for occasional announcements from the restaurant.</p>
            <PushOptIn />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
