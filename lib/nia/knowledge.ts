import { CONTACT_EMAIL } from "@/lib/site-data";
import { SOLUTIONS } from "@/lib/solutions";

export function buildNiaKnowledge(): string {
  return `
## NairobiX
NairobiX is a Growth & Digital Transformation Partner. It helps businesses grow and transform through marketing and technology. It works with organizations of different sizes and industries, shaping the work around their needs.

## Solutions
${SOLUTIONS.map((solution) => `${solution.pillar} — ${solution.title}: ${solution.description}\nCapabilities: ${solution.capabilities.join(", ")}`).join("\n\n")}

The complete catalogue is at /solutions. Marketing and technology can be used independently or connected around a business challenge.

## Approach
Understand the business and its requirements, build suitable solutions, connect the relevant capabilities, and optimize as needs evolve.

## Getting started
Visitors can send a general enquiry at /contact, explore the assessment at /business-growth-audit, apply to the Opportunity Network at /partner, or use /book to request a consultation. You may check availability but cannot submit or book on the visitor's behalf in chat. General contact email: ${CONTACT_EMAIL}.
`.trim();
}
