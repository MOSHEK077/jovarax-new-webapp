import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/site-ui";
import { CONTACT_EMAIL } from "@/lib/site-content";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () =>
    createPageHead(
      "Terms and Conditions | Jovarax",
      "Read the basic terms for using the Jovarax website and its external project links.",
      "/terms-and-conditions",
    ),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageIntro
        eyebrow="LEGAL / TERMS"
        title="Terms and conditions."
        description="A clear starting point for using the Jovarax website."
      />
      <section className="section legal-section">
        <div className="site-container legal-layout">
          <div className="legal-aside">
            <span>JOVARAX</span>
            <span>TERMS / 01</span>
          </div>
          <div className="legal-copy">
            <p className="legal-updated">Website information as of 2026</p>
            <h2>Using this website</h2>
            <p>
              This website shares information about Jovarax, its services, and its own digital
              projects. Please use the site lawfully and do not interfere with its operation.
            </p>
            <h2>Services and project information</h2>
            <p>
              Service descriptions and project availability are provided for general information.
              Any project scope, deliverables, timing, and other working details should be confirmed
              directly with Jovarax before work begins.
            </p>
            <h2>External links</h2>
            <p>
              Links to WhatsApp, products, or code repositories lead to services outside this
              website. Their content, availability, and terms are managed by those services.
            </p>
            <h2>Contact</h2>
            <p>
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
