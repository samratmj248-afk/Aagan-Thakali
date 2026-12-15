import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Our Story in Dhangadhi",
  description:
    "Learn about Aagan Thakali in Dhangadhi, Kailali, and the distinct Thakali and Sudurpashchim food traditions that inspire its table.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <AnnouncementBar />
      <main className="public-page about-page">
        <section className="page-hero page-container">
          <div className="page-hero-copy">
            <p className="eyebrow"><span aria-hidden="true" /> OUR STORY · DHANGADHI</p>
            <h1>
              Rooted in tradition.
              <br />
              <em>At home in the West.</em>
            </h1>
            <p>
              Aagan Thakali is a place to share food and company in Dhangadhi,
              with respect for Thakali hospitality and the many food cultures
              of Sudurpashchim.
            </p>
          </div>
          <div
            className="page-hero-art about-art"
            role="img"
            aria-label="A table set for a shared meal"
          >
            <span>GATHER AROUND</span>
          </div>
        </section>

        <section className="about-intro content-container">
          <div className="section-kicker">01 <span>— A PLACE TO GATHER</span></div>
          <div className="about-intro-grid">
            <h2>
              Food connects
              <br />
              <em>people and place.</em>
            </h2>
            <div>
              <p>
                Thakali cuisine carries its own history and character. The
                western plains have their own traditions too, shaped by
                communities, ingredients, and seasons. Aagan’s setting in
                Dhangadhi gives us a reason to celebrate both—without treating
                them as one and the same.
              </p>
              <p>
                Our inspiration reaches from Kailali toward Mahendranagar in
                neighboring Kanchanpur, and across the wider Sudurpashchim
                region. The dishes and their availability can change, so ask
                about what is being served today.
              </p>
              <Link className="text-link" href="/menu">
                Explore the regional menu guide <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="about-values content-container">
          <div className="section-kicker">02 <span>— WHAT MATTERS</span></div>
          <div className="value-grid">
            <article className="value-card">
              <span>01</span>
              <h2>Hospitality first</h2>
              <p>A thoughtful welcome and a table that brings people together.</p>
            </article>
            <article className="value-card">
              <span>02</span>
              <h2>Respect the roots</h2>
              <p>Thakali and regional traditions deserve to be represented with care.</p>
            </article>
            <article className="value-card">
              <span>03</span>
              <h2>Keep it honest</h2>
              <p>We share regional inspiration clearly and confirm what is available today.</p>
            </article>
          </div>
        </section>

        <section className="page-cta">
          <div className="content-container page-cta-inner">
            <div>
              <p className="eyebrow eyebrow-light">AAGAN THAKALI · DHANGADHI</p>
              <h2>
                There’s room
                <br />
                <em>at the table.</em>
              </h2>
            </div>
            <Link className="button button-light" href="/contact">
              Find Aagan <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
