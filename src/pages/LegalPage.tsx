import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  ShieldCheck,
} from "lucide-react";

import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";
import { COMPANY_INFO } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const BRAND_NAME = "ADYANTA Technologies";
const DEFAULT_EMAIL = "adyantatechnologiespvtltd@gmail.com";
const DEFAULT_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";
const POLICY_LAST_UPDATED = "5 November 2026";
const LEGAL_HERO_IMAGE =
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1920&auto=format&fit=crop";

type LegalPageType = "privacy" | "terms" | "refund" | "cookie";

interface LegalPageProps {
  type: LegalPageType;
}

const contentMap: Record<
  LegalPageType,
  {
    title: string;
    path: string;
    date: string;
    summary: string;
    badge: string;
    body: string[];
  }
> = {
  privacy: {
    title: "Privacy Policy",
    path: "/privacy-policy",
    date: `Last Updated: ${POLICY_LAST_UPDATED}`,
    summary:
      "Learn how ADYANTA Technologies handles personal information submitted through its website, enquiry forms, project quotation requests, recruitment channels and business communications, in accordance with applicable Indian privacy and information-technology laws.",
    badge: "Privacy & Data Protection",
    body: [
      "Who We Are: ADYANTA Technologies is the business and website name used for software development, technology consulting and related services. The legal person or entity responsible for a particular commercial engagement will be identified in the applicable proposal, signed agreement, Statement of Work (SOW) or tax invoice. For questions about this website privacy policy, contact adyantatechnologiespvtltd@gmail.com.",
      "Scope: This policy applies to personal information collected through the ADYANTA website, contact and quote forms, career or application forms, support channels, business email and other interactions that expressly refer to this policy. A separate client contract or privacy notice may apply to a specific product, hosted application or engagement.",
      "Information We May Collect: Depending on how you interact with us, we may collect your name, business name, designation, email address, telephone number, city or country, enquiry details, project requirements, information included in attachments, recruitment details voluntarily submitted by candidates, and records of communications. We may also collect limited technical information such as IP address, browser and device details, approximate location derived from network information, pages viewed, referral source, timestamps and diagnostic or security logs.",
      "How We Use Information: We use information to respond to enquiries, assess project requirements, prepare proposals and quotations, communicate with clients and candidates, deliver and support contracted services, maintain business records, protect our website and systems, prevent misuse, resolve disputes, improve website performance and comply with applicable legal obligations.",
      "Consent and Other Permitted Grounds: Where applicable law requires consent, we will request it for the stated purpose and provide a reasonable way to withdraw it. Information may also be processed where permitted or required by applicable law, including for steps requested before entering into a contract, performance of an agreement, compliance with legal obligations or other lawful purposes recognised by applicable law. We do not treat a website enquiry as consent for unrelated marketing.",
      "Sharing and Service Providers: We do not sell personal information as a business model. We may share information with personnel who need it for their work, hosting and infrastructure providers, business email providers, analytics or form-service providers, payment or accounting providers, professional advisers and public authorities where legally required. Service providers should receive only information reasonably necessary for their assigned task and be subject to appropriate confidentiality, security and contractual safeguards.",
      "International Processing: Some infrastructure or service providers may process or access information from locations outside India. Where this occurs, we will take steps required by applicable Indian law and the relevant contractual or regulatory requirements. A client engagement may also specify data-location, transfer or hosting restrictions that take precedence for that engagement to the extent lawful.",
      "Retention and Deletion: We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, the relevant business relationship, security and dispute-management needs, and applicable record-retention requirements. When information is no longer required, we will take reasonable steps to delete or anonymise it, subject to lawful retention requirements and routine backup or archival cycles.",
      "Your Requests and Grievances: Subject to applicable law and verification of identity, you may request access to information about processing, correction or updating of inaccurate information, erasure where retention is no longer required, withdrawal of consent where processing relies on consent, or assistance with a grievance. Requests may be sent to adyantatechnologiespvtltd@gmail.com with the subject line 'Privacy Request'. We may need reasonable information to verify the request and protect another person's information. Rights and procedures will be applied in accordance with the provisions in force at the relevant time.",
      "Children's Information: Our website and business services are intended for businesses, professionals and individuals capable of making relevant enquiries. We do not knowingly seek personal information from children in a manner prohibited by applicable law. A parent or lawful guardian who believes a child has submitted information may contact us so that the matter can be reviewed.",
      "Security: We use reasonable technical and organisational measures appropriate to the nature of the information and the risks involved. No website, transmission method or storage system can be guaranteed to be completely secure. Please avoid sending passwords, payment-card details, government identity numbers or sensitive personal information through a general enquiry form unless we have specifically requested it through an appropriate secure process.",
      "Changes to This Policy: We may update this policy to reflect changes in our services, website technology or applicable law. The revised version will be published on this page with an updated review date. Material changes may also be communicated through an appropriate channel where required by law.",
    ],
  },
  terms: {
    title: "Terms of Service",
    path: "/terms",
    date: `Last Updated: ${POLICY_LAST_UPDATED}`,
    summary:
      "These terms govern access to the ADYANTA Technologies website and provide the general conditions for software development, technology consulting, implementation, maintenance and related professional services. Engagement-specific terms are recorded in the applicable written agreement.",
    badge: "Terms & Conditions",
    body: [
      "Business Identity: ADYANTA Technologies is the business and website name used to present software engineering and technology services. The legal contracting party, its constitution and applicable billing details will be identified in the proposal, purchase order acceptance, signed agreement, SOW or invoice for the relevant engagement. Nothing on this website by itself represents that a particular company registration, licence, certification or statutory approval exists.",
      "Acceptance and Scope: By using this website, you agree to use it lawfully and in accordance with these website terms. These website terms do not, by themselves, create a software development contract or guarantee that a project request will be accepted. The scope, deliverables, milestones, fees, timelines, acceptance criteria, support commitments and other project-specific obligations will be stated in a written proposal, SOW, purchase order or service agreement accepted by the relevant parties.",
      "Order of Precedence: If a signed agreement, SOW or accepted proposal contains terms that conflict with these general website terms, the engagement-specific document will govern that engagement to the extent of the conflict, subject to mandatory applicable law. A change to project scope, deliverables or timeline should be recorded and approved in writing by the parties.",
      "Client Responsibilities: The client must provide accurate requirements, timely decisions, approvals, content, credentials, access, test data and other dependencies reasonably required for delivery. The client is responsible for ensuring it has the rights and permissions needed for materials, data, software and instructions it supplies, and for maintaining appropriate backups of its own systems unless backup services are expressly included in the SOW.",
      "Fees, Taxes and Payment: Fees, payment milestones, advance amounts, invoice dates, applicable taxes and payment methods will be set out in the accepted commercial proposal, SOW or invoice. Taxes will be charged and reported as required by applicable law and the tax status of the contracting party. A quotation is valid only for the period stated in it; where no validity period is stated, it may be revised before acceptance if the scope, assumptions or costs change.",
      "Delivery and Dependencies: Project schedules are estimates based on the scope and dependencies recorded in the SOW. Delays in client inputs, approvals, third-party services, hosting, domain access, regulatory decisions or events beyond reasonable control may require a revised delivery schedule. We will communicate material delivery risks and proposed adjustments through the agreed project channel.",
      "Intellectual Property: Each party retains ownership of materials, software, tools, libraries, templates, know-how and intellectual property it owned or developed independently of the engagement. Ownership or licence rights in custom deliverables, source code, designs and documentation created specifically for a client will be governed by the applicable SOW or written agreement. Unless that document expressly states otherwise, transfer or handover of agreed custom deliverables may be conditional on payment of all undisputed amounts due for those deliverables. Third-party and open-source components remain subject to their respective licences. No rights in third-party materials are transferred beyond the rights available under those licences.",
      "Confidentiality and Data: Each party must use the other party's confidential information only for the relevant engagement, protect it with reasonable care and disclose it only to personnel or service providers who need it and are subject to appropriate confidentiality obligations, or where disclosure is legally required. Personal data handled for a client project may be subject to a separate data-processing, security or confidentiality agreement.",
      "Website and Third-Party Services: Website content is provided for general business information and may be updated without notice. Links, APIs, cloud platforms, payment gateways, software packages and other third-party services are controlled by their respective providers and may be subject to separate terms, availability limits, charges or changes. Unless expressly included in the SOW, third-party subscription, hosting, domain, licence, messaging and usage charges are not included in ADYANTA service fees.",
      "Acceptable Use: You must not misuse the website, attempt unauthorised access, interfere with its operation, introduce malicious code, infringe another person's rights, submit unlawful content or use our services for an unlawful purpose. We may restrict access where reasonably necessary to protect the website, users, clients or systems, while complying with applicable law and contractual obligations.",
      "Warranties and Service Commitments: Any project warranty, defect-correction period, service level, uptime commitment, response time or support coverage must be expressly stated in the applicable SOW or service agreement. Except for commitments expressly given in writing and rights that cannot lawfully be excluded, the website and general information are provided without a guarantee that they will be uninterrupted, error-free or suitable for every specific purpose.",
      "Liability: Nothing in these terms excludes or limits liability that cannot be excluded or limited under applicable law. Subject to that restriction and the terms of the applicable SOW, neither party will be liable to the other for indirect or consequential loss that is not recoverable under applicable law. Any project-specific liability cap, exclusions and indemnities should be expressly agreed in the signed engagement documents; no blanket exclusion in these website terms overrides mandatory statutory rights.",
      "Suspension and Termination: An engagement may be paused or terminated only in accordance with its applicable agreement or SOW and applicable law. On termination, the parties will settle fees for work performed, approved expenses and any other amounts payable under the engagement documents, and will address return or deletion of confidential information as required by those documents and law.",
      "Governing Law and Disputes: These website terms and website-related matters are governed by the laws of India. The parties should first attempt to resolve a dispute through good-faith written discussions. If a dispute is not resolved, it may be brought before a court or forum having jurisdiction under applicable Indian law. Any arbitration requirement must be expressly agreed in a valid written agreement; nothing in this clause removes non-waivable consumer or statutory remedies.",
      "Updates: We may revise these website terms when our business, website or legal requirements change. The current version will be published on this page. Continued use after publication of revised website terms will be subject to applicable law and any required notice or acceptance process.",
    ],
  },
  refund: {
    title: "Refund & Commercial Policy",
    path: "/refund-policy",
    date: `Last Updated: ${POLICY_LAST_UPDATED}`,
    summary:
      "This policy explains the general commercial, cancellation, milestone and refund approach for custom software development, implementation, consulting and maintenance engagements supplied by ADYANTA Technologies. The accepted proposal or SOW governs project-specific payment terms.",
    badge: "Commercial Policy",
    body: [
      "Scope and Contract Documents: This policy applies to project enquiries and service engagements unless a signed master agreement, proposal, SOW, purchase order or other written contract contains a different lawful arrangement. The relevant document will identify the contracting party, approved scope, milestones, fees, taxes, payment schedule and any project-specific cancellation or refund terms.",
      "Quotation and Approval: Work begins only after the scope, commercial terms and required approvals have been accepted by the parties. Estimates may change where requirements, assumptions, third-party costs or project dependencies change. Any material change should be documented and approved before the additional work is undertaken, except for urgent work separately authorised by the client.",
      "Milestone Payments: Payments may be linked to discovery, planning, design, development, testing, deployment, handover or ongoing support milestones. The amount and due date for each milestone will be recorded in the accepted proposal or SOW. An advance payment is adjusted against the agreed work and project costs; it is not automatically treated as wholly non-refundable in every circumstance.",
      "Client Cancellation: A client requesting cancellation should send written notice to adyantatechnologiespvtltd@gmail.com. On cancellation, the parties will reconcile fees for work completed up to the effective cancellation date, deliverables already supplied, approved non-cancellable third-party charges and other costs expressly agreed in the SOW. Any unearned balance of an advance, after lawful and contractually permitted adjustments, will be refunded or credited as agreed by the parties.",
      "Work Already Started: Discovery, analysis, architecture, design, development, configuration, procurement or resource commitments may create costs once authorised work begins. Charges for completed work and approved commitments may therefore be payable even if the client later chooses not to continue. Any deduction must be reasonable, supported by the engagement records and consistent with the accepted contract and applicable law.",
      "Changes, Delays and Client Dependencies: A request to change scope, pause work or extend a timeline may affect costs and milestone dates. Where progress is delayed because required content, access, feedback, approvals or payments are not provided, the parties will discuss a revised schedule and any reasonable additional costs before proceeding. A pause does not automatically create a right to a full refund for work already performed or costs already committed.",
      "Defects and Remediation: If a delivered item materially fails to meet an acceptance criterion expressly recorded in the SOW, the client should notify us in writing with sufficient detail and supporting evidence within the review or warranty period stated in that document. We will review the issue and, where it is within the agreed scope and our responsibility, work toward correction in accordance with the SOW. New requirements, third-party failures, unauthorised changes or issues outside the agreed scope may be treated as additional work.",
      "Refund Processing: Where a refund is approved, it will ordinarily be made through the original payment method where reasonably available, or another method agreed with the payer. Processing time may depend on banks and payment service providers. Applicable tax adjustments, credit notes or other invoice records will be handled as required by law. We will communicate the approved amount and any documented adjustment to the client.",
      "Third-Party Charges: Domain registration, hosting, cloud usage, software licences, SMS or email credits, payment gateway charges and other third-party products or services may be governed by the third party's own cancellation and refund rules. We will identify such costs in the proposal where reasonably practicable. Amounts already paid to a third party and not recoverable from that provider may be treated as committed project costs where the client approved them and applicable law permits.",
      "Statutory Rights: Nothing in this policy is intended to waive or restrict a right or remedy that cannot lawfully be waived or restricted, including rights available to a consumer under applicable law. Where a mandatory legal requirement conflicts with this policy or a project document, the mandatory requirement will prevail.",
      "Refund and Billing Contact: For a cancellation, billing query or refund request, email adyantatechnologiespvtltd@gmail.com and include the proposal or invoice reference, project name, payment date and reason for the request. Please do not include full payment-card details or passwords in the email.",
    ],
  },
  cookie: {
    title: "Cookie & Tracking Policy",
    path: "/cookie-policy",
    date: `Last Updated: ${POLICY_LAST_UPDATED}`,
    summary:
      "Understand how the ADYANTA Technologies website may use cookies, browser storage and similar technologies for essential functionality, preferences, security, analytics and website improvement, and how visitors can manage optional tracking.",
    badge: "Cookies & Website Tracking",
    body: [
      "About This Policy: This policy explains how cookies and similar technologies may be used on the ADYANTA Technologies website. The exact technologies active on a particular page can change as website features and service providers change. The website operator should keep this policy and any cookie-consent controls aligned with the technologies actually deployed.",
      "What Cookies Are: Cookies are small text files stored by a browser. Similar technologies may include local storage, session storage, pixels, tags, SDKs and log identifiers. They can help a website remember settings, maintain security, understand usage and measure performance.",
      "Strictly Necessary Technologies: These may support core website functions such as navigation, security, form submission, load balancing, session continuity and remembering a privacy choice. Where permitted by law, these technologies may operate without optional analytics or marketing consent because they are needed to provide a function requested by the visitor.",
      "Preferences and Functionality: These technologies may remember choices such as display preferences or other settings. If disabled, some convenience features may not work as expected, but the website should remain usable for its essential purpose where technically possible.",
      "Analytics and Performance: If analytics tools are enabled, they may collect information such as pages visited, approximate usage patterns, device or browser information, referral sources and interaction events. Such information is used to understand website performance and improve content and user experience. Analytics technologies should be activated and configured in accordance with the consent and notice requirements applicable to the visitor and the technology used.",
      "Advertising and Embedded Content: If advertising pixels, video embeds, maps, chat tools, social widgets or other third-party content are added, those providers may use their own cookies or similar technologies. Their processing is governed by their own privacy and cookie notices. Optional advertising or cross-site tracking should not be activated unless the required notice and consent arrangements are in place.",
      "Cookie Choices and Withdrawal: Where a cookie banner or preference tool is provided, visitors can use it to accept, reject or manage optional categories and later change their choice through the available settings link. Withdrawing consent should be as easy as giving it, where required by applicable law. Browser settings can also be used to block or delete cookies, although blocking essential technologies may affect website functionality.",
      "Third-Party Providers: The website may rely on hosting, security, analytics, embedded-content or form-service providers. Their technologies and retention practices are governed by their respective documentation and settings. We aim to use only services needed for the website's stated purposes and to configure them appropriately.",
      "Retention: Cookie lifetimes vary by purpose and provider. Session cookies generally expire when the browser session ends; persistent cookies remain until their configured expiry or deletion by the visitor. The website operator should periodically review cookie inventories and remove tags or storage that are no longer required.",
      "Policy Updates: We may update this policy when website technologies, service providers or legal requirements change. The current version and review date will be published on this page.",
    ],
  },
};

