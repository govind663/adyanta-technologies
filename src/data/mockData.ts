import type {
  ServiceItem,
  SolutionItem,
  IndustryItem,
  PortfolioItem,
  InsightArticle,
  LocationItem,
  ChatbotKnowledgeItem,
  LeadItem,
} from "@/types/adyanta";

import {
  ALL_22_SERVICES,
  ALL_21_INDUSTRIES,
} from "./extendedData";

/* -------------------------------------------------------------------------- */
/* COMPANY INFORMATION                                                        */
/* -------------------------------------------------------------------------- */
/**
 * Content records are inputs for page components. Search titles, meta
 * descriptions, canonical URLs, robots directives, visible headings, JSON-LD,
 * sitemaps, and indexability must also be implemented and validated at the
 * rendered-route level. Do not assume this data file alone changes rankings.
 */

const COMPANY_LOGO_URL = import.meta.env.DEV
  ? "/images/logo/logo-icon.svg"
  : "https://drive.google.com/file/d/1EK_mTySVHv_JHD3uz-28LIechkg1D_db/view?usp=sharing";

export const COMPANY_INFO = {
  name: "ADYANTA Technologies Pvt. Ltd.",
  shortName: "ADYANTA",
  tagline: "FROM ORIGIN TO INFINITY",

  logoUrl: COMPANY_LOGO_URL,
  logo: COMPANY_LOGO_URL,

  phone: "+91 90047 63926",
  email: "adyantatechnologiespvtltd@gmail.com",

  location:
    "239P+6MX, Mansarovar Station Rd, Sector 34, Kamothe, Panvel, Maharashtra 410209, India",

  hours: "Mon–Sat, 09:00 AM–07:00 PM IST",

  whatsappUrl: "https://wa.me/919004763926",

  referenceWeb: "https://adyanta.shivshaktiequipments.com/",

  social: {
    linkedin: "https://www.linkedin.com/company/adyanta-technologies",
    facebook: "https://www.facebook.com/adyantatechnologies",
    instagram: "https://www.instagram.com/adyantatechnologies",
    twitter: "https://twitter.com/adyantatech",
    youtube: "https://www.youtube.com/@adyantatechnologies",
  },

  mission:
    "ADYANTA Technologies helps public-sector organizations, municipal bodies, manufacturers, infrastructure companies, and growing businesses solve operational challenges through custom software development, e-governance platforms, enterprise web and mobile applications, ERP and CRM systems, workflow automation, AI-enabled solutions, secure integrations, and cloud engineering. Each engagement begins with understanding the business process and defining a practical technology solution.",

  vision:
    "To become a trusted technology engineering partner for organizations building dependable digital services and modern business operations. ADYANTA's vision is to connect strong engineering foundations with useful, secure, and maintainable digital products — from origin to infinity.",
};

/**
 * Editorial entity profile for company/about content and AI-assisted discovery.
 * Render only the fields that are relevant to the page; keep them consistent
 * with the visible company information and verified business records.
 */
export const COMPANY_ENTITY_PROFILE = {
  entityName: "ADYANTA Technologies Pvt. Ltd.",
  alternateName: "ADYANTA Technologies",
  tagline: "FROM ORIGIN TO INFINITY",
  entityDescription:
    "ADYANTA Technologies Pvt. Ltd. is a software engineering and technology solutions company headquartered in Kamothe, Panvel, Maharashtra, India. Its listed capabilities cover custom software development, enterprise web applications, mobile app development, Laravel and PHP engineering, ERP and CRM platforms, HRMS, e-governance systems, AI solutions, workflow automation, API integration, cloud and DevOps, cybersecurity, and application modernization.",
  primaryAudience: [
    "Municipal corporations and public-sector organizations",
    "Manufacturers, process-equipment companies, and EPC businesses",
    "Real-estate and infrastructure organizations",
    "SMEs, growing businesses, and enterprise teams",
    "Technology startups and product companies",
  ],
  primaryMarkets: [
    "Panvel and Navi Mumbai",
    "Mumbai Metropolitan Region and Maharashtra",
    "Pan-India remote project delivery",
    "International remote engagements where scope and availability are confirmed",
  ],
  positioning:
    "Business-first technology engineering: understand the workflow, define the architecture, build the right digital system, integrate it with approved tools, and support a maintainable release.",
  differentiators: [
    "Business workflow discovery before solution design",
    "Custom platforms shaped around departments, roles, approvals, and data",
    "Public-sector, municipal, industrial, and enterprise use-case experience represented in the supplied portfolio",
    "Practical integration, security, testing, deployment, and documentation considerations",
    "Phased delivery options based on project scope and operational priorities",
  ],
};

/* -------------------------------------------------------------------------- */
/* PORTFOLIO                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Keep portfolio identifiers and slugs stable because they may be referenced
 * by project detail pages, navigation, related content, and SEO metadata.
 *
 * Note:
 * The verified flags are preserved from the supplied source data; this file
 * does not independently audit client relationships, project delivery, current
 * ownership, integrations, or live URLs. Obtain client approval and verify each
 * claim before presenting it as independent proof or publishing sensitive detail.
 */

