import { CONTACT_EMAIL } from "@/lib/site-content";

export type InquiryDetails = {
  name: string;
  email: string;
  service: string;
  description: string;
  budget?: string;
};

export function buildInquiryMailto(details: InquiryDetails) {
  const bodyLines = [
    `Name: ${details.name.trim()}`,
    `Email: ${details.email.trim()}`,
    `Service required: ${details.service.trim()}`,
    "",
    "Project description:",
    details.description.trim(),
  ];

  if (details.budget?.trim()) {
    bodyLines.push("", `Budget: ${details.budget.trim()}`);
  }

  const query = new URLSearchParams({
    subject: `Jovarax project inquiry from ${details.name.trim()}`,
    body: bodyLines.join("\n"),
  });

  return `mailto:${CONTACT_EMAIL}?${query.toString()}`;
}
