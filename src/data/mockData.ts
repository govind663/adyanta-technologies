import {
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

const COMPANY_LOGO_URL = import.meta.env.DEV
  ? "/images/logo/logo-dark.svg"
  : "https://adyanta.shivshaktiequipments.com/assets/images/logo-mark.png";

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

  referenceWeb:
    "https://adyanta.shivshaktiequipments.com/",

  social: {
    linkedin:
      "https://www.linkedin.com/company/adyanta-technologies",

    facebook:
      "https://www.facebook.com/adyantatechnologies",

    instagram:
      "https://www.instagram.com/adyantatechnologies",

    twitter:
      "https://twitter.com/adyantatech",

    youtube:
      "https://www.youtube.com/@adyantatechnologies",
  },

  mission:
    "Empowering enterprises, government organizations, municipal bodies, and forward-thinking businesses with secure digital platforms, e-governance systems, custom software, AI automation, cloud infrastructure, and scalable software architectures.",

  vision:
    "To bridge strong engineering foundations with scalable digital possibilities by delivering secure, measurable, and future-ready technology solutions from origin to infinity.",
};

/* -------------------------------------------------------------------------- */
/* VERIFIED PORTFOLIO                                                         */
/* -------------------------------------------------------------------------- */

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
      "Official municipal web portal supporting citizen information, municipal notices, tender publications, departmental services, public information, and digital civic resources for Panvel Municipal Corporation.",
    businessProblem:
      "Citizens and administrative teams needed a centralized digital platform for civic communications, public notices, tender information, departmental information, and online access to municipal resources.",
    projectObjective:
      "Develop a centralized, secure, accessible, and scalable municipal web platform supporting transparent public information delivery and digital citizen engagement.",
    solutionDelivered:
      "Comprehensive e-governance CMS with role-based publishing permissions, multilingual content publishing, tender archive management, departmental directory, citizen communication workflows, and accessible responsive interfaces.",
    modules: [
      "Civic Notice Board",
      "E-Tender Repository",
      "Department Directory",
      "Citizen Feedback Pipeline",
      "Accessible UI/UX",
    ],
    workflow:
      "Content creation by authorized municipal officers -> Review and approval by designated authority -> Scheduled or immediate publishing -> Public access through responsive web interfaces.",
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
      "Digital Fire NOC application and regulatory workflow platform for building plan submission, document verification, fire safety inspection, officer processing, status tracking, and digital NOC issuance.",
    businessProblem:
      "Manual building-plan inspection, paper-based Fire NOC submissions, fragmented document verification, and limited application visibility created delays for architects, developers, property owners, and departmental teams.",
    projectObjective:
      "Digitize the Fire NOC lifecycle from online architect submission and document scrutiny through field inspection, departmental approval, and digital certificate issuance.",
    solutionDelivered:
      "Secure digital Fire NOC workflow portal with structured application processing, document uploads, automated fee calculation, inspection scheduling, officer review, audit trails, and digital NOC generation.",
    modules: [
      "Architect Plan Upload",
      "Scrutiny & Inspection Workflow",
      "Fee Calculation Engine",
      "Digital Certificate Generation",
      "Live Audit Trail",
    ],
    workflow:
      "Architect submits building drawings and supporting documents -> Department assigns inspection officer -> Digital inspection report is recorded -> Authorized officer reviews application -> Fire NOC is approved and issued.",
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
      "Citizen-facing disability welfare registration and financial assistance application platform designed to simplify online applications, document verification, municipal review, and benefit tracking.",
    businessProblem:
      "Persons with disabilities and their families faced physical visits, manual documentation, long queues, and limited application visibility while applying for municipal welfare assistance.",
    projectObjective:
      "Create an accessible, mobile-first, paperless welfare application platform supporting structured registration, document verification, field review, municipal approval, and benefit tracking.",
    solutionDelivered:
      "Bilingual citizen welfare portal with accessible registration, document submission, verification workflows, beneficiary tracking, grievance support, and administrative dashboards.",
    modules: [
      "UDID Verification",
      "Welfare Scheme Selector",
      "Bank Detail Ingestion",
      "Field Verification Dashboard",
      "Disbursement Tracking",
    ],
    workflow:
      "Beneficiary submits registration and supporting information -> Ward officer verifies documents -> Application moves through departmental review -> Authorized municipal committee processes sanction -> Benefit status is tracked digitally.",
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
      "Online marriage registration platform supporting application submission, appointment scheduling, witness document verification, statutory processing, and digitally verifiable marriage certificates.",
    businessProblem:
      "Applicants and witnesses previously needed repeated physical visits to municipal offices for document submission, verification, appointment coordination, and certificate collection.",
    projectObjective:
      "Move major prerequisite registration activities online while providing structured document verification, appointment scheduling, application tracking, and certificate generation.",
    solutionDelivered:
      "Step-by-step digital marriage registration workflow with applicant and witness document management, pre-scrutiny, registrar scheduling, notice-period tracking, and QR-verifiable certificates.",
    modules: [
      "Applicant & Witness Vault",
      "Registrar Slot Scheduler",
      "Notice Period Tracker",
      "QR-Coded Certificate Generator",
    ],
    workflow:
      "Applicant submits marriage registration information -> Supporting documents are pre-scrutinized -> Registrar appointment is scheduled -> Statutory verification is completed -> Digitally verifiable certificate is issued.",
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
      "Digital marriage permission and registration platform supporting online applications, statutory documentation, identity verification, objection workflows, registrar processing, and formal certificate management.",
    businessProblem:
      "Municipal registry teams needed a standardized digital workflow for processing marriage applications, affidavits, supporting documents, objections, and official records across municipal wards.",
    projectObjective:
      "Create a structured, secure, cloud-ready civil registration platform that improves application tracking, ward-level processing, administrative reporting, and digital record management.",
    solutionDelivered:
      "High-availability public registration portal with guided application stages, objection tracking, registrar verification, role-based administrative access, and digital certificate repository.",
    modules: [
      "Online Application Wizard",
      "Objection Period Window",
      "Registrar Verification Deck",
      "Digital Certificate Repository",
    ],
    workflow:
      "Citizen submits online declaration -> Ward-level verification of supporting documents -> Registrar review or hearing -> Official record is finalized -> Certificate is digitally stored and made available according to workflow permissions.",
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
      "Digital festival and pandal registration platform supporting single-window applications, multi-agency reviews, civic permissions, Fire and Police coordination, and event clearance workflows.",
    businessProblem:
      "Festival organizers required coordination across municipal departments and multiple agencies for permissions, safety reviews, traffic considerations, and event-related clearances.",
    projectObjective:
      "Create a centralized digital workflow that consolidates festival registration and multi-agency review into a structured single-window administrative system.",
    solutionDelivered:
      "Unified application platform connecting Ward Officers, Fire Brigade, Traffic authorities, and relevant departments through coordinated digital review and approval workflows.",
    modules: [
      "Single-Window Application",
      "Multi-Agency Parallel Review",
      "NOC Consolidated Deck",
      "Emergency Response Registry",
    ],
    workflow:
      "Organizer submits event and pandal information -> Relevant departments conduct parallel reviews -> Safety and administrative requirements are checked -> Unified digital approval workflow is completed.",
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
      "B2B industrial engineering website and technical product platform for filtration, drying, reaction, and process equipment used by chemical, pharmaceutical, and industrial organizations.",
    businessProblem:
      "Complex industrial equipment specifications and engineering capabilities required a clearer digital presentation for procurement professionals, plant engineers, EPC contractors, and international B2B buyers.",
    projectObjective:
      "Build a high-authority industrial technology platform presenting equipment specifications, technical information, engineering capabilities, certifications, project references, and RFQ pathways.",
    solutionDelivered:
      "High-performance B2B engineering platform with structured product catalogues, technical specification pages, engineering content, certification presentation, project information, and RFQ generation workflows.",
    modules: [
      "Parametric Equipment Catalog",
      "Engineering Spec Sheets",
      "Interactive RFQ Engine",
      "Global Project Gallery",
    ],
    workflow:
      "Engineering or procurement user reviews equipment specifications -> Selects technical requirements -> Submits structured RFQ -> Sales engineering team receives and processes the inquiry.",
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
      "Digital municipal dog registration and licensing platform supporting pet-owner registration, vaccination documentation, veterinary review, license issuance, and annual renewal workflows.",
    businessProblem:
      "Municipal veterinary teams needed a structured digital registry for domestic dogs, vaccination documentation, pet-owner information, licensing, and renewal tracking.",
    projectObjective:
      "Implement a centralized civic pet registration and licensing system that improves municipal record management and digital renewal workflows.",
    solutionDelivered:
      "Citizen pet registration portal supporting pet profiles, vaccination document submission, microchip information, veterinary review, digital license issuance, and renewal reminders.",
    modules: [
      "Vaccination Certificate Upload",
      "Microchip Entry System",
      "Annual Renewal Notifier",
      "Veterinary Officer Approval Deck",
    ],
    workflow:
      "Pet owner registers pet and uploads vaccination documentation -> Veterinary officer reviews information -> Application is approved -> Digital municipal license is issued with renewal tracking.",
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
      "Municipal cat registration and licensing platform supporting pet profiles, vaccination records, document verification, veterinary review, and digital license issuance.",
    businessProblem:
      "Municipal veterinary teams required a structured digital record system for domestic cats, pet ownership information, health documentation, vaccination records, and licensing.",
    projectObjective:
      "Provide an accessible online registration workflow for pet owners while giving municipal teams a structured system for verification and digital record management.",
    solutionDelivered:
      "Lightweight registration engine with pet profile management, digital document submission, vaccination verification, officer review, and digital municipal license generation.",
    modules: [
      "Pet Profile Registry",
      "Medical History Document Vault",
      "Civic Inspector Verification",
      "Instant License Download",
    ],
    workflow:
      "Pet owner submits feline profile and supporting veterinary information -> Municipal officer reviews documentation -> Registration is approved -> Digital municipal license is generated.",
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
      "Global corporate digital platform presenting mission-critical data center construction, electrical infrastructure, cleanroom engineering, MEP capabilities, and infrastructure expertise.",
    businessProblem:
      "Enterprise technology and data center audiences required a professional digital platform capable of communicating complex mission-critical engineering capabilities, infrastructure standards, and project expertise.",
    projectObjective:
      "Present data center construction capabilities, critical infrastructure engineering, reliability-focused delivery, technical expertise, and international project capabilities through a high-performance corporate platform.",
    solutionDelivered:
      "Corporate infrastructure portal showcasing hyperscale data hall engineering, electrical systems, precision cooling, mission-critical construction capabilities, and executive inquiry workflows.",
    modules: [
      "Hyperscale Capability Matrix",
      "Mission-Critical Engineering Showcase",
      "Safety & Uptime Standards Deck",
      "Secure Executive Contact Form",
    ],
    workflow:
      "Enterprise visitor reviews infrastructure capabilities -> Explores relevant engineering services -> Submits technical consultation request -> Inquiry is routed to the executive or sales team.",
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
      "Premium real estate digital platform presenting residential developments, commercial properties, redevelopment projects, project information, RERA details, location information, and lead generation workflows.",
    businessProblem:
      "Traditional property marketing required a more structured digital experience for communicating architecture, amenities, construction information, project documentation, compliance information, and buyer enquiries.",
    projectObjective:
      "Create a high-quality property discovery platform supporting project exploration, architectural presentation, location information, compliance content, site visit requests, and lead capture.",
    solutionDelivered:
      "Immersive property discovery platform featuring architectural galleries, interactive site information, project details, compliance content, lead capture, and site-visit enquiry workflows.",
    modules: [
      "Interactive Property Showcase",
      "RERA Compliance Ledger",
      "Lead Capture & CRM Gateway",
      "Construction Progress Tracker",
    ],
    workflow:
      "Prospective buyer explores project information -> Reviews amenities and location -> Initiates enquiry or site visit -> Lead is routed to the real estate sales team.",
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
      "Premium corporate interiors and architecture portfolio platform presenting commercial interiors, executive workplaces, boardrooms, design capabilities, project photography, and consultation enquiries.",
    businessProblem:
      "The company required an editorial-quality digital presence capable of communicating its corporate interiors, architecture, craftsmanship, workplace design, and premium project portfolio.",
    projectObjective:
      "Deliver an international-quality digital portfolio presenting commercial architecture, workplace interiors, materials, craftsmanship, completed projects, and consultation pathways.",
    solutionDelivered:
      "Bespoke corporate architecture showcase with curated project galleries, material narratives, project-sector information, design storytelling, and consultation enquiry workflows.",
    modules: [
      "Architectural Gallery",
      "Material & Craftsmanship Narratives",
      "Client Sector Index",
      "Private Consultation Desk",
    ],
    workflow:
      "Corporate or architectural visitor reviews project portfolio -> Explores relevant sector and design capabilities -> Submits consultation or project enquiry -> Design team receives the request.",
    integrations: [
      "High-Resolution Image Delivery Engine",
      "Private Client Inquiry Vault",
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
      "End-to-end e-governance platforms, statutory portals, citizen service systems, welfare application workflows, regulatory licensing systems, and municipal digital services designed for government departments and public-sector organizations.",
    businessImpact: [
      "Digital delivery of citizen services through centralized online workflows",
      "Transparent application tracking and structured departmental processing",
      "Tamper-evident audit trails supporting accountability and operational governance",
    ],
    architecture:
      "Multi-role statutory workflow architecture with citizen self-service interfaces, departmental dashboards, document verification, approval workflows, notification services, digital certificate generation, and administrative reporting.",
    modules: [
      "Citizen Registration Vault",
      "Document Verification Deck",
      "Direct Benefit Transfer Engine",
      "Verifiable QR Certificate Generator",
      "Departmental MIS Reporting",
    ],
    deploymentModels: [
      "State Data Center (SDC)",
      "Government Private Cloud",
      "Dedicated Sovereign VPS",
    ],
    securityStandards: [
      "CERT-In Compliance",
      "OWASP Top 10",
      "Two-Factor Administrative Auth",
      "Role-Based Authorization",
    ],
    targetAudience:
      "Municipal Corporations, Smart City SPVs, Welfare Boards, State Urban Development Authorities, government departments, and public-sector organizations.",
    faqs: [
      {
        question:
          "Can an e-governance portal integrate with existing municipal accounting and government systems?",
        answer:
          "Yes. The platform architecture can expose secure REST APIs and integration layers for municipal ERPs, payment gateways, SMS providers, document repositories, authentication services, and other approved government or enterprise systems.",
      },
    ],
  },

  {
    id: "sol-2",
    slug: "business-process-workflow-automation",
    title: "Business Process & Workflow Automation",
    category: "Enterprise Transformation",
    overview:
      "Digital workflow automation systems that replace manual email chains, spreadsheet approvals, paper files, repetitive administrative work, and disconnected business processes with configurable online workflows.",
    businessImpact: [
      "Faster multi-stage approval and operational workflows",
      "Centralized visibility into pending tasks, approvals, and process bottlenecks",
      "Improved accountability through role-based permissions, activity logs, and audit trails",
    ],
    architecture:
      "Event-driven workflow architecture with configurable transition rules, approval matrices, escalation timers, notifications, role-based task management, document generation, and business reporting.",
    modules: [
      "Visual Workflow Builder",
      "Role-Based Task Inbox",
      "SLA Escalation Engine",
      "Audit Trail Recorder",
      "Automated PDF Generation",
    ],
    deploymentModels: [
      "On-Premise Private Server",
      "Dedicated Cloud Instance",
      "Hybrid Cloud",
    ],
    securityStandards: [
      "Strict Encryption at Rest (AES-256)",
      "Granular Privilege Matrices",
      "Session Invalidation",
    ],
    targetAudience:
      "Growing enterprises, manufacturing units, EPC contractors, professional service firms, logistics companies, and organizations seeking business process automation.",
    faqs: [
      {
        question:
          "Can business approval workflows change when our organizational hierarchy changes?",
        answer:
          "Yes. Approval matrices, user roles, delegation rules, escalation policies, and workflow stages can be designed as configurable business rules so administrators can adapt processes without rebuilding the complete application.",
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
      "Capture of high-intent engineering and procurement enquiries",
      "Structured technical specification selection for industrial products",
      "Faster transition from product discovery to engineering RFQ and sales communication",
    ],
    architecture:
      "High-speed technical catalogue frontend connected to product data, engineering specification APIs, technical document repositories, configurable RFQ workflows, CRM routing, and analytics.",
    modules: [
      "Parametric Spec Filtering",
      "Drawing & Datasheet Vault",
      "Configurable RFQ Cart",
      "Sales Team Auto-Routing",
      "Client Negotiation Ledger",
    ],
    deploymentModels: [
      "Global CDN Edge Cloud",
      "Dedicated Enterprise VPS",
    ],
    securityStandards: [
      "SSL/TLS 1.3",
      "Anti-Scraping Protection",
      "Encrypted Client Communications",
    ],
    targetAudience:
      "Process equipment manufacturers, chemical machinery exporters, pharmaceutical equipment companies, EPC contractors, industrial suppliers, and precision engineering firms.",
    faqs: [
      {
        question:
          "Can engineers access technical CAD drawings, datasheets, and engineering documents after submitting an enquiry?",
        answer:
          "Yes. Technical assets can be organized through controlled document libraries, and access can be connected to enquiry submission, credential verification, user roles, or other business rules.",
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
      "A practical engineering overview of high-availability architecture, data protection, accessibility, multilingual UX, document workflows, and scalable citizen service platforms for municipal e-governance systems in India.",
    content: `When designing digital citizen platforms for municipal corporations and public-sector organizations, reliability, accessibility, security, and operational simplicity are critical engineering considerations.

Citizens may use these platforms for public notices, fire safety applications, statutory registrations, welfare schemes, licensing, certificates, and other municipal services. A well-designed e-governance platform therefore needs to support both citizen usability and departmental operational requirements.

### 1. High-Availability Under Civic Traffic

Municipal portals can experience sudden traffic increases during public notice publication, application deadlines, welfare schemes, registrations, and other time-sensitive civic activities.

Modern Laravel applications can be combined with optimized database queries, Redis caching, queue workers, load balancing, monitoring, and appropriate infrastructure scaling to maintain reliable response times under changing traffic conditions.

### 2. Protecting Sensitive Public Records

Government and enterprise applications may process identity documents, certificates, applications, personal information, and administrative records.

Role-based access control, secure authentication, encrypted storage, controlled document access, audit logging, backup policies, and secure deployment practices help reduce unauthorized access and improve operational accountability.

### 3. Accessible and Multilingual Interfaces

Public digital services should work across different devices, connection conditions, digital literacy levels, and language requirements.

Responsive interfaces, clear forms, accessible controls, multilingual content, readable typography, predictable navigation, and mobile-first workflows help make citizen applications easier to use.

### 4. Workflow Visibility

Digital transformation is not only about replacing paper forms with online forms.

Effective e-governance systems also need departmental queues, application states, role-based task assignment, escalation rules, notifications, reporting, and complete activity histories so that administrators can understand where an application is in the process.`,
    faqs: [
      {
        question:
          "What is one of the most important design factors for municipal e-governance applications?",
        answer:
          "The platform should combine a simple citizen experience with reliable backend workflows, secure document handling, role-based access, application tracking, and operational visibility for departmental users.",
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
      "How businesses can build grounded AI chat assistants using approved company knowledge, retrieval-based architectures, controlled responses, lead qualification, and human handoff workflows.",
    content: `Enterprise AI assistants should be designed around trustworthy business information rather than unrestricted content generation.

For software companies, manufacturers, service organizations, and B2B businesses, an AI assistant may answer questions about services, products, documentation, project processes, support information, or commercial enquiries.

### Grounded Retrieval Over Unsupported Answers

A corporate AI assistant should retrieve information from approved business content before generating a response.

Retrieval-augmented generation (RAG), structured knowledge bases, source-controlled documents, response boundaries, and explicit uncertainty handling can help reduce unsupported answers.

When information is unavailable, the assistant should clearly communicate the limitation and provide an appropriate human contact pathway rather than inventing an answer.

### Converting Commercial Intent Into Action

An AI chatbot can also identify useful enquiry signals.

When a visitor asks about software development scope, project timelines, integrations, pricing, ERP systems, mobile applications, or custom automation, the assistant can collect structured requirement information and provide a human sales handoff.

### Connecting AI With Business Systems

AI becomes more useful when connected to approved business workflows.

Depending on requirements, an assistant can connect with CRM systems, lead management, knowledge bases, document repositories, support workflows, analytics, WhatsApp communication, and internal applications through controlled APIs.`,
    faqs: [
      {
        question:
          "How can a corporate AI chatbot reduce unsupported or fabricated answers?",
        answer:
          "A grounded architecture can restrict responses to approved business knowledge, use retrieval before generation, define clear response boundaries, validate important information, and direct uncertain requests to human support.",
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
      "A practical guide to modern Laravel and PHP architecture for enterprise applications, covering clean service layers, validation, queues, database optimization, security, APIs, and scalable backend engineering.",
    content: `Modern Laravel and PHP application development provides a structured foundation for building business applications, APIs, administrative platforms, ERP systems, CRM applications, e-governance systems, and workflow automation products.

### Clean Architecture With Form Requests and Services

Separating HTTP routing, validation, authorization, and business logic helps keep enterprise applications maintainable.

Form Requests can handle validation and authorization while service layers and domain-oriented components can encapsulate reusable business operations.

### Asynchronous Queues and Background Workers

Tasks such as PDF generation, bulk notifications, document processing, imports, exports, scheduled reports, and third-party API operations may be moved into background queues.

This keeps user-facing requests responsive while dedicated workers process longer-running operations.

### Database Performance

Enterprise applications depend heavily on database design.

Indexes, efficient relationships, query optimization, pagination, caching, proper transaction handling, and monitoring are important when application data grows.

### Security and Access Control

Authentication alone is not sufficient for enterprise systems.

Role-based authorization, permission management, secure session handling, validation, CSRF protection, rate limiting, secure file handling, logging, and regular dependency updates should be considered throughout the application lifecycle.`,
    faqs: [
      {
        question:
          "Can Laravel be used for large enterprise applications?",
        answer:
          "Yes. Laravel can support enterprise applications when the overall architecture is appropriately designed around database performance, caching, queues, security, infrastructure capacity, testing, monitoring, and maintainable application boundaries.",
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
      "Cybersecurity",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* LOCATIONS                                                                  */
/* -------------------------------------------------------------------------- */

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
      "Corporate headquarters and primary engineering center of ADYANTA Technologies Pvt. Ltd., serving software development, enterprise applications, e-governance, AI automation, cloud, cybersecurity, and digital transformation projects.",
    isHQ: true,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours: "Mon–Sat, 09:00 AM–07:00 PM IST",
    coverageNote:
      "Corporate technology headquarters serving clients across Navi Mumbai, Panvel, Mumbai Metropolitan Region, Maharashtra, India, and international markets.",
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
      "Serving Kamothe, Panvel, Navi Mumbai, Mumbai Metropolitan Region (MMR) and surrounding Maharashtra business hubs",
    address:
      "Panvel & Mumbai Metropolitan Region, Maharashtra, India",
    description:
      "Regional delivery coverage for businesses, municipal organizations, public-sector projects, industrial companies, and enterprise technology requirements across Panvel, Navi Mumbai, Mumbai, and Maharashtra.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours: "Mon–Sat, 09:00 AM–07:00 PM IST",
    coverageNote:
      "Regional technology delivery coverage for e-governance, enterprise software, industrial digital platforms, web development, automation, and digital transformation projects.",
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
    addressLine:
      "Virtual Client Delivery & Remote Engineering Network",
    address:
      "Pan-India Corporate & Public Sector Delivery Network",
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
    address:
      "Offshore Development & Architectural Advisory",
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
    addressLine:
      "Remote Client Delivery & Regional Consulting",
    address:
      "GCC & Middle East Technical Practice",
    description:
      "Remote technology services for UAE and GCC businesses covering enterprise websites, software platforms, real estate digital solutions, ERP systems, automation, and B2B technology requirements.",
    isHQ: false,
    phone: "+91 90047 63926",
    email: "adyantatechnologiespvtltd@gmail.com",
    operatingHours:
      "Mon–Sat, 09:00 AM–07:00 PM IST (Flexible Timezone Overlap)",
    coverageNote:
      "Providing remote enterprise web development, custom software, real estate technology platforms, ERP, business automation, and digital transformation services for Middle East organizations.",
    isPhysicalOffice: false,
  },
];

/* -------------------------------------------------------------------------- */
/* CHATBOT KNOWLEDGE                                                           */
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
      'ADYANTA Technologies Pvt. Ltd. is a software engineering and technology solutions company headquartered at 239P+6MX, Mansarovar Station Rd, Sector 34, Kamothe, Panvel, Maharashtra 410209, India. ADYANTA provides custom software development, web development, mobile applications, ERP, CRM, HRMS, AI automation, e-governance platforms, cloud and DevOps, cybersecurity, API integrations, and digital transformation solutions. Our corporate tagline is "FROM ORIGIN TO INFINITY".',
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
      "You can contact ADYANTA Technologies Pvt. Ltd. by phone or WhatsApp at +91 90047 63926 or by email at adyantatechnologiespvtltd@gmail.com. The corporate office operates Monday through Saturday, 09:00 AM to 07:00 PM IST. The official office address is 239P+6MX, Mansarovar Station Rd, Sector 34, Kamothe, Panvel, Maharashtra 410209, India.",
    verified: true,
  },

  {
    id: "kb-3",
    category: "Verified Portfolio",
    topic: "Real Case Studies & Enterprise Platforms",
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
      "ADYANTA's portfolio includes 12 documented enterprise, industrial, real-estate, architecture, and government/municipal technology platforms. These include the Panvel Municipal Corporation Main Portal, PMC Fire Brigade NOC Application, UMC Disability Welfare Scheme Portal, UMC Marriage Registration Portal, PMC Marriage Registration Portal, UMC Festival/Pandal Registration platform, Shiv Shakkti Process Equipment, PMC Dog License Portal, PMC Cat License Portal, Jett4 Data Center Construction Solutions, Bhairaav Group Builders & Developers, and Damian Corporate.",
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
      "ADYANTA's core capabilities include Custom Software Development, Corporate Web Development, Laravel and PHP Development, React and TypeScript Development, Mobile App Development for Android and iOS, AI Chatbots and AI Automation, ERP and CRM Systems, HRMS Platforms, E-Governance Software, Cloud and DevOps Infrastructure, Cybersecurity, API Development and Integration, Business Process Automation, SEO and Digital Marketing, SaaS Platforms, Data and Business Intelligence, and long-term application support and maintenance.",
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
      "Project investment depends on functional scope, number of modules, UI/UX requirements, integrations, technology architecture, security requirements, hosting infrastructure, deployment model, and delivery timeline. ADYANTA provides requirement-based and milestone-oriented proposals rather than using one fixed price for every project. Visitors can use the Get a Quote form or contact the technical team with their requirements for a project estimate.",
    verified: true,
  },
];

/* -------------------------------------------------------------------------- */
/* INITIAL LEADS                                                              */
/* -------------------------------------------------------------------------- */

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
      "Need an automated shop-floor inventory and B2B quotation tool to streamline plant order processing.",
    budget: "₹5,00,000 - ₹10,00,000",
    timeline: "2 - 3 Months",
    source: "Get Quote",
    pageUrl: "/get-a-quote",
    status: "Qualified",
    priority: "High",
    assignedUser: "Sales Lead",
    notes:
      "Initial requirements discussed. Scheduled demonstration of similar ERP and workflow modules.",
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
      "Inquiring regarding a civic grievance tracking portal inspired by municipal e-governance implementations.",
    budget: "₹10,00,000+",
    timeline: "3 - 6 Months",
    source: "Contact",
    pageUrl: "/contact",
    status: "Contacted",
    priority: "Urgent",
    assignedUser: "Technical Director",
    notes:
      "Client referenced municipal e-governance and Fire NOC workflow capabilities. Awaiting RFP document.",
    createdAt: "2025-02-20T09:15:00Z",
    updatedAt: "2025-02-20T11:45:00Z",
  },

  {
    id: "lead-103",
    name: "Vikram Mehta",
    company: "Mehta Logistics Logistics Network",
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
    notes:
      "Captured via AI chatbot during after-hours inquiry.",
    transcript: [
      {
        sender: "user",
        text: "Do you build offline-capable Android apps for drivers?",
        time: "21:04",
      },
      {
        sender: "assistant",
        text: "Yes, ADYANTA engineers cross-platform mobile apps using React Native with local SQLite storage for offline workflows and synchronization.",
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

export const BLOG_ARTICLES = INSIGHTS_ARTICLES.map((a) => ({
  ...a,
  excerpt: a.summary,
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
      "Depending on project requirements, ADYANTA can use Laravel and modern PHP for backend applications, MySQL or compatible relational databases for transactional workloads, Redis for caching and queues, React with TypeScript for modern interfaces, REST APIs for integrations, and cloud or dedicated infrastructure for deployment. Architecture is selected according to scale, security, integration, and operational requirements.",
  },

  {
    id: "faq-3",
    category: "Engagement & Commercials",
    question:
      "How does ADYANTA price custom software development and e-governance projects?",
    answer:
      "ADYANTA generally prepares requirement-based proposals covering discovery, UX/UI, architecture, development, integrations, testing, security requirements, deployment, training, and support. Project pricing depends on scope, modules, complexity, integrations, infrastructure, and delivery timeline, with milestones and acceptance criteria defined in the proposal.",
  },

  {
    id: "faq-4",
    category: "Support & Maintenance",
    question:
      "Does ADYANTA provide AMC, application maintenance, cloud monitoring, and technical support after software deployment?",
    answer:
      "Yes. Depending on the project and support agreement, ADYANTA can provide application maintenance, security updates, vulnerability remediation, infrastructure monitoring, backups, performance optimization, incident support, feature enhancements, administrative training, and ongoing technical assistance.",
  },

  {
    id: "faq-5",
    category: "Data Sovereignty",
    question:
      "Where can government and enterprise application data be hosted?",
    answer:
      "Hosting architecture depends on the organization's security, compliance, infrastructure, and operational requirements. Deployment can be designed for approved State Data Centers, government or private infrastructure, dedicated servers, private cloud environments, or compliant Indian cloud regions. Data residency and access controls should be defined according to the applicable organization's policies and legal requirements.",
  },

  {
    id: "faq-6",
    category: "Custom Software Development",
    question:
      "Does ADYANTA build custom software applications for businesses and enterprises?",
    answer:
      "Yes. ADYANTA develops requirement-specific business applications including workflow automation systems, ERP and CRM platforms, HRMS solutions, customer portals, internal dashboards, SaaS products, B2B platforms, API-driven applications, and other custom enterprise software.",
  },

  {
    id: "faq-7",
    category: "Web Development",
    question:
      "Does ADYANTA provide website development services in Navi Mumbai, Panvel, Mumbai, and across India?",
    answer:
      "Yes. ADYANTA provides corporate website development, enterprise web applications, CMS development, e-commerce and B2B platforms, SEO-focused websites, React and Laravel development, API integrations, performance optimization, and ongoing website maintenance for organizations in Navi Mumbai, Panvel, Mumbai, Maharashtra, and other Indian and international markets.",
  },

  {
    id: "faq-8",
    category: "AI & Automation",
    question:
      "Can ADYANTA integrate AI automation and AI chatbots into existing business applications?",
    answer:
      "Yes. AI capabilities can be integrated into websites, internal business applications, CRM workflows, knowledge bases, document-processing systems, customer support interfaces, lead qualification workflows, and other approved business processes. The implementation depends on data sources, security requirements, integrations, and the intended AI use case.",
  },

  {
    id: "faq-9",
    category: "Mobile App Development",
    question:
      "Does ADYANTA develop Android and iOS mobile applications?",
    answer:
      "Yes. ADYANTA can develop mobile applications for Android and iOS, including business applications, field-service applications, logistics applications, customer apps, workflow applications, offline-capable solutions, API-connected applications, and applications requiring synchronization with enterprise systems.",
  },

  {
    id: "faq-10",
    category: "Cloud & DevOps",
    question:
      "Can ADYANTA help with cloud deployment, DevOps, application performance, and infrastructure management?",
    answer:
      "Yes. Cloud and DevOps services can include application deployment, server configuration, CI/CD workflows, database management, backups, monitoring, caching, queue workers, security hardening, performance optimization, SSL configuration, scaling, and ongoing infrastructure support according to project requirements.",
  },
];