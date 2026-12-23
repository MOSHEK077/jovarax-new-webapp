import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import {
  BLOG_URL,
  BRAND_ASSETS,
  CONTACT_EMAIL,
  OLYMPICGURU_URL,
  SITE_DISPLAY_NAME,
  SITE_NAME,
} from "@/lib/site-content";
import { SocialIconRow, SocialList } from "@/components/social-links";

function BrandMark({
  surface,
  showWordmark = true,
  eager = false,
}: {
  surface: "light" | "dark";
  showWordmark?: boolean;
  eager?: boolean;
}) {
  const logoSrc = surface === "dark" ? BRAND_ASSETS.logoOnDark : BRAND_ASSETS.logoOnLight;

  return (
    <span className={`brand-mark brand-mark--${surface}`}>
      <span className="brand-logo-frame">
        <img
          src={logoSrc}
          alt={showWordmark ? "" : SITE_NAME}
          width={BRAND_ASSETS.width}
          height={BRAND_ASSETS.height}
          className="brand-logo"
          decoding="async"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          aria-hidden={showWordmark ? true : undefined}
        />
      </span>
      {showWordmark ? <span className="brand-name">{SITE_NAME}</span> : null}
    </span>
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

function SiteHeader({
  menuOpen,
  onToggleMenu,
  toggleRef,
}: {
  menuOpen: boolean;
  onToggleMenu: () => void;
  toggleRef: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link
          to="/"
          className="brand-lockup"
          aria-label={`${SITE_DISPLAY_NAME} home`}
          onClick={() => {
            if (menuOpen) onToggleMenu();
          }}
        >
          <BrandMark surface="light" eager />
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              {...(item.exact ? { activeOptions: { exact: true } } : {})}
              activeProps={{ className: "nav-link nav-link--active" }}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/contact" className="button button--dark header-cta">
          Start a Project <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={onToggleMenu}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function MobileNavDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: (restoreFocus?: boolean) => void;
}) {
  if (!open) return null;

  return (
    <div
      className="mobile-drawer-root"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="mobile-drawer-backdrop" aria-hidden="true" onClick={() => onClose(false)} />
      <div id="mobile-navigation-drawer" className="mobile-drawer-panel">
        <div className="mobile-drawer-header">
          <Link
            to="/"
            className="brand-lockup"
            aria-label={`${SITE_DISPLAY_NAME} home`}
            onClick={() => onClose(false)}
          >
            <BrandMark surface="light" eager />
          </Link>
          <button
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation menu"
            onClick={() => onClose(true)}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-drawer-nav" aria-label="Mobile primary navigation">
          {NAV_ITEMS.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              {...(item.exact ? { activeOptions: { exact: true } } : {})}
              activeProps={{ className: "mobile-nav-link mobile-nav-link--active" }}
              className="mobile-nav-link"
              onClick={() => onClose(false)}
            >
              <span className="mobile-nav-index">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.label}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <Link
            to="/contact"
            className="button button--dark mobile-drawer-cta"
            onClick={() => onClose(false)}
          >
            Start a Project <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <div className="mobile-drawer-meta">
            <a
              className="mobile-drawer-email"
              href={`mailto:${CONTACT_EMAIL}`}
              aria-label={`Email Jovarax at ${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
            <SocialIconRow variant="light" ids={["instagram", "linkedin", "blog"]} />
          </div>
        </div>
      </div>
    </div>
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
              aria-label={`${SITE_DISPLAY_NAME} home`}
            >
              <BrandMark surface="dark" />
            </Link>
            <p className="footer-tagline">
              Independent digital studio building modern websites, useful products and meaningful
              digital experiences.
            </p>
            <SocialIconRow variant="dark" ids={["instagram", "linkedin"]} />
          </div>

          <div className="footer-column">
            <p className="footer-label">Navigation</p>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/products">Products</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-column">
            <p className="footer-label">Explore</p>
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read the Jovarax Blog (opens in a new tab)"
            >
              Jovarax Blog <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={OLYMPICGURU_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit OlympicGuru website (opens in a new tab)"
            >
              OlympicGuru <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="footer-column footer-socials">
            <p className="footer-label">Social</p>
            <SocialList ids={["instagram", "linkedin"]} />
            <p className="footer-label footer-label--spaced">Contact</p>
            <a href={`mailto:${CONTACT_EMAIL}`} aria-label={`Email Jovarax at ${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {SITE_DISPLAY_NAME}. All rights reserved.</p>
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
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  function closeMenu(restoreFocus = false) {
    setMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        toggleRef.current?.focus();
      });
    }
  }

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        window.requestAnimationFrame(() => {
          toggleRef.current?.focus();
        });
      }
    }

    function handleResize() {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div id="top" className="site-frame">
        <SiteHeader
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((open) => !open)}
          toggleRef={toggleRef}
        />
        <MobileNavDrawer open={menuOpen} onClose={closeMenu} />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}
