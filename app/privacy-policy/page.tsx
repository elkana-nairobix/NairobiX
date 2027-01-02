import { LegalPage } from "@/components/legal/LegalPage";
import { legalMetadata } from "@/lib/legal/documents";
export const metadata = legalMetadata("privacy");
export default function Page() {
  return (
    <LegalPage
      document="privacy"
      sections={[
        {
          id: "introduction",
          title: "About this policy",
          body: (
            <>
              <p>
                NairobiX is a Growth &amp; Digital Transformation Partner in
                Nairobi, Kenya. This policy covers our website and our own
                business relationships under Kenya’s Data Protection Act, 2019
                and the Data Protection (General) Regulations, 2021.
              </p>
              <p>
                We decide why and how to use information for our own enquiries,
                bookings and services. In that role we are the data controller.
                When we process information on a client’s instructions, for
                example while configuring their CRM, the client usually controls
                that information. Contact that business about its records.
              </p>
            </>
          ),
        },
        {
          id: "data-we-collect",
          title: "Information we collect",
          body: (
            <>
              <ul>
                <li>
                  When you contact us or use Get started, you may share your
                  name, email, phone number, organisation, website, priorities,
                  budget, timing and message.
                </li>
                <li>
                  We receive booking times and topics, messages you send to Nia,
                  Opportunity Network applications (including your work, business
                  relationships and any profile link you provide), proposal responses and project
                  correspondence. Colleagues may give us your work contact
                  details for a project.
                </li>
                <li>
                  Our servers receive technical information including your IP
                  address, request path and browser details. Optional
                  measurement can add page visits, interactions, identifiers and
                  campaign details.
                </li>
              </ul>
              <p>
                You choose whether to submit information. Missing required
                details can prevent us from responding or arranging a booking.
                Please leave out passwords, payment details and sensitive
                personal information.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use",
          title: "How we use information",
          body: (
            <>
              <p>
                We use your details to answer questions, arrange consultations,
                review applications, prepare proposals, deliver agreed work and
                maintain client and billing records. We also protect the website
                against misuse and meet record-keeping duties.
              </p>
              <p>
                Optional analytics show which pages people use. Marketing
                measurement helps connect enquiries to campaigns. You can
                decline either category and still contact us or request a booking. An enquiry
                does not subscribe you to marketing messages.
              </p>
            </>
          ),
        },
        {
          id: "lawful-bases",
          title: "Legal grounds for processing",
          body: (
            <ul>
              <li>
                <strong>Contract and requested steps.</strong> We use necessary
                details to prepare a quote you request or fulfil our agreement
                with you.
              </li>
              <li>
                <strong>Legitimate interests.</strong> We handle general
                correspondence, coordinate work with business contacts and
                protect our systems where these interests are balanced against
                your rights.
              </li>
              <li>
                <strong>Legal obligations.</strong> These include keeping
                required tax and accounting records.
              </li>
              <li>
                <strong>Consent.</strong> You choose whether to allow analytics
                and marketing measurement. Permission for direct marketing is
                separate. You can withdraw consent at any time without affecting
                earlier lawful processing.
              </li>
            </ul>
          ),
        },
        {
          id: "business-systems",
          title: "Information sharing and service providers",
          body: (
            <>
              <p>
                Zoho CRM handles enquiries and client records. Zoho Bookings
                handles scheduling, and email providers including Zoho Mail
                handle correspondence. Our website host processes
                technical requests. If you use WhatsApp, Meta handles your
                number and messages under its terms.
              </p>
              <p>
                With your permission, Google Analytics processes usage data.
                Marketing consent allows campaign details to accompany a request
                into our CRM. See the <a href="/cookie-policy">Cookie Policy</a>{" "}
                for advertising providers and controls.
              </p>
              <p>
                We may also share relevant records with professional advisers or
                public authorities where legally required or necessary to
                protect legal rights.
              </p>
            </>
          ),
        },
        {
          id: "international-transfers",
          title: "International data transfers",
          body: (
            <p>
              Our providers may process information outside Kenya. A transfer
              requires a lawful condition under Kenyan law, such as appropriate
              safeguards, a permitted necessity or valid consent. Additional
              restrictions apply to sensitive data. Contact us to ask where a
              particular service processes information and which protections
              apply.
            </p>
          ),
        },
        {
          id: "retention",
          title: "Data retention and security",
          body: (
            <>
              <p>
                We keep correspondence while handling your request and relevant
                follow-up. For project and financial records, retention depends
                on the agreement, statutory record duties and any outstanding
                claims. You can ask us when a particular record is due for deletion or
                anonymisation.
              </p>
              <p>
                We use HTTPS, keep integration credentials on the server and
                limit repeated requests to protect our systems. No online
                service can guarantee complete security.
              </p>
            </>
          ),
        },
        {
          id: "nia",
          title: "AI and digital assistance",
          body: (
            <p>
              Nia sends your messages and relevant chat history to Anthropic’s
              Claude service to prepare answers. Responses can contain mistakes.
              Check important details with our team. Nia provides information
              and does not decide your eligibility for services. See our{" "}
              <a href="/terms-of-service#nia">
                terms for interactive experiences
              </a>
              .
            </p>
          ),
        },
        {
          id: "your-rights",
          title: "Your privacy rights",
          body: (
            <>
              <p>
                You can ask how your data is used, request access, object to
                processing including direct marketing, and request correction or
                deletion. Where applicable, you can restrict processing, request
                a portable copy or challenge a significant automated decision
                and ask for human review.
              </p>
              <p>
                Use the <a href="#contact">contact details below</a> to make a request or withdraw consent. We may
                need to verify your identity. You may also{" "}
                <a href="https://www.odpc.go.ke/file-a-complaint/">
                  file a complaint directly with Kenya’s Office of the Data
                  Protection Commissioner
                </a>
                .
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