export const VERIFIED_PORTFOLIO: PortfolioItem[] = [
  {
    id: "port-1",
    slug: "panvel-municipal-corporation-main-portal",
    name: "Panvel Municipal Corporation – Main Portal",
    client: "Panvel Municipal Corporation (PMC)",
    industry: "Government & Municipal",
    projectType: "E-Governance Municipal Portal",
    category: "Government & Municipal",
    technologies: [
      "React",
      "Laravel",
      "MySQL",
      "High-Availability Infrastructure",
      "Accessible Web Design",
    ],
    shortSummary:
      "Municipal information and e-governance portal for civic notices, public information, tender publications, department directories, and digital access to municipal resources.",
    businessProblem:
      "Municipal information can be distributed across departments, notices, documents, and separate communication channels. Citizens and businesses need a clear place to find current civic information, while authorized staff need a manageable publishing process for notices, tenders, and departmental content.",
    projectObjective:
      "Create a centralized municipal web presence that organizes civic information and supports accessible public communication, structured content publishing, tender discovery, and departmental information across desktop and mobile devices.",
    solutionDelivered:
      "The portfolio record describes a municipal portal built around a content-management workflow, role-based publishing permissions, multilingual content publishing, tender archive management, departmental directories, citizen communication workflows, and responsive public-facing pages. The implementation details shown here should be read alongside the live project and the responsible organization’s own information.",
    modules: [
      "Civic Notice Board",
      "E-Tender Repository",
      "Department Directory",
      "Citizen Feedback Pipeline",
      "Accessible UI/UX",
    ],
    workflow:
      "Authorized municipal officer prepares a notice or public-information update -> Designated reviewer checks the content -> Approved material is published or scheduled -> Citizens and businesses browse notices, tender information, and department resources through the public portal.",
    integrations: [
      "Municipal Document Repository",
      "Public Notice Archive",
      "Official SMS Gateway",
    ],
    liveUrl: "https://panvelcorporation.com",
    verified: true,
    featured: true,
  },

  {
    id: "port-2",
    slug: "pmc-fire-brigade-noc-application",
    name: "PMC Fire Brigade NOC Application",
    client: "Panvel Municipal Corporation Fire Department",
    industry: "Public Safety & E-Governance",
    projectType: "Specialized Regulatory Licensing System",
    category: "Government & Municipal",
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "Workflow Engine",
      "Document Verification",
    ],
    shortSummary:
      "Fire NOC application-management system covering building-plan submissions, supporting documents, scrutiny, inspection scheduling, departmental review, application tracking, and certificate workflows.",
    businessProblem:
      "Fire safety approval processes involve drawings, supporting documents, fee details, scrutiny, inspections, and decisions by authorized personnel. Paper-heavy or disconnected steps can make it harder for applicants to understand application status and for departments to coordinate reviews.",
    projectObjective:
      "Digitize the stated Fire NOC lifecycle so applicants and departmental users can move through document submission, scrutiny, inspection, review, and certificate processing with clearer status visibility and traceable administrative actions.",
    solutionDelivered:
      "The project record describes a Laravel-based workflow with structured applications, drawing and document uploads, fee calculation, inspection scheduling, officer review, audit trails, and certificate generation. The listed modules include architect plan upload, scrutiny and inspection, fee calculation, digital certificate generation, and application history.",
    modules: [
      "Architect Plan Upload",
      "Scrutiny & Inspection Workflow",
      "Fee Calculation Engine",
      "Digital Certificate Generation",
      "Application Audit Trail",
    ],
    workflow:
      "Architect or applicant submits building plans and required documents -> Department reviews the submission and assigns the relevant inspection step -> Inspection findings are recorded -> Authorized personnel evaluate the application -> The application proceeds to approval, clarification, or rejection under the applicable departmental process.",
    integrations: [
      "Payment Gateway",
      "SMS Alert Engine",
      "Digital Signature Subsystem",
    ],
    liveUrl: "https://fire.smartpmc.co.in",
    verified: true,
    featured: true,
  },

  {
    id: "port-3",
    slug: "umc-disability-welfare-scheme-portal",
    name: "UMC Disability Welfare Scheme Portal (Divyang Yojana)",
    client: "Ulhasnagar Municipal Corporation (UMC)",
    industry: "Social Welfare & Municipal Governance",
    projectType: "Direct Citizen Welfare Platform",
    category: "Government & Municipal",
    technologies: [
      "React",
      "Laravel",
      "MySQL",
      "Direct Benefit Transfer Pipeline",
    ],
    shortSummary:
      "Citizen-facing disability welfare application portal for registration, document submission, verification, municipal review, beneficiary records, grievance support, and benefit-status tracking.",
    businessProblem:
      "Welfare applicants and their families may face repeated visits, physical paperwork, and uncertainty about application progress. Municipal teams also need a consistent way to review submitted records, coordinate field verification, and maintain beneficiary information with appropriate access controls.",
    projectObjective:
      "Provide an accessible, mobile-first digital workflow for eligible applicants and municipal staff, covering registration, supporting documents, verification, departmental review, and status visibility.",
    solutionDelivered:
      "The supplied project record describes a bilingual citizen portal with accessible registration, document uploads, verification stages, beneficiary tracking, grievance support, and administrative dashboards. Listed modules include UDID-related verification, scheme selection, bank-detail submission, field-verification views, and disbursement-status tracking.",
    modules: [
      "UDID Verification",
      "Welfare Scheme Selector",
      "Bank Detail Submission",
      "Field Verification Dashboard",
      "Disbursement Tracking",
    ],
    workflow:
      "Applicant submits registration details and required documents -> Authorized ward or departmental personnel review the records -> Field verification and any clarification are handled through the configured workflow -> The authorized body processes the application -> The applicant's status is updated according to the portal's permitted process.",
    integrations: [
      "Aadhaar Validation",
      "Bank Account Verification Service",
    ],
    liveUrl: "https://umc.divyangyojana.com",
    verified: true,
    featured: true,
  },

  {
    id: "port-4",
    slug: "umc-marriage-registration-portal",
    name: "UMC Marriage Registration Portal",
    client: "Ulhasnagar Municipal Corporation",
    industry: "Civil Registration & E-Governance",
    projectType: "Statutory Registration Platform",
    category: "Government & Municipal",
    technologies: [
      "Laravel",
      "MySQL",
      "Secure Document Vault",
      "QR Verification",
    ],
    shortSummary:
      "Online marriage-registration workflow for applicant and witness information, supporting documents, preliminary scrutiny, appointment scheduling, notice-period tracking, registrar review, and certificate management.",
    businessProblem:
      "Marriage registration involves information from applicants and witnesses, document checks, appointment coordination, statutory steps, and record maintenance. Poorly coordinated submissions can lead to avoidable follow-up and uncertainty about the next required action.",
    projectObjective:
      "Organize eligible registration activities in a digital workflow that guides applicants through submission while helping authorized municipal staff review documents, schedule registrar activity, and manage records.",
    solutionDelivered:
      "The project record describes a Laravel and MySQL registration platform with a secure document repository, applicant and witness document handling, preliminary scrutiny, registrar scheduling, notice-period tracking, and QR-verifiable certificate functionality, subject to the applicable statutory process.",
    modules: [
      "Applicant & Witness Document Vault",
      "Registrar Appointment Scheduler",
      "Notice Period Tracker",
      "QR-Coded Certificate Generator",
    ],
    workflow:
      "Applicant enters registration details and witness information -> Supporting documents are submitted for preliminary review -> The registrar appointment and notice-period steps are managed as required -> Authorized verification is completed -> The record and certificate are made available according to the applicable process and access permissions.",
    integrations: [
      "SMS Gateway",
      "Municipal Public Record Registry",
    ],
    liveUrl: "https://marriage.rtsumc.com",
    verified: true,
    featured: true,
  },

  {
    id: "port-5",
    slug: "pmc-marriage-registration-portal",
    name: "PMC Marriage Registration Portal",
    client: "Panvel Municipal Corporation",
    industry: "Civil Registration & E-Governance",
    projectType: "Digital Marriage Permission & Registration",
    category: "Government & Municipal",
    technologies: [
      "PHP",
      "Laravel",
      "PostgreSQL/MySQL",
      "Role-Based Access Control",
    ],
    shortSummary:
      "Municipal marriage-permission and registration workflow for online declarations, affidavits, supporting records, objection-period handling, registrar verification, and digital certificate records.",
    businessProblem:
      "Registry teams handle declarations, affidavits, supporting documents, objections, hearings, and official records. A structured digital process can make application stages and authorized actions easier to manage across applicants, ward-level staff, and registrar functions.",
    projectObjective:
      "Provide a consistent online application and administrative workflow for the stated civil-registration process, including status tracking, document scrutiny, objection handling, registrar review, and controlled record access.",
    solutionDelivered:
      "The supplied project record describes a Laravel-based registration workflow with guided application stages, document handling, objection tracking, registrar verification, role-based administrative access, and a digital certificate repository. The record identifies these as the platform's stated modules and workflow capabilities.",
    modules: [
      "Online Application Wizard",
      "Objection Period Workflow",
      "Registrar Verification",
      "Digital Certificate Repository",
    ],
    workflow:
      "Applicant submits the declaration and supporting records -> Authorized staff review the documents -> Any objection or hearing stage is handled under the applicable rules -> The registrar completes the required verification -> The finalized record and certificate are managed through role-controlled access.",
    integrations: [
      "Government Document Locker Integration",
      "SMS Alerts",
    ],
    liveUrl: "https://pmc.marriagepermission.com",
    verified: true,
    featured: true,
  },

  {
    id: "port-6",
    slug: "umc-festival-pandal-registration",
    name: "UMC Festival / Pandal Registration",
    client: "Ulhasnagar Municipal Corporation",
    industry: "Public Administration & Civic Event Management",
    projectType: "Multi-Role Clearance System",
    category: "Government & Municipal",
    technologies: [
      "React",
      "Laravel REST API",
      "MySQL",
      "Geo-tagging",
    ],
    shortSummary:
      "Digital festival and pandal application workflow for event details, location information, multi-department reviews, safety-related checks, and coordinated civic clearance processing.",
    businessProblem:
      "Festival and pandal applications can require coordination between organizers, ward-level personnel, municipal teams, fire services, traffic authorities, and other relevant agencies. Disconnected communication makes it difficult to see which department has reviewed an application and what action remains.",
    projectObjective:
      "Create a centralized application and review workflow that organizes festival information and supports coordinated routing among the relevant municipal and agency stakeholders.",
    solutionDelivered:
      "The project record describes a React and Laravel API-based application workflow with a single-window submission, multi-agency review, consolidated NOC stages, geo-tagging, and an emergency-response registry. Actual approval requirements remain governed by the responsible authorities.",
    modules: [
      "Single-Window Application",
      "Multi-Agency Review",
      "Consolidated NOC Workflow",
      "Emergency Response Registry",
    ],
    workflow:
      "Organizer submits event and pandal information, including the relevant location details -> The application is routed to the required reviewing departments -> Authorized teams record their checks or requests for clarification -> The application progresses through the applicable clearance process -> The final status is recorded for the organizer and administrators.",
    integrations: [
      "Police Ward Mapping",
      "Fire Safety Validation Module",
    ],
    liveUrl: "https://smartumc.com/pandal_app",
    verified: true,
    featured: true,
  },

  {
    id: "port-7",
    slug: "shiv-shakkti-process-equipment",
    name: "Shiv Shakkti Process Equipment",
    client: "Shiv Shakkti Process Equipment Pvt. Ltd.",
    industry: "Industrial & Chemical Engineering",
    projectType: "B2B Industrial Platform & Technical Catalog",
    category: "Industrial & Engineering",
    technologies: [
      "React",
      "Tailwind CSS",
      "Laravel API",
      "SEO Infrastructure",
    ],
    shortSummary:
      "Industrial B2B website and technical catalogue presenting process equipment, engineering applications, product specifications, project information, and enquiry pathways for industrial buyers.",
    businessProblem:
      "Industrial buyers and engineering teams need more than a general company brochure. They often evaluate equipment by application, technical specification, operating requirement, documentation, and supplier capability before initiating a procurement or engineering enquiry.",
    projectObjective:
      "Organize the company's equipment and engineering information into a searchable digital catalogue that helps engineers, procurement teams, EPC contractors, and industrial buyers assess relevant offerings and submit a structured request for quotation.",
    solutionDelivered:
      "The project record describes a React-based industrial platform with structured equipment catalogue pages, engineering specification content, technical information, certification and project-reference sections, and RFQ enquiry workflows connected to the stated engineering enquiry process.",
    modules: [
      "Equipment Catalogue",
      "Engineering Specification Sheets",
      "RFQ Submission Workflow",
      "Project Gallery",
    ],
    workflow:
      "Engineer or procurement visitor explores the relevant equipment category -> Reviews available application and specification information -> Identifies the technical requirement -> Submits an RFQ or enquiry -> The enquiry is routed to the responsible sales or engineering contact for follow-up.",
    integrations: [
      "Engineering Inquiry CRM",
      "Technical Asset Delivery CDN",
    ],
    liveUrl: "http://shivshaktiequipments.com",
    verified: true,
    featured: true,
  },

  {
    id: "port-8",
    slug: "pmc-dog-license-portal",
    name: "PMC Dog License Portal",
    client: "Panvel Municipal Corporation Veterinary Department",
    industry: "Veterinary Public Health & Civic Licensing",
    projectType: "Canine Registration & Rabies Tracking",
    category: "Government & Municipal",
    technologies: [
      "Laravel",
      "MySQL",
      "Microchip ID Tracking",
      "Automated Renewal Alerts",
    ],
    shortSummary:
      "Municipal dog-registration and licensing workflow for pet-owner details, vaccination documents, microchip information, veterinary review, license records, and renewal reminders.",
    businessProblem:
      "Municipal veterinary teams need organized records for pet owners, domestic dogs, vaccination information, identification details, licensing, and renewals. Paper records and fragmented updates can make it difficult to retrieve current information during administrative review.",
    projectObjective:
      "Centralize the stated dog-registration process through an online submission and municipal review workflow, with structured pet records and a digital licensing and renewal process.",
    solutionDelivered:
      "The portfolio record describes a Laravel and MySQL application with pet profiles, vaccination-certificate uploads, microchip information, veterinary-officer review, digital license generation, municipal record management, and renewal notifications.",
    modules: [
      "Vaccination Certificate Upload",
      "Microchip Information",
      "Annual Renewal Notifications",
      "Veterinary Officer Review",
    ],
    workflow:
      "Pet owner submits the dog's profile and supporting vaccination information -> Authorized veterinary personnel review the submitted details -> Any required clarification is handled -> The registration is processed under the municipal workflow -> License and renewal information are maintained in the system.",
    integrations: [
      "Municipal Licensing Ledger",
      "SMS Notification System",
    ],
    liveUrl: "https://dog-license.smartpmc.co.in",
    verified: true,
    featured: false,
  },

  {
    id: "port-9",
    slug: "pmc-cat-license-portal",
    name: "PMC Cat License Portal",
    client: "Panvel Municipal Corporation Veterinary Department",
    industry: "Veterinary Public Health & Civic Licensing",
    projectType: "Feline Registration & Health Records",
    category: "Government & Municipal",
    technologies: [
      "Laravel",
      "MySQL",
      "Vaccination Document Validation",
    ],
    shortSummary:
      "Municipal cat-registration and licensing workflow for pet profiles, owner details, vaccination documentation, veterinary review, and digital license records.",
    businessProblem:
      "A municipal cat-licensing process requires consistent pet and owner information, supporting veterinary documents, verification, and accessible records for future reference. A structured workflow helps separate applicant submissions from authorized municipal review.",
    projectObjective:
      "Provide a clear digital registration journey for pet owners and an organized record-verification process for the municipal veterinary team.",
    solutionDelivered:
      "The supplied project record describes a Laravel and MySQL workflow for pet-profile creation, veterinary-document submission, vaccination information review, civic-officer verification, and digital license access, with the listed payment and notification integration points subject to the live system configuration.",
    modules: [
      "Pet Profile Registry",
      "Veterinary Document Vault",
      "Civic Officer Verification",
      "Digital License Download",
    ],
    workflow:
      "Pet owner enters the cat's profile and owner information -> Supporting veterinary documents are submitted -> Authorized municipal personnel review the record -> The registration is processed -> The digital license record is made available according to the system's access rules.",
    integrations: [
      "Civic Veterinary Registry",
      "Payment & Fee Gateway",
    ],
    liveUrl: "https://cat-license.smartpmc.co.in",
    verified: true,
    featured: false,
  },

  {
    id: "port-10",
    slug: "jett4-data-center-construction",
    name: "Jett4 – Data Center Construction Solutions",
    client: "Jett4 Infrastructure",
    industry: "Critical Infrastructure & Mission-Critical Data Centers",
    projectType: "Enterprise Infrastructure Portal",
    category: "Real Estate & Infrastructure",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "High-Security Hosting",
    ],
    shortSummary:
      "Corporate website for data-center construction and critical-infrastructure engineering, presenting data halls, electrical systems, precision cooling, MEP capabilities, and enterprise consultation pathways.",
    businessProblem:
      "Data-center owners, enterprise technology teams, and infrastructure stakeholders assess complex engineering capability across building services, electrical infrastructure, cooling, cleanroom environments, and mission-critical delivery. A generic corporate site may not communicate these specialist service areas clearly.",
    projectObjective:
      "Create a structured corporate platform that explains the company's data-center and critical-infrastructure capabilities, organizes technical service information, and provides a direct path for qualified project enquiries.",
    solutionDelivered:
      "The portfolio record describes a React and TypeScript corporate platform presenting data-hall engineering, electrical infrastructure, precision cooling, MEP and cleanroom-related capabilities, project information, and executive enquiry workflows.",
    modules: [
      "Infrastructure Capability Matrix",
      "Mission-Critical Engineering Showcase",
      "Safety & Uptime Information",
      "Executive Contact Form",
    ],
    workflow:
      "Enterprise visitor identifies a relevant infrastructure requirement -> Reviews the corresponding capability and service information -> Explores supporting project or technical content -> Submits a consultation enquiry -> The request is directed to the appropriate business contact.",
    integrations: [
      "Executive Sales Pipeline",
      "Confidential Inquiry Routing",
    ],
    liveUrl: "https://www.jett4.com",
    verified: true,
    featured: true,
  },

  {
    id: "port-11",
    slug: "bhairaav-group-builders-developers",
    name: "Bhairaav Group Builders & Developers",
    client: "Bhairaav Group",
    industry: "Real Estate & Premium Urban Development",
    projectType: "Luxury Real Estate Digital Platform",
    category: "Real Estate & Infrastructure",
    technologies: [
      "React",
      "Laravel CMS",
      "MySQL",
      "Virtual Walkthrough Integration",
    ],
    shortSummary:
      "Real-estate project discovery website presenting residential and commercial developments, redevelopment information, amenities, locations, RERA-related details, and buyer enquiry journeys.",
    businessProblem:
      "Property buyers and investors need to compare project information, location, amenities, design, and relevant regulatory disclosures before requesting a site visit. Real-estate businesses also need a consistent method to capture and route project-specific enquiries.",
    projectObjective:
      "Organize property and development information into a project-focused digital experience that supports discovery, location research, compliance-information access, and site-visit or sales enquiries.",
    solutionDelivered:
      "The supplied project record describes a React and Laravel CMS-based platform with property showcases, project galleries, location information, RERA-related content, construction-progress information, lead capture, and CRM-oriented enquiry routing.",
    modules: [
      "Property Showcase",
      "RERA Information",
      "Lead Capture & CRM Gateway",
      "Construction Progress Information",
    ],
    workflow:
      "Visitor discovers a residential or commercial project -> Reviews project details, amenities, location, and available disclosures -> Chooses to enquire or request a site visit -> The enquiry is routed to the relevant real-estate sales team for follow-up.",
    integrations: [
      "Real Estate CRM Integration",
      "Interactive Map Layer",
    ],
    liveUrl: "https://bhairaav.com",
    verified: true,
    featured: true,
  },

  {
    id: "port-12",
    slug: "damian-corporate",
    name: "Damian Corporate",
    client: "Damian Corporate Interiors & Architecture",
    industry: "High-End Corporate Interiors & Commercial Architecture",
    projectType: "Luxury Architecture & Workplace Portfolio",
    category: "Corporate",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Editorial Design System",
    ],
    shortSummary:
      "Corporate portfolio website for workplace interiors and commercial architecture, presenting completed-work imagery, design capabilities, materials, sector experience, and consultation enquiries.",
    businessProblem:
      "Corporate clients evaluating workplace interiors and commercial architecture need to understand a firm's design approach, project range, material choices, craftsmanship, and sector relevance before initiating a consultation.",
    projectObjective:
      "Build an editorial-style digital portfolio that communicates the firm's commercial interior and architecture capabilities, organizes project imagery, and makes consultation enquiries easy to initiate.",
    solutionDelivered:
      "The project record describes a React and TypeScript showcase with curated architectural galleries, material and craftsmanship narratives, client-sector information, high-resolution image delivery, and a consultation enquiry workflow.",
    modules: [
      "Architectural Gallery",
      "Material & Craftsmanship Narratives",
      "Client Sector Index",
      "Consultation Enquiry Workflow",
    ],
    workflow:
      "Prospective client explores the portfolio -> Reviews projects and relevant service or sector information -> Identifies a suitable design requirement -> Submits a consultation enquiry -> The request is routed to the appropriate design contact.",
    integrations: [
      "High-Resolution Image Delivery",
      "Client Inquiry Management",
    ],
    liveUrl: "https://damiancorporate.com",
    verified: true,
    featured: true,
  },
];

