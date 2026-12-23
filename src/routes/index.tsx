import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import {
  BRAND_ASSETS,
  CONTACT_EMAIL,
  FAQS,
  PROJECTS,
  SERVICES,
  SITE_NAME,
  SITE_URL,
  getVerifiedSocialUrls,
} from "@/lib/site-content";
import { createPageHead } from "@/lib/seo";
import { FAQList, ProjectCard, SectionHeading, ServiceCard } from "@/components/site-ui";

export const Route = createFileRoute("/")({
  head: () =>
    createPageHead(
      "Jovarax | Web Development, Design & Digital Solutions",
      "Explore Jovarax for modern website development, web applications, graphic design, video editing, and digital marketing solutions.",
      "/",
    ),
  component: Index,
});

function Index() {
  const verifiedSocialUrls = getVerifiedSocialUrls();
  const organizationSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        email: CONTACT_EMAIL,
        logo: `${SITE_URL}${BRAND_ASSETS.logoOnLight}`,
        slogan: "Digital Solutions. Creative Possibilities.",
        description:
          "A digital technology and creative solutions brand focused on web experiences, digital products, and creative content.",
        ...(verifiedSocialUrls.length > 0 ? { sameAs: verifiedSocialUrls } : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationSchema }} />
      <section className="home-hero">
        <div className="site-container home-hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              DIGITAL TECHNOLOGY · CREATIVE SOLUTIONS
            </p>
            <h1>
              BUILDING DIGITAL EXPERIENCES <span>THAT MATTER.</span>
            </h1>
            <p className="hero-description">
              Jovarax brings technology and creativity together to build modern websites, innovative
              web applications, impactful designs, and engaging digital content.
            </p>
            <div className="hero-actions">
              <Link to="/projects" className="button button--dark">
                Explore our work <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="button button--outline">
                Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-line" />
              DIGITAL SOLUTIONS. CREATIVE POSSIBILITIES.
            </div>
          </div>

          <div
            className="hero-art"
            aria-label="Abstract monochrome artwork representing the meeting of creativity and technology"
          >
            <div className="hero-art-grid" aria-hidden="true" />
            <span className="hero-art-index">JX — 001</span>
            <span className="hero-orbit hero-orbit--outer" aria-hidden="true" />
            <span className="hero-orbit hero-orbit--inner" aria-hidden="true" />
            <span className="hero-orbit-core" aria-hidden="true">
              <img
                src={BRAND_ASSETS.logoOnDark}
                alt=""
                width={BRAND_ASSETS.width}
                height={BRAND_ASSETS.height}
                className="hero-orbit-logo"
                decoding="async"
                loading="eager"
                fetchPriority="high"
              />
            </span>
            <div className="hero-art-wording">
              <span>IDEAS</span>
              <span>INTO</span>
              <span>
                EXPERIENCES<span className="hero-art-period">.</span>
              </span>
            </div>
            <span className="hero-art-caption">TECHNOLOGY × CREATIVITY</span>
            <ArrowDownRight className="hero-art-arrow" size={22} aria-hidden="true" />
          </div>
        </div>
        <div className="site-container hero-bottom-line">
          <span>INDEPENDENT DIGITAL BRAND</span>
          <span>
            THOUGHTFUL BY DESIGN <span aria-hidden="true">↘</span>
          </span>
        </div>
      </section>

      <section className="section section-about-preview">
        <div className="site-container about-preview-grid">
          <div className="about-preview-side">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              01 / ABOUT JOVARAX
            </p>
            <span className="vertical-label">CREATIVITY MEETS TECHNOLOGY</span>
          </div>
          <div>
            <h2 className="display-heading">
              Creativity
              <br />
              meets <span>technology.</span>
            </h2>
            <p className="lead-copy">
              Jovarax is a digital technology and creative solutions brand focused on developing
              modern web experiences, useful digital products, and engaging creative content.
            </p>
            <Link to="/about" className="text-link">
              More about Jovarax <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <div className="value-row">
              {[
                ["01", "Innovation"],
                ["02", "Creativity"],
                ["03", "Simplicity"],
              ].map(([number, value]) => (
                <div className="value-item" key={number}>
                  <span>{number}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="site-container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="02 / WHAT WE DO"
              title="Creative work, made useful."
              description="A focused set of digital services to help ideas take shape and move forward."
            />
            <Link to="/services" className="text-link section-heading-link">
              All services <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="service-grid service-grid--home">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.title} service={service} number={`0${index + 1}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-projects">
        <div className="site-container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="03 / SELECTED PROJECTS"
              title="Built by Jovarax."
              description="A look at digital products and technology projects from the Jovarax ecosystem."
            />
            <Link to="/projects" className="text-link section-heading-link">
              View all projects <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="project-grid">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-products-band">
        <div className="site-container products-band-inner">
          <div>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-mark" aria-hidden="true" />
              04 / DIGITAL PRODUCTS
            </p>
            <h2>
              Small ideas.
              <br />
              <span>Useful impact.</span>
            </h2>
          </div>
          <div className="products-band-copy">
            <p>Explore tools and products made to turn digital ideas into practical experiences.</p>
            <Link to="/products" className="button button--light">
              Explore products <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <span className="products-band-index" aria-hidden="true">
            JX
          </span>
        </div>
      </section>

      <section className="section section-why">
        <div className="site-container why-grid">
          <SectionHeading
            eyebrow="05 / WHY JOVARAX"
            title="Made with intent."
            description="Thoughtful choices at every step, from the first idea to the finished experience."
          />
          <div className="why-list">
            {[
              "Technology-driven development",
              "Creative problem-solving",
              "Modern visual design",
              "Responsive-first development",
              "Practical digital solutions",
              "Performance-conscious websites",
              "Continuous improvement",
            ].map((item, index) => (
              <div className="why-row" key={item}>
                <span>0{index + 1}</span>
                <strong>{item}</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-process">
        <div className="site-container">
          <SectionHeading
            eyebrow="06 / HOW WE WORK"
            title="A clear path from idea to delivery."
            description="A simple five-stage process keeps the work focused and moving forward."
          />
          <div className="process-grid">
            {[
              ["01", "Discover", "Understand the project requirements and business goals."],
              ["02", "Plan", "Establish the project structure and creative direction."],
              ["03", "Design", "Develop the user interface and visual presentation."],
              ["04", "Build", "Develop and test the website or creative deliverable."],
              ["05", "Deliver", "Complete and deliver the agreed project."],
            ].map(([number, title, copy]) => (
              <article className="process-step" key={number}>
                <span className="process-number">{number}</span>
                <span className="process-rule" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-faq">
        <div className="site-container faq-layout">
          <div className="faq-intro">
            <SectionHeading
              eyebrow="07 / QUESTIONS"
              title="Good to know."
              description="A few quick answers about working with Jovarax."
            />
            <Link to="/contact" className="text-link">
              Ask a question <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <FAQList items={FAQS} />
        </div>
      </section>

      <section className="closing-cta">
        <div className="site-container closing-cta-inner">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-mark" aria-hidden="true" />
            HAVE AN IDEA?
          </p>
          <h2>
            LET&apos;S CREATE
            <br />
            SOMETHING <span>GREAT.</span>
          </h2>
          <p>Have a project, an idea, or a business requirement? Get in touch with Jovarax.</p>
          <Link to="/contact" className="button button--light">
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
