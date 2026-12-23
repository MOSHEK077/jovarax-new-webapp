import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/site-ui";
import { CONTACT_EMAIL } from "@/lib/site-content";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    createPageHead(
      "Privacy Policy | Jovarax",
      "Learn how the Jovarax website handles project inquiries and links to external services.",
      "/privacy-policy",
    ),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <>
      <PageIntro
        eyebrow="LEGAL / PRIVACY"
        title="Privacy policy."
        description="A straightforward overview of how this website handles information."
      />
      <section className="section legal-section">
        <div className="site-container legal-layout">
          <div className="legal-aside">
            <span>JOVARAX</span>
            <span>PRIVACY / 01</span>
          </div>
          <div className="legal-copy">
            <p className="legal-updated">Website information as of 2026</p>
            <h2>Information you choose to share</h2>
            <p>
              The project inquiry form prepares an email draft addressed to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. The website does not send or
              store the form contents. The email is sent only if you choose to send it from your
              email application, and any sent message is handled by the email services involved.
            </p>
            <h2>External services</h2>
            <p>
              If you choose to contact Jovarax through WhatsApp, or visit a linked product or
              project, you will use a third-party service. Those services have their own privacy
              terms and data practices.
            </p>
            <h2>Questions</h2>
            <p>
              For a question about this notice, contact Jovarax by email at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