const legalLinks: {
  type: LegalPageType;
  label: string;
  path: string;
}[] = [
  { type: "privacy", label: "Privacy Policy", path: "/privacy-policy" },
  { type: "terms", label: "Terms of Service", path: "/terms" },
  {
    type: "refund",
    label: "Refund & Commercial Policy",
    path: "/refund-policy",
  },
  { type: "cookie", label: "Cookie & Tracking Policy", path: "/cookie-policy" },
];

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const item = contentMap[type];
  const companyEmail = COMPANY_INFO.email || DEFAULT_EMAIL;
  const companyAddress = COMPANY_INFO.location || DEFAULT_ADDRESS;

  const pageUrl = `${SITE_URL}${item.path}`;
  const pageTitle = `${item.title} | ${BRAND_NAME}`;

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageTitle,
    description: item.summary,
    inLanguage: "en-IN",
    isPartOf: {
      "@type": "WebSite",
      name: BRAND_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
      email: companyEmail,
      address: {
        "@type": "PostalAddress",
        streetAddress: companyAddress,
        addressCountry: "IN",
      },
    },
    about: {
      "@type": "Thing",
      name: item.title,
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title={pageTitle}
        description={item.summary}
        canonicalPath={item.path}
        type="website"
        ogImageAlt={`${item.title} | ADYANTA Technologies legal and compliance information`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageSchema).replace(/</g, "\\u003c"),
        }}
      />

      <BreadcrumbHero
        title={item.title}
        subtitle={item.summary}
        badge={item.badge}
        breadcrumbs={[{ label: "Legal" }, { label: item.title }]}
        bgImage={LEGAL_HERO_IMAGE}
      />

      <main id="main-content">
        {/* Legal document and navigation */}
        <section
          aria-labelledby="legal-content-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <article className="lg:col-span-8">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      Legal Document
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                      {item.date}
                    </span>
                  </div>

                  <div className="mt-7 space-y-6">
                    <header>
                      <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                        Legal & Compliance
                      </p>
                      <h1
                        id="legal-content-heading"
                        className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                      >
                        {item.title}
                      </h1>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        This document is intended to explain the general approach followed for the website and related business interactions. A signed client agreement or SOW may contain additional terms for a specific engagement, subject always to applicable law.
                      </p>
                    </header>

                    <div className="space-y-5">
                      {item.body.map((paragraph, index) => {
                        const separatorIndex = paragraph.indexOf(":");

                        if (separatorIndex > 0) {
                          const heading = paragraph.slice(0, separatorIndex + 1);
                          const content = paragraph.slice(separatorIndex + 1);

                          return (
                            <p
                              key={`${type}-${index}`}
                              className="text-sm leading-7 text-muted-foreground"
                            >
                              <strong className="font-semibold text-foreground">
                                {heading}
                              </strong>
                              {content}
                            </p>
                          );
                        }

                        return (
                          <p
                            key={`${type}-${index}`}
                            className="text-sm leading-7 text-muted-foreground"
                          >
                            {paragraph}
                          </p>
                        );
                      })}
                    </div>

                    {/* Business and contracting information */}
                    <section
                      aria-labelledby="corporate-information-heading"
                      className="border-t border-border pt-7"
                    >
                      <div className="mb-4 flex items-center gap-2">
                        <ShieldCheck
                          className="h-5 w-5 text-amber-500"
                          aria-hidden="true"
                        />
                        <h2
                          id="corporate-information-heading"
                          className="font-display text-lg font-bold text-foreground"
                        >
                          Business & Contact Information
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-border bg-muted/30 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Business / Brand Name
                          </span>
                          <p className="mt-1 text-xs font-semibold text-foreground">
                            {BRAND_NAME}
                          </p>
                        </div>

                        <div className="rounded-lg border border-border bg-muted/30 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Contracting Entity
                          </span>
                          <p className="mt-1 text-xs leading-5 text-foreground">
                            As identified in the applicable signed proposal, agreement, SOW or invoice.
                          </p>
                        </div>

                        <div className="rounded-lg border border-border bg-muted/30 p-4 sm:col-span-2">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Business Address
                          </span>
                          <p className="mt-1 text-xs leading-5 text-foreground">
                            {companyAddress}
                          </p>
                        </div>

                        <div className="rounded-lg border border-border bg-muted/30 p-4 sm:col-span-2">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Privacy, Legal & Billing Queries
                          </span>
                          <a
                            href={`mailto:${companyEmail}`}
                            className="mt-1 inline-block break-all text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                          >
                            {companyEmail}
                          </a>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </article>

              <aside className="lg:col-span-4">
                <div className="sticky top-28 space-y-6">
                  <section
                    aria-labelledby="legal-navigation-heading"
                    className="rounded-xl border border-border bg-card p-6 shadow-sm"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Legal Center
                      </span>
                      <h2
                        id="legal-navigation-heading"
                        className="font-display text-lg font-bold text-foreground"
                      >
                        Legal & Compliance Documents
                      </h2>
                    </div>

                    <nav
                      aria-label="Legal document navigation"
                      className="mt-5 space-y-2"
                    >
                      {legalLinks.map((legalLink) => {
                        const isActive = legalLink.type === type;

                        return (
                          <Link
                            key={legalLink.type}
                            to={legalLink.path}
                            aria-current={isActive ? "page" : undefined}
                            className={
                              isActive
                                ? "inline-flex w-full items-center justify-between rounded-md bg-amber-500 px-4 py-2.5 text-xs font-bold text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                                : "inline-flex w-full items-center justify-between rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                            }
                          >
                            {legalLink.label}
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </nav>
                  </section>

                  <section className="rounded-xl border border-border bg-card p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="font-display text-lg font-bold text-foreground">
                          Engagement-Specific Terms
                        </h2>
                        <p className="mt-2 text-xs leading-6 text-muted-foreground">
                          Project proposals, Statements of Work, purchase orders and signed service agreements may specify additional scope, delivery, payment, intellectual-property, security and support terms. Those documents should be reviewed before work is authorised.
                        </p>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      Need Clarification?
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                      Contact ADYANTA Technologies
                    </h2>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      For privacy requests, legal questions, billing clarifications or project requirements, contact our team through the official channels.
                    </p>
                    <div className="mt-5 flex flex-col gap-2">
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                      >
                        Contact ADYANTA
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/get-a-quote"
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                      >
                        Get a Project Quote
                      </Link>
                    </div>
                  </section>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Internal navigation */}
        <section
          aria-labelledby="legal-explore-heading"
          className="border-t border-border/60 bg-card py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                  Explore More
                </p>
                <h2
                  id="legal-explore-heading"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Explore ADYANTA Technologies
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Explore our software services, verified portfolio, technology capabilities and contact options.
                </p>
              </div>

              <nav
                aria-label="Legal page related navigation"
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Software Services
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/technology"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Technology Ecosystem
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                >
                  Verified Portfolio
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-between rounded-lg bg-amber-500 px-4 py-3 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  Contact ADYANTA
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </nav>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="border-t border-border/60 bg-background py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
              From Origin to Infinity
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Need Help With a Technology Engagement?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Connect with ADYANTA Technologies to discuss your software development, enterprise technology, AI automation, cloud, cybersecurity or digital transformation requirements.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-amber-500 bg-card px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
              >
                Contact ADYANTA
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LegalPage;
