import { ArrowUpRight, BookOpen, Instagram, Linkedin, Mail } from "lucide-react";

import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site-content";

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
  id: "instagram" | "linkedin" | "blog" | "email";
  label: string;
  ariaLabel: string;
  href: string;
  external: boolean;
  icon: "instagram" | "linkedin" | "blog" | "email";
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
    id: "blog",
    label: "Jovarax Blog",
    ariaLabel: "Read the Jovarax Blog (opens in a new tab)",
    href: SOCIAL_LINKS.blog,
    external: true,
    icon: "blog",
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
    case "blog":
      return <BookOpen size={size} aria-hidden="true" />;
    case "email":
      return <Mail size={size} aria-hidden="true" />;
  }
}

export function SocialIconRow({
  variant = "dark",
  ids = ["instagram", "linkedin"],
}: {
  variant?: "dark" | "light";
  ids?: Array<SocialItem["id"]>;
}) {
  const items = SOCIAL_ITEMS.filter((item) => ids.includes(item.id));

  return (
    <div
      className={`social-icon-row social-icon-row--${variant}`}
      aria-label="Jovarax social media links"
    >
      {items.map((item) => (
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
      ))}
    </div>
  );
}

export function SocialList({ ids = ["instagram", "linkedin"] }: { ids?: Array<SocialItem["id"]> }) {
  const items = SOCIAL_ITEMS.filter((item) => ids.includes(item.id));

  return (
    <div className="social-list">
      {items.map((item) => (
        <a
          key={item.id}
          className="social-item"
          href={item.href}
          aria-label={item.ariaLabel}
          {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {renderIcon(item.icon, 16)}
          <span>{item.label}</span>
          {item.external ? <ArrowUpRight size={13} aria-hidden="true" /> : null}
        </a>
      ))}
    </div>
  );
}
