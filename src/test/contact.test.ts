import { describe, expect, it } from "vitest";

import { buildInquiryMailto } from "@/lib/contact";
import { CONTACT_EMAIL } from "@/lib/site-content";

describe("buildInquiryMailto", () => {
  it("prepares an addressed email with inquiry details and includes budget only when supplied", () => {
    const url = new URL(
      buildInquiryMailto({
        name: "Asha Rao",
        email: "asha@example.com",
        service: "Web Development",
        description: "I need a responsive portfolio site.",
        budget: "₹25,000",
      }),
    );

    const query = new URLSearchParams(url.search);

    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe(CONTACT_EMAIL);
    expect(query.get("subject")).toBe("Jovarax project inquiry from Asha Rao");
    expect(query.get("body")).toContain("Service required: Web Development");
    expect(query.get("body")).toContain("Budget: ₹25,000");

    const withoutBudget = new URL(
      buildInquiryMailto({
        name: "Asha Rao",
        email: "asha@example.com",
        service: "Web Development",
        description: "I need a responsive portfolio site.",
      }),
    );

    expect(new URLSearchParams(withoutBudget.search).get("body")).not.toContain("Budget:");
  });
});
