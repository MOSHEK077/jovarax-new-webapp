import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, SectionHeading } from "@/components/site-ui";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    createPageHead(
      "About Jovarax | Creativity Meets Technology",
      "Meet Jovarax, a digital technology and creative solutions brand guided by innovation, creativity, and simplicity.",
      "/about",
    ),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="ABOUT JOVARAX"
        title="Creativity meets technology."
        description="A digital technology and creative solutions brand focused on building modern web experiences, useful digital products, and engaging creative content."
      />

      <section className="section section-about-story">
        <div className="site-container story-grid">
          <div className="story-index">
            <span>JX / 01</span>
            <span>OUR APPROACH</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              TECHNOLOGY WITH A HUMAN POINT OF VIEW
            </p>
            <h2>
              Useful ideas deserve
              <br />
              <span>thoughtful execution.</span>
            </h2>
            <p>
              Jovarax brings technical skill and creative thinking together to transform ideas into
              meaningful digital solutions. The focus is on clear design, practical outcomes, and
              experiences that work across devices.
            </p>
            <Link to="/services" className="text-link">
              Explore the services <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="site-container">
          <SectionHeading
            eyebrow="WHAT GUIDES US"
            title="Three principles. One direction."
            description="Simple values shape how each idea is approached and brought to life."
          />
          <div className="principle-grid">
            {[
              [
                "01",
                "Innovation",
                "Look for useful possibilities and new ways to make an idea work.",
              ],
              [
                "02",
                "Creativity",
                "Bring an original point of view to technology, design, and content.",
              ],
              ["03", "Simplicity", "Make digital experiences clear, focused, and easy to use."],
            ].map(([number, title, copy]) => (
              <article className="principle-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mission">
        <div className="site-container mission-grid">
          <article className="mission-card">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              OUR MISSION
            </p>
            <h2>Make practical digital solutions with care.</h2>
            <p>
              Combine technology, creativity, and thoughtful design to deliver useful digital
              solutions.
            </p>
          </article>
          <article className="mission-card mission-card--dark">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-mark" aria-hidden="true" />
              OUR VISION
            </p>
            <h2>Useful digital experiences, everywhere.</h2>
            <p>
              Create useful and innovative digital experiences for people and businesses worldwide.
            </p>
          </article>
        </div>
      </section>

      <section className="closing-cta closing-cta--light">
        <div className="site-container closing-cta-inner">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            READY TO BEGIN?
          </p>
          <h2>
            Bring your next
            <br />
            <span>idea to life.</span>
          </h2>
          <Link to="/contact" className="button button--dark">
            Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
