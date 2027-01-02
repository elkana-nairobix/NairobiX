import { LegalPage } from "@/components/legal/LegalPage";
import { legalMetadata } from "@/lib/legal/documents";
export const metadata = legalMetadata("terms");
export default function Page() {
  return (
    <LegalPage
      document="terms"
      sections={[
        {
          id: "introduction",
          title: "About these terms",
          body: (
            <p>
              These terms cover use of NairobiX’s public website. NairobiX is a
              Growth &amp; Digital Transformation Partner based in Nairobi,
              Kenya. Our <a href="/privacy-policy">Privacy Policy</a> explains
              how we handle your information.
            </p>
          ),
        },
        {
          id: "your-responsibilities",
          title: "Using our website",
          body: (
            <p>
              Use the site lawfully. Provide accurate details you have
              permission to share. Do not interfere with the service, bypass
              access controls, submit malicious content or impersonate another
              person. We may restrict access to address misuse.
            </p>
          ),
        },
        {
          id: "services-solutions",
          title: "Our services",
          body: (
            <p>
              We bring marketing and technology together through Digital
              Marketing, Web &amp; Digital Solutions, AI &amp; Automation and
              CRM &amp; Business Systems. The website describes possible
              services. Your project scope depends on what we agree with you.
            </p>
          ),
        },
        {
          id: "engagements",
          title: "Professional engagements",
          body: (
            <>
              <p>
                Sending an enquiry, completing Get started, applying to the{" "}
                <a href="/partnership">Opportunity Network</a> or requesting a consultation does not create a paid
                engagement. An application alone does not establish a partnership
                or an entitlement to compensation. We agree referral and delivery
                terms separately.
              </p>
              <p>
                The agreed proposal and service agreement identify the parties
                and govern deliverables, responsibilities, fees, payment,
                timing, changes, cancellation, ownership and support. Those
                terms take priority for the engagement if they differ from these
                website terms.
              </p>
            </>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          body: (
            <p>
              NairobiX or its licensors hold rights in the website’s writing,
              design, software and brand assets. You can read and share links.
              Obtain permission before republishing or commercially reusing
              material unless the law permits that use. Project ownership and
              licences follow the relevant agreement.
            </p>
          ),
        },
        {
          id: "website-content",
          title: "Insights and information",
          body: (
            <p>
              Insights articles offer general information and perspectives as of
              publication. Check whether the information is current and seek
              advice suited to your circumstances before making significant
              decisions.
            </p>
          ),
        },
        {
          id: "nia",
          title: "AI and interactive experiences",
          body: (
            <>
              <p>
                Nia provides AI-assisted information and can make mistakes.
                Verify important answers with us. A chat response cannot commit
                either party to a price, deadline or agreement.
              </p>
              <p>
                Interactive demonstrations use fictional businesses and sample
                records. They illustrate possible workflows. Simulated
                transactions do not create real orders or payments and do not
                represent client implementations.
              </p>
            </>
          ),
        },
        {
          id: "third-party-services",
          title: "Third-party services",
          body: (
            <p>
              Linked sites, messaging tools and third-party applications may
              have their own terms, charges and privacy policies. Workspace may
              have separate access and service terms. Use only accounts and
              information you are authorised to access.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Liability and availability",
          body: (
            <p>
              Maintenance, provider outages and technical faults may interrupt
              access. Business outcomes depend on your circumstances and cannot
              be guaranteed. Responsibility for loss is determined by applicable
              law and any relevant agreement. These terms preserve statutory and
              consumer rights and any liability the law does not allow us to
              limit.
            </p>
          ),
        },
        {
          id: "governing-law",
          title: "Governing law and disputes",
          body: (
            <p>
              NairobiX operates in Kenya. Applicable law determines which
              courts can hear a dispute and which mandatory protections apply. You can raise concerns with us
              directly or use a competent court or regulator. For a project
              dispute, check the resolution process in your agreement.
            </p>
          ),
        },
      ]}
    />
  );
}
