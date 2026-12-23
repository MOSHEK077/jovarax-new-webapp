import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type { Project, Service } from "@/lib/site-content";

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro site-container">
      <p className="eyebrow">
        <span className="eyebrow-mark" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="page-title">{title}</h1>
      <p className="page-description">{description}</p>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading${align === "center" ? " section-heading--center" : ""}`}>
      <p className="eyebrow">
        <span className="eyebrow-mark" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export function ServiceCard({ service, number }: { service: Service; number?: string }) {
  const Icon = service.icon;

  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon">
          <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
        </span>
        {number ? <span className="card-index">{number}</span> : null}
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <ul className="service-offerings">
        {service.offerings.map((offering) => (
          <li key={offering}>
            <Check size={14} aria-hidden="true" />
            {offering}
          </li>
        ))}
      </ul>
      <Link to="/contact" className="text-link">
        Ask about this service <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}

function ProjectArtwork({ visual, name }: Pick<Project, "visual" | "name">) {
  return (
    <div className={`project-art project-art--${visual}`} aria-hidden="true">
      <div className="project-art-topline">
        <span>JOVARAX / PROJECT</span>
        <span>{name}</span>
      </div>
      {visual === "tools" ? (
        <div className="tools-art-layout">
          <div className="tools-art-sidebar">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="tools-art-content">
            <span className="tools-art-label">TOOLS FOR EVERYDAY</span>
            <span className="tools-art-title">
              Useful,
              <br />
              by design.
            </span>
            <div className="tools-art-grid">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      ) : null}
      {visual === "mindatlas" ? (
        <div className="mind-art-layout">
          <span className="mind-node mind-node--one" />
          <span className="mind-node mind-node--two" />
          <span className="mind-node mind-node--three" />
          <span className="mind-node mind-node--four" />
          <span className="mind-node mind-node--center">M</span>
          <span className="mind-art-caption">
            EXPLORE IDEAS
            <br />
            MAKE CONNECTIONS
          </span>
        </div>
      ) : null}
      {visual === "space" ? (
        <div className="space-art-layout">
          <span className="space-art-orbit space-art-orbit--one" />
          <span className="space-art-orbit space-art-orbit--two" />
          <span className="space-art-point" />
          <span className="space-art-caption">
            OBSERVE
            <br />
            CONNECT
            <br />
            UNDERSTAND
          </span>
        </div>
      ) : null}
      {visual === "olympicguru" ? (
        <div className="commerce-art-layout">
          <div className="commerce-art-top">
            <span className="commerce-art-label">ONLINE SHOPPING</span>
            <span className="commerce-art-badge">E-COMMERCE</span>
          </div>
          <div className="commerce-art-title">
            OlympicGuru
            <span>Storefront · Categories · Checkout</span>
          </div>
          <div className="commerce-art-tiles">
            <div className="commerce-art-tile">
              <span />
              <i />
            </div>
            <div className="commerce-art-tile">
              <span />
              <i />
            </div>
            <div className="commerce-art-tile">
              <span />
              <i />
            </div>
          </div>
        </div>
      ) : null}
      <div className="project-art-footline">
        <span>{visual === "olympicguru" ? "E-COMMERCE PLATFORM" : "CREATIVITY × TECHNOLOGY"}</span>
        <span>↗</span>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const externalUrl = project.website ?? project.github;

  return (
    <article className="project-card">
      <ProjectArtwork visual={project.visual} name={project.name} />
      <div className="project-card-copy">
        <div className="project-meta-row">
          <span className="project-category">{project.category}</span>
          <span
            className={`status-pill${project.status === "Upcoming" ? " status-pill--upcoming" : ""}`}
          >
            <span aria-hidden="true" />
            {project.status}
          </span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        {externalUrl ? (
          <a
            className="text-link"
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              project.website
                ? `Visit ${project.name} website (opens in a new tab)`
                : `View ${project.name} on GitHub (opens in a new tab)`
            }
          >
            {project.website ? "Visit Website" : "View on GitHub"}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ) : (
          <span className="text-link text-link--quiet">In development</span>
        )}
      </div>
    </article>
  );
}

export function FAQList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details className="faq-item" key={item.question}>
          <summary>
            <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
            <span>{item.question}</span>
            <span className="faq-toggle" aria-hidden="true">
              +
            </span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
