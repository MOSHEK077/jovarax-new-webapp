import { useState } from "react";
import { ArrowUpRight, Instagram, Linkedin, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import {
  CONTACT_EMAIL,
  SITE_NAME,
  SOCIAL_LINKS,
  WHATSAPP_URL,
} from "@/lib/site-content";

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link to="/" className="brand-lockup" aria-label={`${SITE_NAME} home`} onClick={closeMenu}>
          <span className="brand-name">JOVARAX</span>
          <span className="brand-dot" aria-hidden="true" />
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
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "nav-link nav-link--active" }} className="nav-link" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/about" activeProps={{ className: "nav-link nav-link--active" }} className="nav-link" onClick={closeMenu}>
            About
          </Link>
          <Link to="/services" activeProps={{ className: "nav-link nav-link--active" }} className="nav-link" onClick={closeMenu}>
            Services
          </Link>
          <Link to="/projects" activeProps={{ className: "nav-link nav-link--active" }} className="nav-link" onClick={closeMenu}>
            Projects
          </Link>
          <Link to="/products" activeProps={{ className: "nav-link nav-link--active" }} className="nav-link" onClick={closeMenu}>
            Products
          </Link>
          <Link to="/contact" activeProps={{ className: "nav-link nav-link--active" }} className="nav-link" onClick={closeMenu}>
            Contact
          </Link>
        </nav>

        <Link to="/contact" className="button button--dark header-cta">
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

function SocialLink({ label, href }: { label: string; href: string }) {
  const Icon = label === "Instagram" ? Instagram : Linkedin;

  if (!href) {
    return (
      <span className="social-item social-item--pending" aria-label={`${label} profile link not provided`}>
        <Icon size={16} aria-hidden="true" />
        <span>{label}</span>
        <span className="social-pending">Link to be added</span>
      </span>
    );
  }

  return (
    <a className="social-item" href={href} target="_blank" rel="noreferrer">
      <Icon size={16} aria-hidden="true" />
      <span>{label}</span>
      <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top">
          <div className="footer-brand-block">
            <Link to="/" className="brand-lockup brand-lockup--footer" aria-label={`${SITE_NAME} home`}>
              <span className="brand-name">JOVARAX</span>
              <span className="brand-dot" aria-hidden="true" />
            </Link>
            <p className="footer-tagline">Digital Solutions.<br />Creative Possibilities.</p>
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
            <a href={`mailto:${CONTACT_EMAIL}`}>Email Jovarax</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>

          <div className="footer-column footer-socials">
            <p className="footer-label">Social</p>
            <SocialLink label="Instagram" href={SOCIAL_LINKS.instagram} />
            <SocialLink label="LinkedIn" href={SOCIAL_LINKS.linkedin} />
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 JOVARAX. All Rights Reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms and Conditions</Link>
          </div>
          <a className="back-to-top" href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div id="top" className="site-frame">
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}