/* -------------------------------------------------------------------------- */
/* SERVICES                                                                   */
/* -------------------------------------------------------------------------- */

export const CORE_SERVICES: ServiceItem[] = ALL_22_SERVICES;

/* -------------------------------------------------------------------------- */
/* SOLUTIONS                                                                  */
/* -------------------------------------------------------------------------- */

export const CORE_SOLUTIONS: SolutionItem[] = [
  {
    id: "sol-1",
    slug: "e-governance-citizen-service-platforms",
    title: "E-Governance & Citizen Service Platforms",
    category: "Public Sector Technology",
    overview:
      "ADYANTA's e-governance solution category covers citizen-service portals, municipal application systems, statutory registration workflows, welfare application platforms, regulatory licensing, public information portals, and departmental dashboards. These systems are designed around the actual service journey: citizen submission, document scrutiny, role-based departmental review, authorized decisions, status communication, and controlled record management.",
    businessImpact: [
      "Digital delivery of citizen services through centralized online workflows",
      "Application tracking and structured departmental processing",
      "Audit trails that support accountability and operational governance",
    ],
    architecture:
      "A typical solution can combine a public-facing citizen interface, authenticated departmental workspaces, configurable application states, document upload and review, role-based authorization, notifications, audit history, reports, and integrations with approved payment, identity, messaging, or document systems. The deployment model and security controls must be agreed with the responsible organization.",
    modules: [
      "Citizen Registration",
      "Document Verification",
      "Benefit Processing Workflow",
      "QR-Verifiable Certificate Generation",
      "Departmental MIS Reporting",
    ],
    deploymentModels: [
      "State Data Center (SDC)",
      "Government Private Cloud",
      "Dedicated Server Infrastructure",
    ],
    securityStandards: [
      "Applicable CERT-In Directions",
      "OWASP Top 10 Security Guidance",
      "Multi-Factor Administrative Authentication",
      "Role-Based Authorization",
    ],
    targetAudience:
      "Municipal corporations, urban local bodies, Smart City SPVs, welfare boards, urban development authorities, government departments, public-sector organizations, and implementation partners assessing citizen-facing digital services.",
    faqs: [
      {
        question:
          "Can an e-governance portal connect with existing municipal or government systems?",
        answer:
          "Yes, where the relevant system exposes an approved API or another authorized data-exchange method. An integration assessment should confirm authentication, data ownership, field mapping, consent or legal basis where applicable, rate limits, failure handling, audit requirements, and the authority responsible for each system.",
      },
    ],
  },

  {
    id: "sol-2",
    slug: "business-process-workflow-automation",
    title: "Business Process & Workflow Automation",
    category: "Enterprise Transformation",
    overview:
      "ADYANTA's business process automation solutions digitize repeatable work that currently moves through paper files, spreadsheets, email chains, disconnected applications, or manual follow-ups. Common workflows include internal requests, purchase approvals, document reviews, employee processes, service tickets, task assignments, escalations, and cross-department handovers.",
    businessImpact: [
      "Structured multi-stage approval and operational workflows",
      "Centralized visibility into tasks, approvals, and process bottlenecks",
      "Improved accountability through role-based permissions and activity logs",
    ],
    architecture:
      "A workflow application can model process stages, role and department ownership, approval matrices, conditional transitions, delegation, SLA timers, reminders, escalation rules, supporting documents, audit events, dashboards, and integrations. Automation should preserve necessary human approvals and provide exception handling when a task is incomplete, rejected, delayed, or fails to synchronize.",
    modules: [
      "Workflow Configuration",
      "Role-Based Task Inbox",
      "SLA Escalation Rules",
      "Audit Trail",
      "Automated Document Generation",
    ],
    deploymentModels: [
      "On-Premises Infrastructure",
      "Dedicated Cloud Instance",
      "Hybrid Cloud",
    ],
    securityStandards: [
      "Encryption at Rest Where Supported",
      "Granular Permission Controls",
      "Secure Session Management",
      "Audit Logging",
    ],
    targetAudience:
      "SMEs, enterprise operations teams, manufacturers, EPC contractors, professional service firms, logistics businesses, multi-branch organizations, and departments seeking traceable digital workflows.",
    faqs: [
      {
        question:
          "Can a business workflow keep human approvals while automating routine steps?",
        answer:
          "Yes. A workflow can automatically create tasks, route records, send reminders, validate required information, and escalate overdue items while pausing for decisions by authorized people. Approval roles, delegation, rejection paths, and audit history should reflect the organization's approved process.",
      },
    ],
  },

  {
    id: "sol-3",
    slug: "industrial-b2b-commerce-rfq-systems",
    title: "Industrial B2B Commerce & Technical RFQ Systems",
    category: "Industrial Technology",
    overview:
      "ADYANTA's industrial B2B and RFQ solution category helps manufacturers and engineering businesses present complex products in a structured digital catalogue and convert qualified technical interest into organized enquiries. It can include equipment categories, application information, technical specifications, datasheets, drawings, comparison filters, product enquiries, and request-for-quotation workflows.",
    businessImpact: [
      "Structured capture of engineering and procurement enquiries",
      "Technical specification discovery for industrial products",
      "A clearer transition from product discovery to RFQ submission",
    ],
    architecture:
      "A solution can connect a responsive catalogue interface with product and specification records, technical-document storage, enquiry forms, RFQ routing, CRM or sales workflows, and analytics. Access to confidential drawings or customer-specific documents can be controlled by authentication, enquiry status, role, or other approved business rules.",
    modules: [
      "Technical Specification Filters",
      "Drawing & Datasheet Library",
      "RFQ Submission Workflow",
      "Sales Team Routing",
      "Enquiry Tracking",
    ],
    deploymentModels: [
      "CDN-Enabled Cloud Hosting",
      "Dedicated Enterprise Infrastructure",
    ],
    securityStandards: [
      "TLS Configuration",
      "Abuse and Rate-Limit Controls",
      "Protected Client Communications",
      "Controlled Technical Document Access",
    ],
    targetAudience:
      "Process-equipment manufacturers, chemical and pharmaceutical machinery businesses, industrial suppliers, EPC contractors, exporters, procurement teams, and precision-engineering companies.",
    faqs: [
      {
        question:
          "Can an industrial website capture technical RFQs instead of only general contact enquiries?",
        answer:
          "Yes. An RFQ journey can collect product or equipment selection, application details, capacity or specification requirements, drawings, supporting documents, and contact information, then route the enquiry to the appropriate sales or engineering team. The exact fields depend on the company's products and qualification process.",
      },
    ],
  },
];

