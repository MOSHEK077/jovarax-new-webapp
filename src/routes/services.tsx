import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, ServiceCard } from "@/components/site-ui";
import { SERVICES, SITE_URL } from "@/lib/site-content";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () =>
    createPageHead(
      "Jovarax Services | Web, Design, Video & Digital",
      "Explore Jovarax services in web development, graphic design, video editing, digital marketing, and creative digital solutions.",
      "/services",
    ),
  component: ServicesPage,
});

function ServicesPage() {
  const servicesSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": SERVICES.map((service) => ({
      "@type": "Service",
      name: service.title,
      description: service.description,
      provider: { "@type": "Organization", name: "JOVARAX", url: SITE_URL },
      url: `${SITE_URL}/services`,
    })),
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: servicesSchema }} />
      <PageIntro
        eyebrow="SERVICES"
        title="Digital work, shaped around your goals."
        description="From a clear online presence to thoughtful creative content, Jovarax brings the right mix of technology and design to each project."
      />

      <section className="section section-soft services-page-grid">
        <div className="site-container">
          <div className="service-grid service-grid--page">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.title} service={service} number={`0${index + 1}`} />
            ))}
          </div>
          <p className="service-note">Video editing may use CapCut as a creative editing tool.</p>
        </div>
      </section>

      <section className="closing-cta">
        <div className="site-container closing-cta-inner">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-mark" aria-hidden="true" />
            YOUR PROJECT, YOUR WAY
          </p>
          <h2>
            Let&apos;s make it
            <br />
            <span>work beautifully.</span>
          </h2>
          <p>Tell Jovarax what you have in mind and which service you need.</p>
          <Link to="/contact" className="button button--light">
            Make an inquiry <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
