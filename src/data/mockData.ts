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

const COMPANY_LOGO_URL = import.meta.env.DEV
  ? "/images/logo/Adyanta Logo Water Assembly Animation.gif"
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
    "Empowering enterprises, government organizations, municipal bodies, and forward-thinking businesses with secure digital platforms, e-governance systems, custom software, AI automation, cloud infrastructure, and scalable software architectures.",

  vision:
    "To bridge strong engineering foundations with scalable digital possibilities by delivering secure, measurable, and future-ready technology solutions from origin to infinity.",
};

/* -------------------------------------------------------------------------- */
/* PORTFOLIO                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Keep portfolio identifiers and slugs stable because they may be referenced
 * by project detail pages, navigation, related content, and SEO metadata.
 *
 * Note:
 * The verified flags below reflect the supplied data. Confirm each project,
 * client relationship, and live URL before using these flags as public proof
 * of independent verification.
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
      "Municipal web portal for civic information, municipal notices, tender publications, departmental information, and digital public resources.",
    businessProblem:
      "Citizens and administrative teams needed a centralized digital platform for civic communications, public notices, tender information, departmental information, and online access to municipal resources.",
    projectObjective:
      "Develop a centralized, secure, accessible, and scalable municipal web platform supporting transparent public information delivery and digital citizen engagement.",
    solutionDelivered:
      "E-governance CMS concept covering role-based publishing permissions, multilingual content publishing, tender archive management, departmental directories, citizen communication workflows, and responsive interfaces.",
    modules: [
      "Civic Notice Board",
      "E-Tender Repository",
      "Department Directory",
      "Citizen Feedback Pipeline",
      "Accessible UI/UX",
    ],
    workflow:
      "Authorized municipal officer creates content -> Designated authority reviews and approves it -> Content is published immediately or on schedule -> Citizens access the information through responsive web interfaces.",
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
      "Digital Fire NOC workflow covering building-plan submission, document scrutiny, fire safety inspection, departmental review, application tracking, and certificate issuance.",
    businessProblem:
      "Manual building-plan inspection, paper-based Fire NOC submissions, fragmented document verification, and limited application visibility could create delays for architects, developers, property owners, and departmental teams.",
    projectObjective:
      "Digitize the Fire NOC lifecycle from online architect submission and document scrutiny through field inspection, departmental approval, and certificate issuance.",
    solutionDelivered:
      "Digital Fire NOC workflow covering structured application processing, document uploads, fee calculation, inspection scheduling, officer review, audit trails, and certificate generation.",
    modules: [
      "Architect Plan Upload",
      "Scrutiny & Inspection Workflow",
      "Fee Calculation Engine",
      "Digital Certificate Generation",
      "Application Audit Trail",
    ],
    workflow:
      "Architect submits building drawings and supporting documents -> Department assigns an inspection officer -> Inspection findings are recorded -> Authorized officer reviews the application -> Approved Fire NOC is issued.",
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
      "Citizen-facing disability welfare registration and financial assistance platform for online applications, document verification, municipal review, and benefit tracking.",
    businessProblem:
      "Persons with disabilities and their families may face physical visits, manual documentation, queues, and limited application visibility when applying for municipal welfare assistance.",
    projectObjective:
      "Create an accessible, mobile-first welfare application platform supporting registration, document verification, field review, municipal approval, and benefit tracking.",
    solutionDelivered:
      "Bilingual citizen welfare portal covering accessible registration, document submission, verification workflows, beneficiary tracking, grievance support, and administrative dashboards.",
    modules: [
      "UDID Verification",
      "Welfare Scheme Selector",
      "Bank Detail Submission",
      "Field Verification Dashboard",
      "Disbursement Tracking",
    ],
    workflow:
      "Beneficiary submits registration and supporting information -> Ward officer verifies documents -> Application moves through departmental review -> Authorized committee processes the sanction -> Benefit status is tracked digitally.",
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
      "Online marriage registration workflow supporting application submission, appointment scheduling, witness document verification, statutory processing, and certificate management.",
    businessProblem:
      "Applicants and witnesses may need repeated physical visits for document submission, verification, appointment coordination, and certificate collection.",
    projectObjective:
      "Move eligible registration activities online while providing structured document verification, appointment scheduling, application tracking, and certificate generation.",
    solutionDelivered:
      "Digital marriage registration workflow covering applicant and witness document management, preliminary scrutiny, registrar scheduling, notice-period tracking, and QR-verifiable certificates.",
    modules: [
      "Applicant & Witness Document Vault",
      "Registrar Appointment Scheduler",
      "Notice Period Tracker",
      "QR-Coded Certificate Generator",
    ],
    workflow:
      "Applicant submits marriage registration information -> Supporting documents are reviewed -> Registrar appointment is scheduled -> Statutory verification is completed -> Certificate is issued according to the applicable process.",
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
      "Digital marriage permission and registration workflow for online applications, statutory documentation, verification, objection handling, registrar processing, and record management.",
    businessProblem:
      "Municipal registry teams needed a standardized digital workflow for processing marriage applications, affidavits, supporting documents, objections, and official records.",
    projectObjective:
      "Create a structured civil registration platform supporting application tracking, administrative reporting, ward-level processing, and digital record management.",
    solutionDelivered:
      "Registration portal concept with guided application stages, objection tracking, registrar verification, role-based administrative access, and a digital certificate repository.",
    modules: [
      "Online Application Wizard",
      "Objection Period Workflow",
      "Registrar Verification",
      "Digital Certificate Repository",
    ],
    workflow:
      "Citizen submits an online declaration -> Supporting documents undergo verification -> Registrar reviews the application or conducts the required hearing -> Official record is finalized -> Certificate is stored and made available according to permissions.",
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
      "Digital festival and pandal registration workflow for event applications, multi-agency reviews, civic permissions, and coordinated event clearance.",
    businessProblem:
      "Festival organizers require coordination across municipal departments and relevant agencies for permissions, safety reviews, traffic considerations, and event-related clearances.",
    projectObjective:
      "Create a centralized digital workflow consolidating festival registration and multi-agency reviews into a structured administrative system.",
    solutionDelivered:
      "Unified application workflow connecting ward officers, fire services, traffic authorities, and relevant departments through coordinated digital reviews.",
    modules: [
      "Single-Window Application",
      "Multi-Agency Review",
      "Consolidated NOC Workflow",
      "Emergency Response Registry",
    ],
    workflow:
      "Organizer submits event and pandal information -> Relevant departments conduct reviews -> Safety and administrative requirements are checked -> The application proceeds through the applicable approval workflow.",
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
      "B2B industrial engineering platform presenting filtration, drying, reaction, and process equipment for chemical, pharmaceutical, and industrial applications.",
    businessProblem:
      "Complex equipment specifications and engineering capabilities need clear digital presentation for procurement professionals, plant engineers, EPC contractors, and B2B buyers.",
    projectObjective:
      "Build an industrial platform presenting equipment specifications, technical information, engineering capabilities, certifications, project references, and RFQ pathways.",
    solutionDelivered:
      "B2B engineering platform covering structured product catalogues, technical specification pages, engineering content, certification information, project details, and enquiry workflows.",
    modules: [
      "Equipment Catalogue",
      "Engineering Specification Sheets",
      "RFQ Submission Workflow",
      "Project Gallery",
    ],
    workflow:
      "Engineering or procurement user reviews equipment specifications -> Selects technical requirements -> Submits an RFQ -> Sales engineering team receives and processes the enquiry.",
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
      "Digital municipal dog registration and licensing workflow covering pet-owner registration, vaccination documentation, veterinary review, license issuance, and renewal tracking.",
    businessProblem:
      "Municipal veterinary teams need structured digital records for domestic dogs, vaccination documentation, pet-owner information, licensing, and renewals.",
    projectObjective:
      "Implement a centralized pet registration and licensing system that improves municipal record management and digital renewal workflows.",
    solutionDelivered:
      "Pet registration portal covering pet profiles, vaccination document submission, microchip information, veterinary review, digital licensing, and renewal reminders.",
    modules: [
      "Vaccination Certificate Upload",
      "Microchip Information",
      "Annual Renewal Notifications",
      "Veterinary Officer Review",
    ],
    workflow:
      "Pet owner registers the pet and uploads vaccination documentation -> Veterinary officer reviews the information -> Application is approved -> Municipal license is issued with renewal tracking.",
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
      "Municipal cat registration and licensing workflow covering pet profiles, vaccination records, document verification, veterinary review, and license issuance.",
    businessProblem:
      "Municipal veterinary teams require structured records for domestic cats, pet ownership information, vaccination records, and licensing.",
    projectObjective:
      "Provide an accessible registration workflow for pet owners and a structured verification and record-management system for municipal teams.",
    solutionDelivered:
      "Registration workflow with pet profile management, digital document submission, vaccination verification, officer review, and municipal license generation.",
    modules: [
      "Pet Profile Registry",
      "Veterinary Document Vault",
      "Civic Officer Verification",
      "Digital License Download",
    ],
    workflow:
      "Pet owner submits the cat's profile and supporting veterinary information -> Municipal officer reviews documentation -> Registration is approved -> Digital license is generated.",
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
      "Corporate digital platform presenting data center construction, electrical infrastructure, cleanroom engineering, MEP capabilities, and critical infrastructure expertise.",
    businessProblem:
      "Enterprise technology and data center audiences need a professional digital platform communicating complex engineering capabilities, infrastructure standards, and project expertise.",
    projectObjective:
      "Present data center construction capabilities, critical infrastructure engineering, reliability-focused delivery, technical expertise, and project capabilities through a high-performance corporate platform.",
    solutionDelivered:
      "Corporate infrastructure portal showcasing data hall engineering, electrical systems, precision cooling, mission-critical construction capabilities, and executive enquiry workflows.",
    modules: [
      "Infrastructure Capability Matrix",
      "Mission-Critical Engineering Showcase",
      "Safety & Uptime Information",
      "Executive Contact Form",
    ],
    workflow:
      "Enterprise visitor reviews infrastructure capabilities -> Explores relevant engineering services -> Submits a technical consultation request -> Inquiry is routed to the appropriate team.",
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
      "Real estate digital platform presenting residential and commercial developments, redevelopment projects, project details, RERA information, locations, and lead-generation workflows.",
    businessProblem:
      "Property marketing needs a structured digital experience for communicating architecture, amenities, project documentation, compliance information, and buyer enquiries.",
    projectObjective:
      "Create a property discovery platform supporting project exploration, architectural presentation, location information, compliance content, site-visit requests, and lead capture.",
    solutionDelivered:
      "Property discovery platform featuring project galleries, site information, project details, compliance content, lead capture, and site-visit enquiry workflows.",
    modules: [
      "Property Showcase",
      "RERA Information",
      "Lead Capture & CRM Gateway",
      "Construction Progress Information",
    ],
    workflow:
      "Prospective buyer explores project information -> Reviews amenities and location -> Initiates an enquiry or site visit -> Lead is routed to the real estate sales team.",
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
      "Corporate interiors and architecture portfolio platform presenting commercial interiors, executive workplaces, boardrooms, design capabilities, project photography, and consultation enquiries.",
    businessProblem:
      "The company needs a digital presence that communicates corporate interiors, architecture, craftsmanship, workplace design, and its project portfolio.",
    projectObjective:
      "Deliver a polished digital portfolio presenting commercial architecture, workplace interiors, materials, craftsmanship, projects, and consultation pathways.",
    solutionDelivered:
      "Corporate architecture showcase with curated project galleries, material narratives, sector information, design storytelling, and consultation enquiry workflows.",
    modules: [
      "Architectural Gallery",
      "Material & Craftsmanship Narratives",
      "Client Sector Index",
      "Consultation Enquiry Workflow",
    ],
    workflow:
      "Visitor reviews the project portfolio -> Explores relevant sectors and design capabilities -> Submits a consultation or project enquiry -> The enquiry is routed to the design team.",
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
      "E-governance platforms, statutory portals, citizen service systems, welfare application workflows, regulatory licensing systems, and municipal digital services for government departments and public-sector organizations.",
    businessImpact: [
      "Digital delivery of citizen services through centralized online workflows",
      "Application tracking and structured departmental processing",
      "Audit trails that support accountability and operational governance",
    ],
    architecture:
      "Multi-role workflow architecture with citizen self-service interfaces, departmental dashboards, document verification, approval workflows, notifications, certificate generation, and administrative reporting.",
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
      "Municipal corporations, Smart City SPVs, welfare boards, state urban development authorities, government departments, and public-sector organizations.",
    faqs: [
      {
        question:
          "Can an e-governance portal integrate with existing municipal accounting and government systems?",
        answer:
          "Yes. The platform can be designed with secure APIs and integration layers for municipal ERP systems, payment gateways, SMS providers, document repositories, authentication services, and other approved systems. Feasibility depends on the availability and permissions of the relevant APIs.",
      },
    ],
  },

  {
    id: "sol-2",
    slug: "business-process-workflow-automation",
    title: "Business Process & Workflow Automation",
    category: "Enterprise Transformation",
    overview:
      "Digital workflow systems that help replace manual email chains, spreadsheet approvals, paper files, repetitive administrative tasks, and disconnected business processes with configurable online workflows.",
    businessImpact: [
      "Structured multi-stage approval and operational workflows",
      "Centralized visibility into tasks, approvals, and process bottlenecks",
      "Improved accountability through role-based permissions and activity logs",
    ],
    architecture:
      "Workflow architecture with configurable transition rules, approval matrices, escalation policies, notifications, role-based task management, document generation, and business reporting.",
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
      "Growing enterprises, manufacturing units, EPC contractors, professional service firms, logistics companies, and organizations seeking business process automation.",
    faqs: [
      {
        question:
          "Can approval workflows change when our organizational hierarchy changes?",
        answer:
          "Yes. Approval matrices, user roles, delegation rules, escalation policies, and workflow stages can be designed as configurable business rules so authorized administrators can adapt processes without rebuilding the entire application.",
      },
    ],
  },

  {
    id: "sol-3",
    slug: "industrial-b2b-commerce-rfq-systems",
    title: "Industrial B2B Commerce & Technical RFQ Systems",
    category: "Industrial Technology",
    overview:
      "Technical B2B websites, industrial product catalogues, engineering specification systems, configurable RFQ platforms, technical document libraries, and lead workflows for manufacturers and engineering companies.",
    businessImpact: [
      "Structured capture of engineering and procurement enquiries",
      "Technical specification discovery for industrial products",
      "A clearer transition from product discovery to RFQ submission",
    ],
    architecture:
      "Technical catalogue frontend connected to product data, specification APIs, technical document repositories, configurable RFQ workflows, CRM routing, and analytics.",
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
      "Process equipment manufacturers, chemical machinery exporters, pharmaceutical equipment companies, EPC contractors, industrial suppliers, and precision engineering firms.",
    faqs: [
      {
        question:
          "Can engineers access CAD drawings, datasheets, and technical documents after submitting an enquiry?",
        answer:
          "Yes. Technical assets can be organized in controlled document libraries. Access can depend on enquiry submission, authentication, user roles, or other approved business rules. Specific CAD formats and integrations depend on project requirements.",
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
      "Architecting Resilient Citizen Portals: Lessons from Municipal Deployments",
    category: "E-Governance",
    author: "ADYANTA Engineering Team",
    publishedDate: "2025-02-15",
    readTime: "6 min read",
    summary:
      "An engineering overview of availability, data protection, accessibility, multilingual UX, document workflows, and scalable citizen service platforms for municipal e-governance systems in India.",
    content: `Municipal citizen platforms need to balance reliability, accessibility, security, and operational simplicity.

Citizens may use these platforms for public notices, fire safety applications, statutory registrations, welfare schemes, licensing, certificates, and other municipal services. A well-designed e-governance platform therefore needs to support citizen usability and departmental operations.

### 1. Planning for Variable Traffic

Municipal portals can experience sudden traffic increases during public notice publication, application deadlines, welfare schemes, registrations, and other time-sensitive activities.

Laravel applications can be combined with optimized database queries, caching, queue workers, load balancing, monitoring, and appropriate infrastructure scaling to support changing traffic conditions.

The correct design depends on workload measurements, traffic patterns, infrastructure capacity, and recovery requirements.

### 2. Protecting Sensitive Records

Government and enterprise applications may process identity documents, certificates, applications, personal information, and administrative records.

Role-based access control, secure authentication, encrypted storage, controlled document access, audit logging, backup policies, and secure deployment practices help reduce unauthorized access and improve accountability.

Security controls should be selected according to the sensitivity of the data and the applicable organizational requirements.

### 3. Accessible and Multilingual Interfaces

Public digital services should work across different devices, connection conditions, digital literacy levels, and language requirements.

Responsive interfaces, clear forms, accessible controls, multilingual content, readable typography, and predictable navigation help make citizen applications easier to use.

Accessibility should be evaluated through appropriate testing rather than assumed from responsive design alone.

### 4. Workflow Visibility

Digital transformation is not simply the replacement of paper forms with online forms.

Effective e-governance systems also need departmental queues, application states, role-based task assignment, escalation rules, notifications, reporting, and activity histories so that administrators can understand the status of an application.

### 5. Integrations and Operational Ownership

Integrations with payment gateways, messaging services, identity verification systems, and document repositories should be designed around approved access, documented interfaces, failure handling, and audit requirements.

Operational planning should also cover backups, monitoring, incident response, maintenance, and ownership of the deployed system.`,
    faqs: [
      {
        question:
          "What is one of the most important design factors for municipal e-governance applications?",
        answer:
          "A municipal platform should combine a clear citizen experience with reliable backend workflows, secure document handling, role-based access, application tracking, and operational visibility for departmental users.",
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
      "Grounded Enterprise AI: Building Reliable Corporate Chat Assistants",
    category: "Artificial Intelligence",
    author: "ADYANTA AI Research Group",
    publishedDate: "2025-01-28",
    readTime: "5 min read",
    summary:
      "How businesses can build grounded AI assistants using approved company knowledge, retrieval-based architectures, controlled responses, lead qualification, and human handoff workflows.",
    content: `Enterprise AI assistants should be designed around trustworthy business information rather than unrestricted content generation.

For software companies, manufacturers, service organizations, and B2B businesses, an AI assistant may answer questions about services, products, documentation, project processes, support information, or commercial enquiries.

### 1. Grounded Retrieval

A corporate AI assistant should retrieve relevant information from approved business content before generating a response.

Retrieval-augmented generation (RAG), structured knowledge bases, source-controlled documents, response boundaries, and explicit uncertainty handling can help reduce unsupported answers.

When information is unavailable, the assistant should communicate the limitation and provide an appropriate human contact pathway rather than inventing an answer.

### 2. Clear Response Boundaries

AI responses should distinguish approved facts from generated explanations.

Important commercial, technical, legal, or operational information should be checked against trusted sources. The system should avoid promising capabilities, delivery dates, prices, integrations, or certifications that have not been confirmed.

### 3. Turning Enquiries Into Action

An AI chatbot can identify useful enquiry information.

When a visitor asks about software development scope, timelines, integrations, pricing, ERP systems, mobile applications, or automation, the assistant can collect structured requirements and provide a human sales handoff.

Personal information should only be collected when necessary and handled according to the organization's privacy and security requirements.

### 4. Connecting AI With Business Systems

AI becomes more useful when connected to approved workflows.

Depending on requirements, an assistant can connect with CRM systems, lead management, knowledge bases, document repositories, support workflows, analytics, messaging services, and internal applications through controlled APIs.`,
    faqs: [
      {
        question:
          "How can a corporate AI chatbot reduce unsupported or fabricated answers?",
        answer:
          "A grounded architecture can restrict responses to approved business knowledge, retrieve relevant source material before generation, define clear response boundaries, validate important information, and route uncertain requests to human support.",
      },
    ],
    relatedServices: [
      "ai-development-chatbots",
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
      "Laravel & Modern PHP for Enterprise Applications: Architecture Best Practices",
    category: "Backend Engineering",
    author: "ADYANTA Backend Architecture Group",
    publishedDate: "2025-01-10",
    readTime: "7 min read",
    summary:
      "A practical guide to Laravel and PHP application architecture covering service layers, validation, queues, database optimization, security, APIs, and maintainable backend engineering.",
    content: `Laravel and modern PHP can provide a structured foundation for business applications, APIs, administrative platforms, ERP systems, CRM applications, e-governance systems, and workflow automation products.

### 1. Clear Application Boundaries

Separating HTTP routing, validation, authorization, and business logic helps keep applications maintainable.

Form Requests can handle validation and authorization while service layers and domain-oriented components encapsulate reusable business operations.

The right level of abstraction depends on application complexity. Additional layers should improve clarity and testability rather than introduce unnecessary indirection.

### 2. Background Queues

Tasks such as PDF generation, bulk notifications, document processing, imports, exports, scheduled reports, and third-party API operations may be moved into background queues.

This can keep user-facing requests responsive while dedicated workers process longer-running operations.

Queue retries, idempotency, failure handling, monitoring, and dead-letter or failed-job procedures should be considered where appropriate.

### 3. Database Performance

Enterprise applications depend on effective database design.

Indexes, efficient relationships, query optimization, pagination, caching, proper transaction handling, and monitoring become increasingly important as data grows.

Performance changes should be guided by query analysis and representative workload testing.

### 4. Security and Access Control

Authentication alone is not sufficient for enterprise systems.

Role-based authorization, permission management, secure session handling, validation, CSRF protection where applicable, rate limiting, secure file handling, logging, and regular dependency updates should be considered throughout the application lifecycle.

### 5. Testing and Deployment

Automated tests, environment-specific configuration, controlled migrations, deployment checks, backups, monitoring, and rollback procedures help make releases more predictable.

The final architecture should be selected according to application requirements, team capabilities, workload, and operational constraints.`,
    faqs: [
      {
        question:
          "Can Laravel be used for large enterprise applications?",
        answer:
          "Yes. Laravel can support enterprise applications when the architecture is designed around appropriate database performance, caching, queues, security, infrastructure capacity, testing, monitoring, and maintainable application boundaries.",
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
      "Corporate headquarters and primary engineering location of ADYANTA Technologies Pvt. Ltd., serving software development, enterprise applications, e-governance, AI automation, cloud, cybersecurity, and digital transformation projects.",
    isHQ: true,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours: "Mon–Sat, 09:00 AM–07:00 PM IST",
    coverageNote:
      "Corporate headquarters serving clients across Navi Mumbai, Panvel, Mumbai Metropolitan Region, Maharashtra, India, and international markets.",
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
      "Regional service coverage for businesses, municipal organizations, public-sector projects, industrial companies, and enterprise technology requirements across Panvel, Navi Mumbai, Mumbai, and Maharashtra.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours: "Mon–Sat, 09:00 AM–07:00 PM IST",
    coverageNote:
      "Regional delivery coverage for e-governance, enterprise software, industrial digital platforms, web development, automation, and digital transformation projects.",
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
      "Remote software engineering and technology delivery for organizations across Indian states and Union Territories, including businesses, public-sector organizations, startups, manufacturers, and growing enterprises.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours: "Mon–Sat, 09:00 AM–07:00 PM IST",
    coverageNote:
      "Serving organizations across India with custom software development, web and mobile applications, ERP, CRM, AI automation, cloud, cybersecurity, API integration, and digital transformation services.",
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
      "Remote software engineering, enterprise application development, cloud modernization, web development, and technical consulting services for North American businesses and organizations.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours:
      "Mon–Sat, 09:00 AM–07:00 PM IST (Flexible Timezone Overlap)",
    coverageNote:
      "International remote delivery for custom software engineering, dedicated development requirements, enterprise web applications, cloud modernization, and technology consulting.",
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
      "Remote technology services for UAE and GCC businesses covering enterprise websites, software platforms, real estate digital solutions, ERP systems, automation, and B2B technology requirements.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours:
      "Mon–Sat, 09:00 AM–07:00 PM IST (Flexible Timezone Overlap)",
    coverageNote:
      "Remote enterprise web development, custom software, real estate technology platforms, ERP, business automation, and digital transformation services for Middle East organizations.",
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
      "where is office",
      "address",
      "headquarters",
      "location",
      "kamothe",
      "panvel",
      "navi mumbai",
      "sector 34",
      "mansarovar station road",
      "tagline",
      "origin",
    ],
    answer:
      'ADYANTA Technologies Pvt. Ltd. is a software engineering and technology solutions company headquartered at 239P+6MX, Mansarovar Station Rd, Sector 34, Kamothe, Panvel, Maharashtra 410209, India. Its stated service areas include custom software development, web development, mobile applications, ERP, CRM, HRMS, AI automation, e-governance platforms, cloud and DevOps, cybersecurity, API integrations, and digital transformation. The company tagline is "FROM ORIGIN TO INFINITY".',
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
      "timing",
      "when open",
      "whatsapp",
      "contact",
      "support",
      "reach",
    ],
    answer:
      "You can contact ADYANTA Technologies Pvt. Ltd. by phone or WhatsApp at +91 90047 63926 or by email at adyantatechnologiespvtltd@gmail.com. The listed corporate office hours are Monday through Saturday, 09:00 AM to 07:00 PM IST. The supplied office address is 239P+6MX, Mansarovar Station Rd, Sector 34, Kamothe, Panvel, Maharashtra 410209, India.",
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
      "pandal",
      "dog license",
      "cat license",
    ],
    answer:
      "The supplied portfolio lists 12 government, municipal, industrial, infrastructure, real-estate, and corporate projects: Panvel Municipal Corporation Main Portal; PMC Fire Brigade NOC Application; UMC Disability Welfare Scheme Portal; UMC Marriage Registration Portal; PMC Marriage Registration Portal; UMC Festival/Pandal Registration; Shiv Shakkti Process Equipment; PMC Dog License Portal; PMC Cat License Portal; Jett4 Data Center Construction Solutions; Bhairaav Group Builders & Developers; and Damian Corporate. Project details and client relationships should be confirmed before presenting them as independently verified case studies.",
    verified: true,
  },

  {
    id: "kb-4",
    category: "Core Capabilities",
    topic: "Services & Technology Stacks",
    keywords: [
      "services",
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
      "software development",
      "api",
      "automation",
    ],
    answer:
      "ADYANTA's listed capabilities include custom software development, corporate web development, Laravel and PHP development, React and TypeScript development, Android and iOS applications, AI chatbots and automation, ERP and CRM systems, HRMS platforms, e-governance software, cloud and DevOps, cybersecurity, API development and integration, business process automation, SEO, SaaS platforms, data and business intelligence, and application support. Specific capabilities and delivery scope should be confirmed against the relevant service offering.",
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
    ],
    answer:
      "Project investment depends on functional scope, number of modules, UI/UX requirements, integrations, architecture, security requirements, hosting infrastructure, deployment model, and timeline. The supplied company information describes a requirement-based proposal approach rather than one fixed price for every project. Visitors can use the Get a Quote form or contact the team with their requirements to request an estimate.",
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

export const INITIAL_LEADS: LeadItem[] = [
  {
    id: "lead-101",
    name: "Rajesh Sharma",
    company: "Apex Industrial Piping Ltd.",
    email: "r.sharma@apexindustrial.in",
    mobile: "+91 98201 44552",
    country: "India",
    state: "Maharashtra",
    city: "Pune",
    service: "Custom Software Development",
    industry: "Manufacturing & Engineering",
    requirement:
      "Needs an automated shop-floor inventory and B2B quotation tool to streamline plant order processing.",
    budget: "₹5,00,000 - ₹10,00,000",
    timeline: "2 - 3 Months",
    source: "Get Quote",
    pageUrl: "/get-a-quote",
    status: "Qualified",
    priority: "High",
    assignedUser: "Sales Lead",
    notes:
      "Initial requirements discussed. A demonstration of similar ERP and workflow modules is planned.",
    createdAt: "2025-02-18T10:30:00Z",
    updatedAt: "2025-02-19T14:00:00Z",
  },

  {
    id: "lead-102",
    name: "Anjali Deshmukh",
    company: "Urban Infrastructure SPV",
    email: "anjali@urbaninfra.org",
    mobile: "+91 91672 88319",
    country: "India",
    state: "Maharashtra",
    city: "Navi Mumbai",
    service: "Corporate Web Development",
    industry: "Municipal & Public Sector",
    requirement:
      "Enquiry about a civic grievance tracking portal inspired by municipal e-governance implementations.",
    budget: "₹10,00,000+",
    timeline: "3 - 6 Months",
    source: "Contact",
    pageUrl: "/contact",
    status: "Contacted",
    priority: "Urgent",
    assignedUser: "Technical Director",
    notes:
      "The enquiry references municipal e-governance and Fire NOC workflows. Awaiting the RFP document.",
    createdAt: "2025-02-20T09:15:00Z",
    updatedAt: "2025-02-20T11:45:00Z",
  },

  {
    id: "lead-103",
    name: "Vikram Mehta",
    company: "Mehta Logistics Network",
    email: "vikram@mehtalogistics.com",
    mobile: "+91 98920 11920",
    country: "India",
    state: "Gujarat",
    city: "Ahmedabad",
    service: "Mobile App Development",
    industry: "Logistics & Supply Chain",
    requirement:
      "Cross-platform driver dispatch and proof-of-delivery mobile application with offline support.",
    budget: "₹3,00,000 - ₹5,00,000",
    timeline: "1 - 2 Months",
    source: "AI Chatbot",
    pageUrl: "/services/mobile-app-development",
    status: "New",
    priority: "Medium",
    assignedUser: "Unassigned",
    notes: "Captured via AI chatbot during an after-hours enquiry.",
    transcript: [
      {
        sender: "user",
        text: "Do you build offline-capable Android apps for drivers?",
        time: "21:04",
      },
      {
        sender: "assistant",
        text: "ADYANTA's listed mobile development capabilities include React Native and offline-capable workflows. Exact implementation depends on requirements.",
        time: "21:04",
      },
      {
        sender: "user",
        text: "I want to speak with someone regarding pricing and timeline.",
        time: "21:05",
      },
    ],
    createdAt: "2025-02-22T21:06:00Z",
    updatedAt: "2025-02-22T21:06:00Z",
  },
];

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
];