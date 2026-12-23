import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { BRAND_ASSETS, CONTACT_EMAIL, SITE_NAME, WHATSAPP_URL } from "@/lib/site-content";
import { SocialIconRow, SocialList } from "@/components/social-links";

function BrandMark({ surface }: { surface: "light" | "dark" }) {
  const logoSrc = surface === "dark" ? BRAND_ASSETS.logoOnDark : BRAND_ASSETS.logoOnLight;

  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt={SITE_NAME}
        width={BRAND_ASSETS.width}
        height={BRAND_ASSETS.height}
        className={`brand-logo brand-logo--${surface}`}
        decoding="async"
        loading={surface === "light" ? "eager" : "lazy"}
        fetchPriority={surface === "light" ? "high" : "auto"}
      />
    );
  }

  return (
    <>
      <span className="brand-name">{SITE_NAME}</span>
      <span className="brand-dot" aria-hidden="true" />
    </>
  );
}

const NAV_ITEMS = [
  { to: "/", label: "Home", exact: true },
  { to: "/about", label: "About", exact: false },
  { to: "/services", label: "Services", exact: false },
  { to: "/projects", label: "Projects", exact: false },
  { to: "/products", label: "Products", exact: false },
  { to: "/contact", label: "Contact", exact: false },
] as const;

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link to="/" className="brand-lockup" aria-label={`${SITE_NAME} home`} onClick={closeMenu}>
          <BrandMark surface="light" />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <nav
          className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              {...(item.exact ? { activeOptions: { exact: true } } : {})}
              activeProps={{ className: "nav-link nav-link--active" }}
              className="nav-link"
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="button button--dark nav-mobile-cta" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>

        <Link to="/contact" className="button button--dark header-cta">
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top">
          <div className="footer-brand-block">
            <Link
              to="/"
              className="brand-lockup brand-lockup--footer"
              aria-label={`${SITE_NAME} home`}
            >
              <BrandMark surface="dark" />
            </Link>
            <p className="footer-tagline">
              Digital Solutions.
              <br />
              Creative Possibilities.
            </p>
            <SocialIconRow variant="dark" includeContact />
          </div>

          <div className="footer-column">
            <p className="footer-label">Explore</p>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/products">Products</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-column">
            <p className="footer-label">Get in touch</p>
            <a href={`mailto:${CONTACT_EMAIL}`} aria-label={`Email Jovarax at ${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Jovarax on WhatsApp (opens in a new tab)"
            >
              Chat on WhatsApp <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="footer-column footer-socials">
            <p className="footer-label">Social</p>
            <SocialList />
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All Rights Reserved.
          </p>
          <div className="footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms and Conditions</Link>
          </div>
          <a className="back-to-top" href="#top" aria-label="Scroll back to top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div id="top" className="site-frame">
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}
