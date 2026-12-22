import Image from "next/image";
import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Dining" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Aagan Thakali home">
          <Image
            src="/aagan-logo.jpg"
            alt="AAGAN Thakali & Restaurant"
            width={40}
            height={40}
            className="brand-mark"
            style={{ objectFit: "cover", borderRadius: "50%" }}
          />
          <span className="brand-copy">
            <strong>AAGAN</strong>
            <span>THAKALI · DHANGADHI</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>
        <Link className="header-cta" href="/contact">
          Book Now <span aria-hidden="true">↗</span>
        </Link>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
            <Link href="/contact">Plan a visit ↗</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Link className="brand brand-footer" href="/" aria-label="Aagan Thakali home">
          <Image
            src="/aagan-logo.jpg"
            alt="AAGAN Thakali & Restaurant"
            width={40}
            height={40}
            className="brand-mark"
            style={{ objectFit: "cover", borderRadius: "50%" }}
          />
          <span className="brand-copy">
            <strong>AAGAN</strong>
            <span>THAKALI · DHANGADHI</span>
          </span>
        </Link>
        <div className="site-footer-grid">
          <div className="footer-brand-col">
            <p className="footer-tagline">Good food, shared well.</p>
            <p className="footer-desc">
              Authentic Thakali hospitality and Sudurpaschimeli flavors in the
              heart of Dhangadhi.
            </p>
          </div>
          <nav className="footer-links-col" aria-label="Footer navigation">
            <span className="footer-col-title">Explore</span>
            <Link href="/">Home</Link>
            <Link href="/about">Our story</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="footer-info-col">
            <span className="footer-col-title">Visit Us</span>
            <p>Uttar Mukhe Marg, Dhangadhi 10900</p>
            <a
              href="https://wa.me/9779858426559"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.78 14.12c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.13.08.74-.16 1.42z" />
              </svg>
              WhatsApp: 985-8426559
            </a>
            <a
              href="https://www.facebook.com/p/Aagan-Thakali-Restaurant-61578802837180/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.77l-.44 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12z" />
              </svg>
              Facebook
            </a>
            <a
              href="https://www.tiktok.com/@aagan_thakali1?_r=1&_t=ZS-9CFfXgwZXEY"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.24 8.24 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.22z" />
              </svg>
              TikTok
            </a>
          </div>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span className="copyright">© 2026 AAGAN Thakali And Restaurant · Dhangadhi, Kailali</span>
      </div>
    </footer>
  );
}
