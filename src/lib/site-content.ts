import { Clapperboard, Code2, Megaphone, PenTool, Sparkles, type LucideIcon } from "lucide-react";

export const SITE_NAME = "JOVARAX";
export const SITE_DISPLAY_NAME = "Jovarax";
export const SITE_URL = "https://jovarax.com";
export const CONTACT_EMAIL = "jovaraxofficial@gmail.com";
export const BLOG_URL = "https://jovarax.blogspot.com/";
export const OLYMPICGURU_URL = "https://olympicguru.com/";

/**
 * Dedicated WhatsApp contact action URL.
 */
export const WHATSAPP_URL = "https://wa.me/91950043636";

/**
 * Official Jovarax brand logo assets (derived directly from the uploaded original logo).
 */
export const BRAND_ASSETS = {
  logoOnLight: "/jovarax-logo.png",
  logoOnDark: "/jovarax-logo.png",
  ogImage: "/og-image.png",
  width: 399,
  height: 399,
} as const;

/**
 * Verified official Jovarax social and publishing links.
 */
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/jovarax/",
  linkedin: "https://www.linkedin.com/company/jovarax-pvt-ltd/posts/?viewAsMember=true",
  blog: BLOG_URL,
} as const;

export function getVerifiedSocialUrls(): string[] {
  return [SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin, SOCIAL_LINKS.blog].filter(Boolean);
}

export type Service = {
  title: string;
  description: string;
  offerings: string[];
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    title: "Web Development",
    description: "Clear, responsive websites and web applications built around real needs.",
    offerings: [
      "Business and portfolio websites",
      "Landing pages and web applications",
      "Frontend and responsive development",
    ],
    icon: Code2,
  },
  {
    title: "Graphic Design",
    description: "Thoughtful visual content for brands, campaigns, and digital channels.",
    offerings: [
      "Promotional posters and digital banners",
      "Social media designs and advertisements",
      "Marketing creatives and branding materials",
    ],
    icon: PenTool,
  },
  {
    title: "Video Editing",
    description: "Engaging edits shaped for social platforms and business communication.",
    offerings: [
      "YouTube videos and promotional videos",
      "Instagram Reels and YouTube Shorts",
      "Business and social media content",
    ],
    icon: Clapperboard,
  },
  {
    title: "Digital Marketing",
    description: "Practical digital planning to strengthen how a brand shows up online.",
    offerings: [
      "Search engine optimization",
      "Social content planning and strategy",
      "Digital promotions and website optimization",
    ],
    icon: Megaphone,
  },
  {
    title: "Creative Digital Solutions",
    description: "Useful digital ideas turned into clear, interactive experiences.",
    offerings: [
      "Digital content and products",
      "Online tools and interactive experiences",
      "Custom frontend solutions",
    ],
    icon: Sparkles,
  },
];

export type Project = {
  name: string;
  category: string;
  description: string;
  status: "Available" | "Upcoming";
  visual: "tools" | "mindatlas" | "space" | "olympicguru";
  website?: string;
  github?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Jovarax Tools",
    category: "Digital Products / Web Development",
    description:
      "A collection of useful online tools and digital utilities designed to simplify everyday tasks.",
    status: "Available",
    visual: "tools",
    website: "https://tools.jovarax.com",
  },
  {
    name: "Jovarax MindAtlas",
    category: "Digital Product",
    description:
      "An interactive knowledge-exploration platform connecting topics, learning paths, and ideas.",
    status: "Upcoming",
    visual: "mindatlas",
  },
  {
    name: "Jovarax Space Intelligence",
    category: "Technology Project",
    description: "A technology-focused space intelligence project.",
    status: "Available",
    visual: "space",
    github: "https://github.com/MOSHEK077/Jovarax_Space_Intelligence",
  },
  {
    name: "OlympicGuru",
    category: "E-commerce Platform",
    description:
      "A modern e-commerce platform designed to deliver a smooth online shopping experience with product discovery, organized shopping categories, customer-focused functionality, and a streamlined purchasing journey.",
    status: "Available",
    visual: "olympicguru",
    website: OLYMPICGURU_URL,
  },
];

export const FAQS = [
  {
    question: "What services does Jovarax provide?",
    answer:
      "Jovarax works across web development, graphic design, video editing, digital marketing, and creative digital solutions.",
  },
  {
    question: "Can Jovarax build business websites?",
    answer: "Yes. Business websites are one of the web development services offered by Jovarax.",
  },
  {
    question: "Does Jovarax develop web applications?",
    answer:
      "Yes. Web applications and custom frontend solutions are included in the services offered.",
  },
  {
    question: "Can I request poster and graphic design services?",
    answer:
      "Yes. Graphic design includes promotional posters, digital banners, social media designs, advertisements, and branding materials.",
  },
  {
    question: "Does Jovarax provide video editing?",
    answer:
      "Yes. Video editing includes YouTube videos, Reels, Shorts, promotional videos, business videos, and social content. CapCut is used as a creative editing tool.",
  },
  {
    question: "Can Jovarax help with digital marketing?",
    answer:
      "Yes. Digital marketing services include SEO, social media planning, digital promotions, content strategy, and website optimization.",
  },
  {
    question: "How can I start a project?",
    answer:
      "Share a few details through the project inquiry form or contact Jovarax directly by email or WhatsApp.",
  },
  {
    question: "How do I contact Jovarax?",
    answer:
      "Use the email inquiry form, send an email, or choose the Chat on WhatsApp button on the contact page.",
  },
];
