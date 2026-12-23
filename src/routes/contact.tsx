import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageIntro, SectionHeading } from "@/components/site-ui";
import { SocialList, WhatsAppIcon } from "@/components/social-links";
import { buildInquiryMailto } from "@/lib/contact";
import { CONTACT_EMAIL, SERVICES, WHATSAPP_URL } from "@/lib/site-content";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    createPageHead(
      "Contact Jovarax | Start a Project Inquiry",
      "Contact Jovarax about a website, digital product, design, video editing, or marketing project.",
      "/contact",
    ),
  component: ContactPage,
});

function ContactPage() {
  const [service, setService] = useState("");
  const [serviceError, setServiceError] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;
    if (!service) {
      setServiceError(true);
      setStatusMessage("Choose the service you need before preparing your email.");
      return;
    }

    const formData = new FormData(form);
    const mailto = buildInquiryMailto({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      service,
      description: String(formData.get("description") ?? ""),
      budget: String(formData.get("budget") ?? ""),
    });

    setPreparedMailto(mailto);
    setStatusMessage(
      "Your email app will open with a ready-to-send message. Review it and press Send there; this page does not send the email.",
    );
  }

  function resetPreparedEmail() {
    setPreparedMailto("");
    setStatusMessage("");
  }

  return (
    <>
      <PageIntro
        eyebrow="CONTACT"
        title="Let’s create something great."
        description="Have a project, an idea, or a business requirement? Get in touch with Jovarax and share what you have in mind."
      />

      <section className="section contact-section">
        <div className="site-container contact-layout">
          <div className="contact-details">
            <SectionHeading
              eyebrow="SAY HELLO"
              title="A good project starts with a conversation."
              description="Choose the way that works best for you. The inquiry form prepares an email on your device."
            />
            <a
              className="contact-method"
              href={`mailto:${CONTACT_EMAIL}`}
              aria-label={`Email Jovarax at ${CONTACT_EMAIL}`}
            >
              <span className="contact-method-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <span>
                <small>EMAIL</small>
                <strong>{CONTACT_EMAIL}</strong>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="contact-method"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Jovarax on WhatsApp (opens in a new tab)"
            >
              <span className="contact-method-icon">
                <WhatsAppIcon size={18} />
              </span>
              <span>
                <small>WHATSAPP</small>
                <strong>Chat on WhatsApp</strong>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <div className="contact-social-block">
              <p className="eyebrow">
                <span className="eyebrow-mark" aria-hidden="true" />
                SOCIAL &amp; LINKS
              </p>
              <SocialList ids={["instagram", "linkedin", "blog"]} />
            </div>
          </div>

          <div className="inquiry-panel">
            <div className="inquiry-panel-heading">
              <span>PROJECT INQUIRY</span>
              <span>JX / 01</span>
            </div>
            <h2>Tell us about it.</h2>
            <p className="form-intro">
              Complete the details below. Your email application will open with a draft for you to
              review and send.
            </p>

            <form className="inquiry-form" onSubmit={handleSubmit} onChange={resetPreparedEmail}>
              <div className="form-field">
                <Label htmlFor="name">
                  Your name <span aria-hidden="true">*</span>
                </Label>
                <Input id="name" name="name" autoComplete="name" required placeholder="Name" />
              </div>
              <div className="form-field">
                <Label htmlFor="email">
                  Email address <span aria-hidden="true">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                />
              </div>
              <div className="form-field">
                <Label htmlFor="service">
                  Service required <span aria-hidden="true">*</span>
                </Label>
                <Select
                  name="service"
                  value={service}
                  required
                  onValueChange={(value) => {
                    setService(value);
                    setServiceError(false);
                    resetPreparedEmail();
                  }}
                >
                  <SelectTrigger
                    id="service"
                    className="form-select-trigger"
                    aria-invalid={serviceError || undefined}
                    aria-describedby={serviceError ? "service-error" : undefined}
                  >
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICES.map((item) => (
                      <SelectItem key={item.title} value={item.title}>
                        {item.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {serviceError ? (
                  <span className="field-error" id="service-error">
                    Choose a service to continue.
                  </span>
                ) : null}
              </div>
              <div className="form-field">
                <Label htmlFor="description">
                  Project description <span aria-hidden="true">*</span>
                </Label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={5}
                  placeholder="What would you like to create?"
                />
              </div>
              <div className="form-field">
                <Label htmlFor="budget">
                  Budget <span className="optional-label">Optional</span>
                </Label>
                <Input id="budget" name="budget" placeholder="If you have one in mind" />
              </div>

              <p className="form-privacy-note">
                This form does not send or store your details. It prepares an email addressed to
                Jovarax.
              </p>
              <button type="submit" className="button button--dark form-submit">
                Prepare email <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              {statusMessage ? (
                <p className="form-status" role="status" aria-live="polite">
                  {statusMessage}
                </p>
              ) : null}
              {preparedMailto ? (
                <a
                  className="button button--outline form-email-link"
                  href={preparedMailto}
                  onClick={() =>
                    setStatusMessage(
                      "Your email app is opening. Review the message and press Send there; it has not been sent by this website.",
                    )
                  }
                >
                  Open email app <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : null}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