export const CORE_INDUSTRIES: IndustryItem[] = ALL_21_INDUSTRIES;

/* -------------------------------------------------------------------------- */
/* INSIGHTS / BLOG                                                            */
/* -------------------------------------------------------------------------- */

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: "art-1",
    slug: "building-sovereign-e-governance-systems-india",
    title:
      "How to Plan a Reliable Municipal E-Governance Portal in India",
    category: "E-Governance",
    author: "ADYANTA Engineering Team",
    publishedDate: "2025-02-15",
    readTime: "4 min read",
    summary:
      "A practical architecture guide for municipal e-governance portals in India, covering citizen journeys, application states, multilingual accessibility, document workflows, departmental approvals, security, integrations, monitoring, and operational ownership.",
    content: `Municipal e-governance software is more than a website with online forms. A useful citizen-service platform connects the public journey to the work performed by the responsible department. Applicants need understandable instructions and status updates; authorized officers need queues, document review, decisions, and records that can be traced.

For a municipal corporation or urban local body planning a portal, the first design question should be: which service journey is being digitized, and who is accountable at each stage?

### 1. Map the service before choosing the technology

Start with the existing service rules, forms, required documents, fees, statutory timelines, responsible roles, exceptions, and approval authorities. Map the journey from initial enquiry and application submission to scrutiny, field verification where applicable, clarification, decision, payment, certificate, or closure.

This discovery work helps prevent a common implementation problem: moving a paper form online without redesigning the departmental process behind it.

### 2. Give citizens a clear application journey

A citizen-facing portal should explain eligibility, required information, supported document formats, fees where applicable, expected next steps, and how to seek help. Forms should be usable on mobile devices and should preserve entered information safely when the workflow requires it.

Application tracking should use meaningful states. For example, “Submitted”, “Under document review”, “Clarification required”, “Inspection scheduled”, and “Decision recorded” communicate more than a generic “Pending” label. Actual statuses must match the department's approved process.

### 3. Design departmental roles and approvals

A municipal platform may involve applicants, help-desk staff, ward officers, inspectors, department reviewers, registrars, finance users, and administrators. Each role should see only the records and actions required for their responsibility.

Approval matrices, reassignment, delegation, rejection reasons, escalation rules, and audit logs should be defined before development. Sensitive actions such as changing applicant details or issuing a certificate should have suitable authorization and traceability.

### 4. Treat documents and personal data carefully

Applications may contain identity documents, addresses, bank information, certificates, drawings, or other sensitive records. Secure upload validation, access restrictions, encryption where supported, retention rules, backups, and protected download links should be designed according to the data and the organization's policies.

A document repository should also consider file type and size limits, malware scanning where required, version history, and the ability to identify which reviewer accessed or acted on a record.

### 5. Plan integrations as operational dependencies

Payment gateways, SMS or email providers, identity checks, document repositories, and existing municipal systems may be part of a workflow. Before promising an integration, confirm that the system owner can provide an approved interface, credentials, documentation, test environment, and permission for the intended use.

Integration design should include retries, duplicate prevention, failure alerts, reconciliation, and a manual recovery path. A payment or notification failure should not leave an application in an ambiguous state.

### 6. Build for real traffic and operational continuity

Traffic can change around application deadlines, public notices, scheme announcements, and other time-sensitive events. Capacity planning should use expected workloads and measured performance, not assumptions about unlimited scalability.

Caching, database indexing, background queues, optimized media, monitoring, backup verification, and recovery procedures can support reliability when selected for the actual workload. Load testing should cover important user journeys, not only the home page.

### 7. Make accessibility and language part of acceptance testing

Use clear labels, readable content, keyboard-operable controls, visible validation messages, appropriate contrast, and responsive layouts. Where multiple languages are required, translations should be reviewed for legal and administrative accuracy. Test with representative devices, network conditions, and users.

### 8. Define ownership after launch

A production portal needs named responsibility for content publishing, user access, security updates, backups, support escalation, incident response, and changes to service rules. A deployment handover should include architecture notes, administrator guidance, release procedures, and an agreed support model.

### A practical starting checklist

- Select one service with a clearly defined process owner.
- Document the official process, roles, documents, and exceptions.
- Agree on application statuses and citizen-facing messages.
- Confirm integration permissions and data responsibilities.
- Define security, retention, accessibility, and hosting requirements.
- Pilot the workflow with representative users before wider rollout.

ADYANTA Technologies' supplied portfolio includes municipal information, Fire NOC, welfare application, civil registration, and festival/pandal workflow examples. Organizations evaluating a similar initiative should review the relevant project information, confirm the responsible authority's requirements, and begin with a focused discovery session rather than assuming that every municipality follows the same process.`,
    faqs: [
      {
        question:
          "What is one of the most important design factors for municipal e-governance applications?",
        answer:
          "A municipal platform should combine a clear citizen experience with reliable backend workflows, secure document handling, role-based access, application tracking, and operational visibility for departmental users.",
      },
      {
        question:
          "What should a municipal corporation define before commissioning a citizen-service portal?",
        answer:
          "It should document the service owner, eligibility and submission rules, required documents, fees if applicable, statutory stages, approval roles, exception paths, integrations, data responsibilities, accessibility needs, hosting constraints, and post-launch operational ownership.",
      },
      {
        question:
          "Can a municipal portal be delivered in phases?",
        answer:
          "Yes. A phased plan can begin with one well-defined service or information workflow, validate the operating model with the responsible department, and then extend to additional services after dependencies, security, and user feedback have been reviewed.",
      },
    ],
    relatedServices: [
      "custom-software-development",
      "laravel-development",
      "cybersecurity-application-security",
    ],
    tags: [
      "E-Governance",
      "Municipal Software",
      "Public Sector Technology",
      "Citizen Services",
      "Laravel",
      "Digital Transformation",
    ],
  },

  {
    id: "art-2",
    slug: "zero-hallucination-enterprise-ai-chatbots",
    title:
      "How to Build a Grounded AI Chatbot for Business Websites",
    category: "Artificial Intelligence",
    author: "ADYANTA AI Research Group",
    publishedDate: "2025-01-28",
    readTime: "4 min read",
    summary:
      "A practical guide to business AI chatbots that answer from approved company information, handle uncertainty, qualify enquiries, protect customer data, and route complex requests to a human team.",
    content: `A business chatbot is useful only when its answers are relevant, understandable, and grounded in information the organization is prepared to stand behind. A polished chat interface cannot compensate for outdated service details, invented prices, or unsupported claims.

For a corporate website, the goal should be to help a visitor find approved information and take the next useful step—not to make the assistant answer every question at any cost.

### 1. Choose the chatbot's business purpose

Define the primary job before selecting a model. Common objectives include answering service questions, explaining product information, finding documentation, qualifying project enquiries, directing support requests, and helping existing customers reach the correct team.

Write down the questions the assistant is allowed to answer and the actions it is allowed to perform. Pricing commitments, legal advice, delivery guarantees, security statements, and contractual decisions should have clear human-review boundaries.

### 2. Prepare an approved knowledge source

Organize current service pages, product catalogues, FAQs, policies, support instructions, project descriptions, and contact information. Assign an owner to each source and define how updates reach the chatbot.

Avoid feeding the assistant conflicting drafts, outdated brochures, duplicate pages, or internal notes that are not approved for public use. Each document should have a clear title, date or version where appropriate, audience, and permission level.

### 3. Retrieve relevant information before answering

Retrieval-augmented generation (RAG) can search an approved knowledge collection and provide relevant passages to a language model when responding. Retrieval quality depends on document clarity, chunking choices, metadata, access controls, query design, and evaluation.

The response should stay within the evidence returned by the knowledge source. If there is no sufficiently relevant source, the assistant should say it does not have confirmed information and offer a suitable human contact path.

### 4. Make uncertainty and escalation explicit

Do not promise “zero hallucinations”. Any generative system can make mistakes. Reduce risk through grounded retrieval, restricted tools, approved response templates, source-aware evaluation, confidence or relevance thresholds where appropriate, and human review for high-impact questions.

Test questions that are ambiguous, outdated, adversarial, or outside the company's services. The expected result may be a clarification question or a refusal to guess—not a fabricated answer.

### 5. Convert useful conversations into qualified enquiries

When a visitor wants to discuss a project, collect only the information necessary for an initial handoff, such as organization, business email or phone, type of solution, problem to solve, expected users, key integrations, and preferred contact method.

Explain why the information is requested and how it will be used. Do not request sensitive credentials or unnecessary personal data in a general website chat. Send the enquiry to an authorized CRM or lead-management workflow only through approved integrations.

### 6. Connect the assistant to business systems safely

A chatbot may connect to a CRM, product catalogue, support system, document repository, or scheduling service through controlled APIs. Use least-privilege credentials, server-side validation, access checks, rate limits, logging, and clear confirmation before consequential actions.

The assistant must not expose private customer records merely because a user asks for them. Authentication and authorization should be enforced by the connected application, not delegated to the language model.

### 7. Evaluate the experience continuously

Build a test set from real, approved customer questions. Evaluate factual correctness, source relevance, completeness, refusal behavior, language quality, escalation accuracy, latency, and privacy handling. Review failed conversations and update the underlying knowledge rather than repeatedly changing prompts to hide data-quality problems.

Track useful measures such as questions resolved with an approved answer, qualified enquiries, successful human handoffs, unanswered topics, and user feedback. Interpret metrics in context; a high containment rate is not useful if answers are inaccurate.

### 8. Plan for maintenance and ownership

Assign responsibility for knowledge updates, model and prompt changes, API credentials, incident review, privacy requests, and chatbot availability. Version important prompts and knowledge sources so a release can be reviewed and rolled back.

ADYANTA Technologies' listed AI chatbot capabilities include approved knowledge retrieval, response boundaries, lead capture, multilingual experiences, and human handoff. The right implementation depends on the organization's data, integrations, risk level, and support process.`,
    faqs: [
      {
        question:
          "How can a corporate AI chatbot reduce unsupported or fabricated answers?",
        answer:
          "A grounded architecture can restrict responses to approved business knowledge, retrieve relevant source material before generation, define clear response boundaries, validate important information, and route uncertain requests to human support.",
      },
      {
        question:
          "Should a business chatbot give a price estimate when no approved price list exists?",
        answer:
          "No. It should explain that pricing depends on confirmed scope and route the visitor to an authorized sales contact or quotation process rather than inventing a price.",
      },
      {
        question:
          "What information should a website AI chatbot use to answer service questions?",
        answer:
          "It should use current, approved service descriptions, FAQs, product or technical documents, policies, and contact information, with source ownership and update procedures. Private internal material should remain access-controlled.",
      },
    ],
    relatedServices: [
      "ai-chatbots",
      "web-development",
    ],
    tags: [
      "AI",
      "Artificial Intelligence",
      "Enterprise AI",
      "AI Chatbots",
      "RAG",
      "CRM",
      "Lead Generation",
    ],
  },

  {
    id: "art-3",
    slug: "modern-laravel-13-enterprise-best-practices",
    title:
      "Laravel Architecture for Enterprise Software: A Practical Engineering Guide",
    category: "Backend Engineering",
    author: "ADYANTA Backend Architecture Group",
    publishedDate: "2025-01-10",
    readTime: "4 min read",
    summary:
      "A practical guide to building maintainable Laravel business applications, covering application boundaries, database design, authorization, queues, APIs, integrations, testing, deployment, and operational support.",
    content: `Laravel can provide a productive foundation for business portals, administrative applications, ERP and CRM modules, e-governance workflows, APIs, and SaaS products. Enterprise readiness, however, does not come from a framework choice alone. It comes from clear business rules, secure access, reliable data handling, disciplined testing, and an operating model that fits the application.

### 1. Understand the business domain first

Before creating controllers or database tables, identify the main business entities, their relationships, lifecycle states, ownership, approval rules, and reporting needs. A duty, order, application, invoice, or service request often has business rules that should not be scattered across route handlers and view templates.

Document important state transitions and exceptional paths. For example, define who can submit, review, approve, reject, cancel, reopen, or export a record and under what conditions.

### 2. Keep application responsibilities clear

Laravel applications can use routes and controllers for HTTP coordination, Form Requests for validation and request authorization, policies or gates for access decisions, services or domain classes for reusable business operations, jobs for background work, and events where decoupled reactions are useful.

The architecture should be proportional to the product. A modular monolith can be easier to operate than microservices for many business systems. Add abstractions when they make business behavior clearer, easier to test, or safer to change.

### 3. Design the database around integrity

Use appropriate column types, constraints, indexes, foreign keys, unique rules, and transaction boundaries. Consider soft deletion, audit history, tenant boundaries, and retention requirements only where the business process requires them.

Measure slow queries and inspect query plans before adding indexes or caches. Use pagination for large datasets, avoid unnecessary eager loading, select only required columns, and protect write operations with transactions when several records must change together.

### 4. Separate authentication from authorization

A logged-in user should not automatically gain access to every record. Apply server-side policies and query scoping so users can view or change only the resources permitted by their role, department, organization, or tenant.

Validate every input on the server. Protect file uploads, administrative endpoints, exports, password-reset flows, sessions, and API credentials. Use rate limiting and logging where appropriate, and keep secrets out of source control.

### 5. Use queues for work that should not block requests

PDF generation, bulk messaging, imports, exports, image processing, and external API operations may be suitable for queues. Define retry behavior, timeouts, idempotency, failure monitoring, and a recovery process before moving critical work into the background.

A queue is not automatically reliable simply because a job can be dispatched. Operations teams need visibility into failed jobs, worker health, queue depth, and repeated failures.

### 6. Design APIs as contracts

Document endpoint purpose, authentication, authorization, validation, request and response formats, pagination, error handling, versioning, and rate limits. Use stable resource identifiers and avoid exposing internal database structures unnecessarily.

For webhooks and external integrations, verify the sender, validate payloads, prevent duplicate processing where necessary, log relevant events, and define a reconciliation path for failed deliveries.

### 7. Test the workflows that matter

Unit tests are useful for focused business rules, while feature and integration tests can validate permissions, endpoints, database transactions, notifications, and complete user journeys. Include negative tests: unauthorized users, invalid status changes, duplicate submissions, missing documents, failed integrations, and concurrency-sensitive operations.

Use representative test data and avoid putting real customer records or secrets in development fixtures.

### 8. Treat deployment as part of engineering

Production readiness includes environment configuration, dependency review, database migrations, asset builds, storage permissions, HTTPS, scheduled tasks, queue workers, backups, monitoring, error reporting, and a rollback or recovery plan. Test the deployment process in a staging environment that resembles production.

### 9. Keep the system maintainable after launch

Document environment variables, scheduled commands, integrations, deployment steps, data retention, backup restoration, administrator tasks, and support escalation. Assign ownership for framework updates, dependency security, monitoring, and future changes.

ADYANTA Technologies' listed backend engineering services include Laravel and PHP development, API engineering, custom business applications, workflow automation, and application modernization. A suitable architecture should be selected through discovery and validated against the application's real workload and operating requirements.`,
    faqs: [
      {
        question:
          "Can Laravel be used for large enterprise applications?",
        answer:
          "Yes. Laravel can support enterprise applications when the architecture is designed around appropriate database performance, caching, queues, security, infrastructure capacity, testing, monitoring, and maintainable application boundaries.",
      },
      {
        question:
          "Is microservices architecture necessary for every Laravel enterprise application?",
        answer:
          "No. A well-structured modular monolith is often a practical starting point. Microservices should be considered when independent deployment, scaling, team ownership, or isolation needs justify the operational cost of distributed systems.",
      },
      {
        question:
          "What should be included in a Laravel production handover?",
        answer:
          "A handover should document deployment and rollback steps, environment configuration, database migrations, storage, queues, scheduled tasks, backups and restoration, monitoring, integrations, administrator tasks, and support ownership.",
      },
    ],
    relatedServices: [
      "laravel-development",
      "custom-software-development",
      "cloud-devops-infrastructure",
    ],
    tags: [
      "Laravel",
      "PHP",
      "Backend Development",
      "Enterprise Software",
      "API Development",
      "Performance",
      "Application Security",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* LOCATIONS                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * International and regional coverage records describe service availability,
 * not additional physical offices.
 *
 * Keep isPhysicalOffice false unless an actual staffed office is confirmed.
 */

export const LOCATIONS_DATA: LocationItem[] = [
  {
    id: "loc-1",
    country: "India",
    countryCode: "IN",
    region: "Asia Pacific",
    stateOrRegion: "Maharashtra",
    state: "Maharashtra",
    city: "Panvel",
    slug: "india-maharashtra-navi-mumbai-panvel",
    type: "headquarters",
    addressLine:
      "239P+6MX, Mansarovar Station Rd, Sector 34, Kamothe, Panvel, Maharashtra 410209, India",
    address:
      "239P+6MX, Mansarovar Station Rd, Sector 34, Kamothe, Panvel, Maharashtra 410209, India",
    description:
      "ADYANTA Technologies Pvt. Ltd.'s listed corporate headquarters and primary engineering location is in Kamothe, Panvel, Maharashtra. The location supports company coordination for custom software development, enterprise applications, e-governance platforms, web and mobile projects, AI automation, cloud engineering, API integration, and digital transformation engagements.",
    isHQ: true,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours: "Mon–Sat, 09:00 AM–07:00 PM IST",
    coverageNote:
      "Physical headquarters in Kamothe, Panvel, serving project enquiries from Panvel, Navi Mumbai, the Mumbai Metropolitan Region, Maharashtra, and other locations through agreed delivery arrangements.",
    isPhysicalOffice: true,
  },

  {
    id: "loc-2",
    country: "India",
    countryCode: "IN",
    region: "Asia Pacific",
    stateOrRegion: "Maharashtra",
    state: "Maharashtra",
    city: "Mumbai & Panvel",
    slug: "india-maharashtra-mumbai-panvel",
    type: "pan-india",
    addressLine:
      "Service coverage across Kamothe, Panvel, Navi Mumbai, Mumbai Metropolitan Region, and surrounding Maharashtra business hubs",
    address: "Panvel & Mumbai Metropolitan Region, Maharashtra, India",
    description:
      "Regional service coverage for organizations in Panvel, Navi Mumbai, Mumbai, and the wider Maharashtra market. This record represents a service area, not a separate branch or staffed office. Project discussions can cover enterprise software, municipal and public-sector workflows, industrial platforms, corporate websites, mobile apps, and business automation.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours: "Mon–Sat, 09:00 AM–07:00 PM IST",
    coverageNote:
      "Service-area record only; the listed physical headquarters remains in Kamothe, Panvel. On-site visits or remote delivery should be agreed according to project location and scope.",
    isPhysicalOffice: false,
  },

  {
    id: "loc-3",
    country: "India",
    countryCode: "IN",
    region: "Asia Pacific",
    stateOrRegion: "All States & Union Territories",
    state: "National Delivery",
    city: "Pan-India Remote Delivery",
    slug: "india-pan-india",
    type: "pan-india",
    addressLine: "Virtual Client Delivery & Remote Engineering Network",
    address: "Pan-India Corporate & Public Sector Delivery Network",
    description:
      "Pan-India remote project delivery for businesses, public-sector organizations, manufacturers, startups, and enterprise teams. The listed service areas include custom software, enterprise web and mobile applications, ERP, CRM, e-governance platforms, AI automation, workflow systems, integrations, cloud, and application modernization.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours: "Mon–Sat, 09:00 AM–07:00 PM IST",
    coverageNote:
      "Remote delivery across India subject to project fit, implementation capacity, required on-site activities, and an agreed engagement plan. This is not a claim of physical offices in every state or Union Territory.",
    isPhysicalOffice: false,
  },

  {
    id: "loc-4",
    country: "United States",
    countryCode: "US",
    region: "North America",
    stateOrRegion: "Global Remote Services",
    state: "International Services",
    city: "International Client Services",
    slug: "usa-remote-services",
    type: "international",
    addressLine:
      "Remote Client Delivery & International Technical Consulting",
    address: "Remote International Technical Services",
    description:
      "International remote-service coverage record for North American organizations considering custom software engineering, enterprise web applications, API integrations, application modernization, cloud-related work, or technical consulting. Engagement availability, timezone overlap, contracting, and delivery arrangements should be confirmed for each enquiry.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours:
      "Mon–Sat, 09:00 AM–07:00 PM IST (Flexible Timezone Overlap)",
    coverageNote:
      "Remote international service coverage only; this record does not represent a United States office, local branch, or staffed address.",
    isPhysicalOffice: false,
  },

  {
    id: "loc-5",
    country: "United Arab Emirates",
    countryCode: "AE",
    region: "Middle East",
    stateOrRegion: "Dubai & Abu Dhabi Region",
    state: "Middle East",
    city: "International Client Services",
    slug: "uae-middle-east-services",
    type: "international",
    addressLine: "Remote Client Delivery & Regional Consulting",
    address: "Remote GCC & Middle East Technical Services",
    description:
      "International remote-service coverage record for UAE and GCC organizations considering enterprise websites, custom business software, real-estate digital platforms, ERP workflows, B2B systems, and automation. Scope, timezone coordination, integrations, and delivery arrangements are confirmed during project discovery.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours:
      "Mon–Sat, 09:00 AM–07:00 PM IST (Flexible Timezone Overlap)",
    coverageNote:
      "Remote international service coverage only; this record does not represent a UAE or GCC office, local branch, or staffed address.",
    isPhysicalOffice: false,
  },
];

/* -------------------------------------------------------------------------- */
/* CHATBOT KNOWLEDGE                                                          */
/* -------------------------------------------------------------------------- */

export const CHATBOT_KNOWLEDGE_BASE: ChatbotKnowledgeItem[] = [
  {
    id: "kb-1",
    category: "Company Profile",
    topic: "Company Identity & Headquarters",
    keywords: [
      "who are you",
      "company name",
      "what is adyanta",
      "adyanta technologies",
      "software company in panvel",
      "software development company in panvel",
      "where is office",
      "office address",
      "headquarters",
      "location",
      "kamothe",
      "panvel",
      "navi mumbai",
      "mumbai",
      "maharashtra",
      "sector 34",
      "mansarovar station road",
      "company profile",
      "about adyanta",
      "tagline",
      "from origin to infinity",
    ],
    answer:
      "ADYANTA Technologies Pvt. Ltd. is a software engineering and technology solutions company with its listed corporate headquarters in Kamothe, Panvel, Maharashtra, India. Its stated service areas include custom software and enterprise application development, corporate websites, web and mobile applications, Laravel and PHP engineering, ERP, CRM, HRMS, e-governance platforms, AI solutions, workflow automation, API integration, cloud and DevOps, cybersecurity, and application modernization. The company tagline is “FROM ORIGIN TO INFINITY”. For current contact details, use the contact information published on the website.",
    verified: true,
  },

  {
    id: "kb-2",
    category: "Contact Details",
    topic: "Official Phone, Email & Hours",
    keywords: [
      "phone",
      "contact number",
      "mobile",
      "call",
      "email",
      "working hours",
      "office hours",
      "timing",
      "when open",
      "whatsapp",
      "contact",
      "support",
      "reach",
      "get in touch",
      "contact adyanta",
    ],
    answer:
      "The supplied company contact details list +91 90047 63926 for phone and WhatsApp and adyantatechnologiespvtltd@gmail.com for email. The listed corporate office hours are Monday to Saturday, 09:00 AM to 07:00 PM India Standard Time. The listed headquarters address is 239P+6MX, Mansarovar Station Rd, Sector 34, Kamothe, Panvel, Maharashtra 410209, India. Visitors should confirm current availability before travelling.",
    verified: true,
  },

  {
    id: "kb-3",
    category: "Portfolio",
    topic: "Portfolio Projects & Enterprise Platforms",
    keywords: [
      "portfolio",
      "projects",
      "clients",
      "work",
      "case studies",
      "case study",
      "project examples",
      "panvel",
      "pmc",
      "umc",
      "government",
      "municipal",
      "e-governance",
      "shiv shakkti",
      "jett4",
      "bhairaav",
      "damian",
      "fire noc",
      "marriage registration",
      "pandal registration",
      "dog license",
      "cat license",
      "industrial website",
      "data center website",
      "real estate website",
    ],
    answer:
      "The supplied ADYANTA portfolio contains 12 project records across municipal and public-sector portals, industrial B2B platforms, critical infrastructure, real estate, and corporate websites. Named records include the Panvel Municipal Corporation Main Portal; PMC Fire Brigade NOC Application; UMC Disability Welfare Scheme Portal; UMC and PMC marriage-registration workflows; UMC festival/pandal registration; Shiv Shakkti Process Equipment; PMC dog and cat licensing portals; Jett4 data-center construction website; Bhairaav Group website; and Damian Corporate. Each project page should be reviewed for its stated scope and live URL. Client relationships, project permissions, integrations, and claims of independent verification must be confirmed with the responsible parties before publication.",
    verified: true,
  },

  {
    id: "kb-4",
    category: "Core Capabilities",
    topic: "Services & Technology Stacks",
    keywords: [
      "services",
      "what services",
      "software services",
      "technologies",
      "react",
      "typescript",
      "laravel",
      "php",
      "mobile app",
      "android",
      "ios",
      "ai",
      "artificial intelligence",
      "cloud",
      "devops",
      "cybersecurity",
      "erp",
      "crm",
      "hrms",
      "web development",
      "website development",
      "software development",
      "api",
      "automation",
      "e-governance",
      "saas",
      "legacy modernization",
      "custom software",
      "business intelligence",
    ],
    answer:
      "ADYANTA's supplied service catalogue covers custom software development, Laravel and PHP engineering, React and TypeScript frontend development, enterprise websites and web applications, Android and iOS applications, ERP, CRM, HRMS, SaaS platforms, AI and machine-learning solutions, AI chatbots, workflow automation, API development, systems integration, cloud and DevOps, technical SEO, and legacy application modernization. The separate industry catalogue maps these capabilities to public-sector, manufacturing, real estate, logistics, healthcare, education, professional services, and other business contexts. The final solution, technology stack, integrations, and delivery scope are determined during requirement discovery.",
    verified: true,
  },

  {
    id: "kb-5",
    category: "Pricing & Quotations",
    topic: "Pricing Approach & Proposals",
    keywords: [
      "price",
      "pricing",
      "cost",
      "quote",
      "quotation",
      "how much",
      "budget",
      "rate",
      "software cost",
      "website cost",
      "app cost",
      "erp cost",
      "crm cost",
      "project estimate",
      "development charges",
      "payment terms",
      "timeline",
      "how to get quote",
    ],
    answer:
      "ADYANTA does not list one universal price for every software or website project in the supplied company information. Project investment is assessed from the required modules, user roles, workflows, design scope, integrations, data migration, security needs, hosting and deployment model, testing, documentation, support expectations, and delivery milestones. To request a project estimate, share the business problem, intended users, key features, existing systems, preferred timeline, and an indicative budget through the website's Get a Quote form or the listed company contact channels. A formal estimate should follow requirement clarification.",
    verified: true,
  },
];

/* -------------------------------------------------------------------------- */
/* INITIAL LEADS                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Demo records only.
 *
 * Do not ship real lead personal information in a public frontend bundle.
 * In production, retrieve leads from an authenticated backend and apply
 * appropriate authorization, retention, and privacy controls.
 */

export const INITIAL_LEADS: LeadItem[] = [];

/**
 * Production lead data must be fetched from an authenticated backend.
 * Never publish sample identities, personal contact details, budgets, or
 * enquiry transcripts in a public client-side bundle.
 */

/* -------------------------------------------------------------------------- */
/* BLOG COMPATIBILITY                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Compatibility export for components that use `excerpt` instead of `summary`.
 * Keep this export until all consumers have migrated to INSIGHTS_ARTICLES.
 */

export const BLOG_ARTICLES = INSIGHTS_ARTICLES.map((article) => ({
  ...article,
  excerpt: article.summary,
}));

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* -------------------------------------------------------------------------- */

export const FAQ_ITEMS = [
  {
    id: "faq-1",
    category: "E-Governance & Compliance",
    question:
      "How does ADYANTA design software for Right to Services and municipal e-governance workflows?",
    answer:
      "ADYANTA can design e-governance workflows around statutory service timelines, application status tracking, role-based departmental processing, escalation notifications, audit logs, document verification, and citizen communication. The exact implementation depends on the applicable department, service rules, integrations, and approved operational workflow.",
  },

  {
    id: "faq-2",
    category: "Architecture & Security",
    question:
      "What technology stack can ADYANTA use for high-concurrency municipal and enterprise portals?",
    answer:
      "Depending on project requirements, a stack may include Laravel and modern PHP for backend applications, MySQL or another suitable relational database for transactional workloads, Redis for caching and queues, React with TypeScript for user interfaces, REST APIs for integrations, and cloud or dedicated infrastructure for deployment. The final architecture should be selected according to scale, security, integration, and operational requirements.",
  },

  {
    id: "faq-3",
    category: "Engagement & Commercials",
    question:
      "How does ADYANTA price custom software development and e-governance projects?",
    answer:
      "The supplied company information describes requirement-based proposals covering discovery, UX/UI, architecture, development, integrations, testing, security requirements, deployment, training, and support. Pricing depends on scope, modules, complexity, integrations, infrastructure, and timeline. Milestones and acceptance criteria should be defined in the project proposal.",
  },

  {
    id: "faq-4",
    category: "Support & Maintenance",
    question:
      "Does ADYANTA provide application maintenance, cloud monitoring, and technical support after deployment?",
    answer:
      "Depending on the project and support agreement, services may include application maintenance, security updates, vulnerability remediation, infrastructure monitoring, backups, performance optimization, incident support, feature enhancements, administrative training, and ongoing technical assistance.",
  },

  {
    id: "faq-5",
    category: "Data Sovereignty",
    question:
      "Where can government and enterprise application data be hosted?",
    answer:
      "Hosting architecture depends on the organization's security, compliance, infrastructure, and operational requirements. Options may include approved State Data Centers, government or private infrastructure, dedicated servers, private cloud environments, or suitable Indian cloud regions. Data residency, access controls, and retention policies must follow the applicable organization's policies and legal requirements.",
  },

  {
    id: "faq-6",
    category: "Custom Software Development",
    question:
      "Does ADYANTA build custom software applications for businesses and enterprises?",
    answer:
      "Yes. Listed service areas include requirement-specific business applications such as workflow automation systems, ERP and CRM platforms, HRMS solutions, customer portals, internal dashboards, SaaS products, B2B platforms, API-driven applications, and other custom enterprise software.",
  },

  {
    id: "faq-7",
    category: "Web Development",
    question:
      "Does ADYANTA provide website development services in Navi Mumbai, Panvel, Mumbai, and across India?",
    answer:
      "ADYANTA's listed web development services include corporate websites, enterprise web applications, CMS development, e-commerce and B2B platforms, SEO-focused websites, React and Laravel development, API integrations, performance optimization, and website maintenance for organizations in Navi Mumbai, Panvel, Mumbai, Maharashtra, and other markets.",
  },

  {
    id: "faq-8",
    category: "AI & Automation",
    question:
      "Can ADYANTA integrate AI automation and AI chatbots into existing business applications?",
    answer:
      "AI capabilities can be designed for websites, internal business applications, CRM workflows, knowledge bases, document-processing systems, customer support interfaces, lead qualification, and other business processes. Implementation depends on approved data sources, security requirements, integrations, and the intended use case.",
  },

  {
    id: "faq-9",
    category: "Mobile App Development",
    question:
      "Does ADYANTA develop Android and iOS mobile applications?",
    answer:
      "Listed mobile application capabilities include Android and iOS applications for business operations, field service, logistics, customer experiences, workflows, offline-capable use cases, and API-connected enterprise systems. Technology and delivery scope depend on project requirements.",
  },

  {
    id: "faq-10",
    category: "Cloud & DevOps",
    question:
      "Can ADYANTA help with cloud deployment, DevOps, application performance, and infrastructure management?",
    answer:
      "Cloud and DevOps requirements may include application deployment, server configuration, CI/CD workflows, database management, backups, monitoring, caching, queue workers, security hardening, performance optimization, SSL configuration, scaling, and infrastructure support according to project requirements.",
  },
  {
    id: "faq-11",
    category: "Enterprise Software & ERP",
    question:
      "Can ADYANTA develop a custom ERP system around our existing departments and approval processes?",
    answer:
      "Yes. ADYANTA's listed custom software and ERP capabilities can be scoped around the organization's departments, inventory or operational records, approval matrix, user roles, reports, and integrations. The project should begin with process mapping and a prioritized module plan so the software reflects the actual operating model.",
  },

  {
    id: "faq-12",
    category: "CRM & Business Automation",
    question:
      "Can ADYANTA connect website enquiries with a CRM and automate follow-ups?",
    answer:
      "A CRM workflow can collect enquiries from approved website forms or integrations, assign ownership, record activity, schedule follow-ups, and report on pipeline stages. Available integration methods, communication permissions, and the organization's sales rules should be confirmed during discovery.",
  },

  {
    id: "faq-13",
    category: "Industrial B2B & RFQ",
    question:
      "Can ADYANTA build an industrial website with technical catalogues, datasheets, and RFQ forms?",
    answer:
      "Yes. The supplied portfolio includes an industrial B2B platform for process equipment. A similar project can organize product categories, engineering specifications, datasheets, technical documents, application information, and structured RFQ forms that route enquiries to the relevant sales or engineering team.",
  },

  {
    id: "faq-14",
    category: "Project Portfolio & Experience",
    question:
      "What types of projects are represented in ADYANTA's supplied portfolio?",
    answer:
      "The supplied portfolio includes municipal information and service portals, Fire NOC and civil-registration workflows, a disability welfare application portal, festival/pandal registration, pet licensing workflows, an industrial equipment catalogue, a data-center construction corporate site, a real-estate platform, and a corporate interiors portfolio. Individual project claims and client permissions should be confirmed before using them as public proof.",
  },

  {
    id: "faq-15",
    category: "Service Coverage",
    question:
      "Does ADYANTA have offices across India, the United States, or the UAE?",
    answer:
      "The supplied location records identify the physical headquarters in Kamothe, Panvel, Maharashtra. Other entries describe service coverage or remote international delivery and are explicitly marked as non-physical locations. They should not be presented as staffed offices or local branches.",
  },

  {
    id: "faq-16",
    category: "Project Discovery & Delivery",
    question:
      "What information should a business prepare before requesting a software development proposal?",
    answer:
      "Prepare a short description of the business problem, intended users, current process, required modules, approval roles, existing software or APIs, data migration needs, security or hosting constraints, target launch window, and indicative budget. ADYANTA can use these details to clarify scope, technical dependencies, milestones, and a suitable proposal.",
  },

  {
    id: "faq-17",
    category: "Search & Website Development",
    question:
      "Can ADYANTA build a website with technical SEO and structured content from the beginning?",
    answer:
      "ADYANTA's listed web development and technical SEO services cover information architecture, semantic page structure, metadata, canonical URLs, internal linking, crawlability, structured data support, media optimization, performance, and analytics readiness. Search visibility still depends on the quality and usefulness of the published pages, technical implementation, competition, and ongoing site performance; rankings cannot be guaranteed.",
  },

];