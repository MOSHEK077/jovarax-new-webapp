import { ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";

import { CONTACT_EMAIL, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/site-content";

export function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.4 1.1 2.7 2.2 3.8s2.4 1.9 3.8 2.2" />
    </svg>
  );
}

type SocialItem = {
  id: "instagram" | "linkedin" | "whatsapp" | "email";
  label: string;
  ariaLabel: string;
  href: string;
  external: boolean;
  icon: "instagram" | "linkedin" | "whatsapp" | "email";
};

const SOCIAL_ITEMS: SocialItem[] = [
  {
    id: "instagram",
    label: "Instagram",
    ariaLabel: "Visit Jovarax on Instagram (opens in a new tab)",
    href: SOCIAL_LINKS.instagram,
    external: true,
    icon: "instagram",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    ariaLabel: "Visit Jovarax on LinkedIn (opens in a new tab)",
    href: SOCIAL_LINKS.linkedin,
    external: true,
    icon: "linkedin",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    ariaLabel: "Chat with Jovarax on WhatsApp (opens in a new tab)",
    href: WHATSAPP_URL,
    external: true,
    icon: "whatsapp",
  },
  {
    id: "email",
    label: "Email",
    ariaLabel: `Email Jovarax at ${CONTACT_EMAIL}`,
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
    icon: "email",
  },
];

function renderIcon(icon: SocialItem["icon"], size: number) {
  switch (icon) {
    case "instagram":
      return <Instagram size={size} aria-hidden="true" />;
    case "linkedin":
      return <Linkedin size={size} aria-hidden="true" />;
    case "whatsapp":
      return <WhatsAppIcon size={size} />;
    case "email":
      return <Mail size={size} aria-hidden="true" />;
  }
}

export function SocialIconRow({
  variant = "dark",
  includeContact = true,
}: {
  variant?: "dark" | "light";
  includeContact?: boolean;
}) {
  const items = includeContact
    ? SOCIAL_ITEMS
    : SOCIAL_ITEMS.filter((item) => item.id === "instagram" || item.id === "linkedin");

  return (
    <div
      className={`social-icon-row social-icon-row--${variant}`}
      aria-label="Jovarax social and contact links"
    >
      {items.map((item) =>
        item.href ? (
          <a
            key={item.id}
            className="social-icon-btn"
            href={item.href}
            aria-label={item.ariaLabel}
            title={item.label}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {renderIcon(item.icon, 16)}
          </a>
        ) : (
          <span
            key={item.id}
            className="social-icon-btn social-icon-btn--pending"
            aria-label={`${item.label} profile URL placeholder — not yet configured`}
            title={`${item.label} URL pending`}
          >
            {renderIcon(item.icon, 16)}
          </span>
        ),
      )}
    </div>
  );
}

export function SocialList() {
  const profileItems = SOCIAL_ITEMS.filter(
    (item) => item.id === "instagram" || item.id === "linkedin",
  );

  return (
    <div className="social-list">
      {profileItems.map((item) =>
        item.href ? (
          <a
            key={item.id}
            className="social-item"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
          >
            {renderIcon(item.icon, 16)}
            <span>{item.label}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : (
          <span
            key={item.id}
            className="social-item social-item--pending"
            aria-label={`${item.label} profile URL pending`}
          >
            {renderIcon(item.icon, 16)}
            <span>{item.label}</span>
            <span className="social-pending">URL pending</span>
          </span>
        ),
      )}
    </div>
  );
}
