import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/app/components/ui/Container";
import { createPageMetadata } from "@/app/lib/metadata";
import { SITE_CONFIG } from "@/app/lib/constants";
import { generateBreadcrumbSchema } from "@/app/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "TableTurnerr's privacy policy: how we collect, use, and protect your information when you use our review-automation software, including SMS/text messaging data.",
  path: "/privacy",
});

const LAST_UPDATED = "December 29, 2026";

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Privacy Policy", url: `${SITE_CONFIG.url}/privacy` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      {/* Breadcrumb */}
      <div className="bg-cream pt-24 sm:pt-28 md:pt-36">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-warm-gray">
              <li>
                <Link
                  href="/"
                  className="hover:text-charcoal transition-colors"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <span className="text-charcoal font-medium">
                  Privacy Policy
                </span>
              </li>
            </ol>
          </nav>
        </Container>
      </div>

      {/* Content */}
      <section className="bg-cream pt-10 pb-16 md:pt-14 md:pb-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] tracking-tight text-charcoal mb-4">
              Privacy Policy
            </h1>
            <p className="text-warm-gray text-sm mb-12">
              Last updated: {LAST_UPDATED}
            </p>

            <div className="prose-legal space-y-10 text-warm-gray text-[1.0625rem] leading-relaxed">
              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  1. Introduction
                </h2>
                <p>
                  TABLETURNERR LLC, doing business as TableTurnerr
                  (&quot;we,&quot; &quot;us,&quot; or
                  &quot;our&quot;) operates the website{" "}
                  <Link
                    href={SITE_CONFIG.url}
                    className="text-charcoal underline underline-offset-2 hover:text-accent transition-colors"
                  >
                    tableturnerr.com
                  </Link>{" "}
                  and provides review-automation software for home-service
                  businesses that sends review requests to their customers by SMS
                  and email and reports the results. This Privacy Policy explains
                  how we collect, use, disclose, and safeguard your information
                  when you visit our website or use our software.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  2. Information We Collect
                </h2>

                <h3 className="font-display font-medium text-lg text-charcoal mt-5 mb-2">
                  2.1 Information You Provide
                </h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong className="text-charcoal">Contact forms:</strong>{" "}
                    Name, email address, phone number, business name, and any
                    details you include in your message.
                  </li>
                  <li>
                    <strong className="text-charcoal">Account &amp; usage:</strong>{" "}
                    Business details and the credentials or authorization needed
                    to connect your CRM or field service platform so the Service
                    can operate.
                  </li>
                  <li>
                    <strong className="text-charcoal">
                      Your customers&apos; contact data:
                    </strong>{" "}
                    To send review requests on your behalf, we process the
                    customer names, phone numbers, and email addresses you provide
                    or that flow in from your connected CRM. We handle this data
                    as your service provider, on your instructions, and do not use
                    it for our own marketing.
                  </li>
                  <li>
                    <strong className="text-charcoal">Blog comments:</strong>{" "}
                    If you interact with our blog, we may collect your name and
                    email address.
                  </li>
                </ul>

                <h3 className="font-display font-medium text-lg text-charcoal mt-5 mb-2">
                  2.2 Information Collected Automatically
                </h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong className="text-charcoal">Usage data:</strong>{" "}
                    Pages visited, time spent on pages, referring URLs, and
                    navigation paths.
                  </li>
                  <li>
                    <strong className="text-charcoal">Device data:</strong>{" "}
                    Browser type, operating system, device type, screen
                    resolution, and IP address.
                  </li>
                  <li>
                    <strong className="text-charcoal">
                      Cookies and similar technologies:
                    </strong>{" "}
                    We use cookies, pixels, and local storage to improve your
                    experience and analyze site traffic. See Section 6 for
                    details.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  3. How We Use Your Information
                </h2>
                <p className="mb-3">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Respond to inquiries and provide customer support.
                  </li>
                  <li>
                    Provide, operate, and improve the Service, including sending
                    review requests to your customers on your behalf.
                  </li>
                  <li>
                    Send service-related communications, project updates, and
                    invoices.
                  </li>
                  <li>
                    Improve our website, services, and user experience.
                  </li>
                  <li>
                    Analyze website traffic and usage patterns.
                  </li>
                  <li>
                    Comply with legal obligations and protect our rights.
                  </li>
                </ul>
                <p className="mt-3">
                  We do not sell your personal information to third parties.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  4. How We Share Your Information
                </h2>
                <p className="mb-3">
                  We may share your information in the following circumstances:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong className="text-charcoal">
                      Service providers:
                    </strong>{" "}
                    Third-party vendors that help us operate our business, such
                    as hosting providers, analytics platforms, email services,
                    and payment processors.
                  </li>
                  <li>
                    <strong className="text-charcoal">
                      Integrated platforms:
                    </strong>{" "}
                    To operate the Service, we exchange data with the platforms
                    you authorize, such as your CRM or field service software
                    (e.g., Jobber, Housecall Pro, ServiceTitan), Google (for
                    Google reviews and your Google Business Profile), and SMS/email delivery
                    providers.
                  </li>
                  <li>
                    <strong className="text-charcoal">
                      Legal requirements:
                    </strong>{" "}
                    When required by law, regulation, legal process, or
                    governmental request.
                  </li>
                  <li>
                    <strong className="text-charcoal">
                      Business transfers:
                    </strong>{" "}
                    In connection with a merger, acquisition, or sale of assets,
                    your information may be transferred as part of that
                    transaction.
                  </li>
                </ul>
                <p className="mt-4">
                  Our SMS-specific handling and sharing practices are described
                  in the <a href="#sms-privacy" className="text-charcoal underline underline-offset-2 hover:text-accent transition-colors">SMS and Mobile Information</a> section below.
                </p>
              </section>

              <section id="sms-privacy" className="scroll-mt-28">
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  SMS and Mobile Information
                </h2>
                <p>
                  If you opt in to receive text messages from TableTurnerr LLC,
                  we collect and use your mobile number, consent record, message
                  content, and messaging activity to provide the SMS program you
                  requested. Depending on the consent you provide, messages may
                  include inquiry responses, account and service updates,
                  customer-support communications, and requests for honest
                  feedback or reviews.
                </p>
                <p className="mt-4">
                  Message frequency varies. Automated feedback or review-request
                  sequences contain no more than three messages per service
                  interaction. Message and data rates may apply. You may reply
                  STOP to opt out or HELP for assistance.
                </p>
                <p className="mt-4">
                  No mobile information will be shared with third parties or
                  affiliates for marketing or promotional purposes. Information
                  may be shared with subcontractors and service providers that
                  support delivery of our messaging program, such as
                  telecommunications carriers and messaging-platform providers,
                  solely as necessary to provide those services on our behalf.
                  All other use-case categories exclude text-message originator
                  opt-in data and consent; this information will not be shared
                  with third parties for their own marketing or promotional
                  purposes.
                </p>
                <p className="mt-4">
                  We retain SMS consent records and messaging activity for as
                  long as reasonably necessary to provide the requested program,
                  demonstrate compliance, resolve disputes, and satisfy legal
                  obligations.
                </p>
                <p className="mt-4">
                  Consent collected on this website authorizes only
                  communications from TABLETURNERR LLC. It does not authorize an
                  independent client to send messages under the client&apos;s own
                  brand. Each client is responsible for its own brand and
                  campaign registration, consent collection and records,
                  disclosures, opt-out handling, and messaging compliance.
                </p>
                <p className="mt-4">
                  A client&apos;s use of a TableTurnerr-managed account, TextGrid
                  subaccount, or other messaging infrastructure does not transfer
                  TableTurnerr website consent to that client. Client-specific
                  consent must identify the relevant client or brand and the
                  messaging program for which consent is obtained.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  5. Data Retention
                </h2>
                <p>
                  We retain your personal information for as long as necessary to
                  fulfill the purposes outlined in this policy, maintain our
                  business records, comply with legal obligations, resolve
                  disputes, and enforce our agreements. When your data is no
                  longer needed, we securely delete or anonymize it.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  6. Cookies and Tracking Technologies
                </h2>
                <p className="mb-3">
                  Our website uses cookies and similar technologies to:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Remember your preferences and settings.
                  </li>
                  <li>
                    Understand how you use our website.
                  </li>
                  <li>
                    Measure the effectiveness of our marketing efforts.
                  </li>
                </ul>
                <p className="mt-3">
                  If you turn on Analytics in Privacy choices, we use Google
                  Analytics to count visits and see where they come from. It sets
                  cookies, and we do not use it for advertising. It stays off
                  until you choose it, and you can turn it off again at any time
                  through the Privacy choices link at the bottom of each page.
                </p>
                <p className="mt-3">
                  You can control cookies through your browser settings. Disabling
                  certain cookies may affect website functionality.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  7. Third-Party Services
                </h2>
                <p>
                  Our website may contain links to third-party websites and
                  services, including social media platforms, partner tools, and
                  analytics providers. We are not responsible for the privacy
                  practices of these third parties. We encourage you to review
                  their privacy policies before providing any personal
                  information.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  8. Data Security
                </h2>
                <p>
                  We implement appropriate technical and organizational measures
                  to protect your personal information against unauthorized
                  access, alteration, disclosure, or destruction. However, no
                  method of transmission over the internet or electronic storage
                  is completely secure, and we cannot guarantee absolute
                  security.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  9. Your Rights
                </h2>
                <p className="mb-3">
                  Depending on your location, you may have the right to:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Access the personal information we hold about you.
                  </li>
                  <li>
                    Request correction of inaccurate or incomplete data.
                  </li>
                  <li>
                    Request deletion of your personal information.
                  </li>
                  <li>
                    Object to or restrict certain processing of your data.
                  </li>
                  <li>
                    Withdraw consent where processing is based on consent.
                  </li>
                </ul>
                <p className="mt-3">
                  To exercise any of these rights, contact us at{" "}
                  <Link
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-charcoal underline underline-offset-2 hover:text-accent transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </Link>
                  .
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  10. Children&apos;s Privacy
                </h2>
                <p>
                  Our website and services are not directed at individuals under
                  the age of 16. We do not knowingly collect personal information
                  from children. If we learn that we have collected information
                  from a child under 16, we will take steps to delete that
                  information promptly.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  11. Changes to This Policy
                </h2>
                <p>
                  We may update this Privacy Policy from time to time. When we
                  do, we will revise the &quot;Last updated&quot; date at the top
                  of this page. We encourage you to review this policy
                  periodically to stay informed about how we protect your
                  information.
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold text-xl text-charcoal mb-3">
                  12. Contact Us
                </h2>
                <p>
                  If you have any questions about this Privacy Policy or our data
                  practices, contact us at:
                </p>
                <div className="mt-3 space-y-1">
                  <p>
                    <strong className="text-charcoal">TableTurnerr</strong>
                  </p>
                  <p>
                    Email:{" "}
                    <Link
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-charcoal underline underline-offset-2 hover:text-accent transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </Link>
                  </p>
                  <p>
                    Phone:{" "}
                    <Link
                      href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                      className="text-charcoal underline underline-offset-2 hover:text-accent transition-colors"
                    >
                      {SITE_CONFIG.phone}
                    </Link>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
