import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our story" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Aagan Thakali home">
          <span className="brand-mark" aria-hidden="true">A</span>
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
          Plan a visit <span aria-hidden="true">↗</span>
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
          <span className="brand-mark" aria-hidden="true">A</span>
          <span className="brand-copy">
            <strong>AAGAN</strong>
            <span>THAKALI · DHANGADHI</span>
          </span>
        </Link>
        <p>Good food, shared well.<br /><span>Dhangadhi, Kailali · Nepal</span></p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/about">Our story</Link>
          <Link href="/menu">Menu</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/admin">Admin</Link>
        </nav>
        <span className="copyright">© Aagan Thakali</span>
      </div>
    </footer>
  );
}
