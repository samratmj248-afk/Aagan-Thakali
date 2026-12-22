import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/announcement-bar";
import { GuestReviews } from "@/components/guest-reviews";
import { PushOptIn } from "@/components/push-opt-in";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: {
    absolute: "Aagan Thakali | Thakali Restaurant in Dhangadhi, Kailali",
  },
  description:
    "Discover Aagan Thakali in Dhangadhi, Kailali: Thakali hospitality with a special nod to Mahendranagar and the food traditions of Sudurpashchim.",
  alternates: { canonical: "/" },
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Aagan Thakali",
  description:
    "A Thakali restaurant in Dhangadhi, Kailali, celebrating Thakali hospitality and regional food traditions.",
  servesCuisine: ["Thakali", "Nepalese", "Far-Western Nepalese"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhangadhi",
    addressRegion: "Kailali",
    addressCountry: "NP",
  },
};

const highlights = [
  {
    number: "01",
    title: "Thakali table",
    description:
      "A food tradition known for balanced, generous meals and the pleasure of sharing.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
    label: "THAKALI ROOTS",
  },
  {
    number: "02",
    title: "Far-West flavors",
    description:
      "Regional dishes from the hills and plains of Sudurpashchim, explored with care.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    label: "REGIONAL INSPIRATION",
  },
  {
    number: "03",
    title: "A place to gather",
    description:
      "An easy welcome in Dhangadhi for everyday meals, family visits, and good company.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
    label: "MADE FOR SHARING",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      <SiteHeader />
      <AnnouncementBar />
      <main className="home-page">
        <section className="home-hero page-container">
          <div className="home-hero-copy">
            <p className="eyebrow">
              <span aria-hidden="true" />
              आँगन · DHANGADHI, SUDURPASHCHIM
            </p>
            <h1>
              A courtyard <span>table,</span>
              <br />
              warm from <em>our kitchen.</em>
            </h1>
            <p className="hero-description">
              In Nepali, <em>aagan</em> is the open courtyard where family and
              neighbors gather first. At Aagan Thakali in Dhangadhi, we bring
              that same unhurried warmth to every Thakali khana and
              Sudurpaschimeli dish.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/menu">
                Explore the menu <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/contact">
                Book a table <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="hero-location">
              <span className="location-dot" aria-hidden="true" />
              <span>Uttar Mukhe Marg, Dhangadhi · Sudurpashchim Province</span>
            </div>
          </div>
          <div
            className="home-hero-image"
            role="img"
            aria-label="AAGAN Thakali & Restaurant storefront in Dhangadhi"
          >
            <div className="hero-image-overlay" />
            <div className="hero-image-badge">
              <span>स्वाद</span>
              <small>A TASTE OF THE WEST</small>
            </div>
            <div className="hero-image-caption">
              <span>AAGAN THAKALI</span>
              <span>DHANGADHI · NEPAL</span>
            </div>
          </div>
        </section>

        <section className="home-ribbon" aria-label="Restaurant highlights">
          <span>THAKALI ROOTS</span>
          <i aria-hidden="true">✳</i>
          <span>FAR-WEST HEART</span>
          <i aria-hidden="true">✳</i>
          <span>DHANGADHI, KAILALI</span>
          <i aria-hidden="true">✳</i>
          <span>COME AS YOU ARE</span>
        </section>

        <section className="intro-section content-container">
          <div className="section-kicker">01 <span>— THE AAGAN FEELING</span></div>
          <div className="intro-grid">
            <div>
              <p className="eyebrow">A TABLE WITH A SENSE OF PLACE</p>
              <h2>
                Good food.
                <br />
                <em>Good company.</em>
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                From the Thakali table to the kitchens of western Nepal, every
                food tradition has its own character. Aagan brings those stories
                together in Dhangadhi, with a warm welcome and room for everyone.
              </p>
              <Link className="text-link" href="/about">
                Get to know Aagan <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="intro-photo" role="img" aria-label="A welcoming restaurant dining room">
            <span>MAKE YOURSELF AT HOME</span>
          </div>
        </section>

        <section className="highlights-section">
          <div className="content-container">
            <div className="section-kicker">02 <span>— FROM OUR TABLE</span></div>
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">A LITTLE OF WHAT MAKES A MEAL</p>
                <h2>
                  Come for the food.
                  <br />
                  <em>Stay for the feeling.</em>
                </h2>
              </div>
              <Link className="text-link" href="/menu">
                Browse regional dishes <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="highlight-grid">
              {highlights.map((item) => (
                <article className="highlight-card" key={item.number}>
                  <div
                    className="highlight-image"
                    role="img"
                    aria-label={`${item.title}, a restaurant dining scene`}
                    style={{ backgroundImage: `url("${item.image}")` }}
                  >
                    <span className="highlight-label">{item.label}</span>
                    <span className="highlight-number">{item.number}</span>
                  </div>
                  <div className="highlight-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="menu-disclaimer">
              Regional dishes are featured as inspiration; Aagan’s current
              menu and availability are to be confirmed.
            </p>
          </div>
        </section>

        <section className="region-section">
          <div className="region-image" role="img" aria-label="A meal inspired by the Far-West of Nepal" />
          <div className="region-copy">
            <div className="section-kicker section-kicker-light">
              03 <span>— A REGIONAL CONNECTION</span>
            </div>
            <p className="eyebrow eyebrow-light">FROM MAHENDRANAGAR TO DHANGADHI</p>
            <h2>
              Many places.
              <br />
              <em>Many food stories.</em>
            </h2>
            <p className="region-description">
              Mahendranagar and Dhangadhi are neighbors in the western Terai,
              each connected to the wider food traditions of Sudurpashchim.
              We celebrate that regional variety without losing sight of what
              makes each dish—and each community—distinct.
            </p>
            <Link className="button button-light" href="/about">
              Explore our inspiration <span aria-hidden="true">↗</span>
            </Link>
            <span className="region-mark">SUDURPASCHIM · NEPAL</span>
          </div>
        </section>

        <section className="home-visit content-container">
          <div className="home-visit-copy">
            <p className="eyebrow">YOUR TABLE IS WAITING</p>
            <h2>
              Find your way
              <br />
              <em>to Aagan.</em>
            </h2>
            <p>
              We’re in Dhangadhi, Kailali. Check the contact page for directions
              and the latest visit information.
            </p>
            <Link className="button button-primary" href="/contact">
              Visit Aagan <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="updates-card">
            <span className="updates-icon" aria-hidden="true">✳</span>
            <div>
              <h3>Something new at Aagan?</h3>
              <p>Opt in for occasional restaurant announcements.</p>
              <PushOptIn />
            </div>
          </div>
        </section>
        <section id="aagan-meaning" className="aagan-meaning-section content-container" aria-label="The meaning of Aagan">
          <div className="aagan-meaning-card">
            <p className="eyebrow">
              <span aria-hidden="true" /> आँगन · THE COURTYARD IN FRONT OF YOU
            </p>
            <h2>
              Everything warm, <em>right in front of you.</em>
            </h2>
            <p>
              In Nepali, <strong>Aagan (आँगन)</strong> is the open courtyard at
              the front of the home—where guests are welcomed first, families
              gather, and freshly cooked Thakali meals are shared openly at your
              table.
            </p>
          </div>
        </section>
        <GuestReviews />
      </main>
      <SiteFooter />
    </>
  );
}
