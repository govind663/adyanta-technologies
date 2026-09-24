# Requirements Document

## 1. Application Overview

### 1.1 Application Name
ADYANTA Technologies Corporate Platform & Management System

### 1.2 Application Description
A unified corporate web portal and integrated digital management system for ADYANTA Technologies Pvt. Ltd. (Tagline: \"FROM ORIGIN TO INFINITY\"). The platform delivers an enterprise public presence, an AI-powered consultation chatbot with WhatsApp handoff, first-party privacy-respecting analytics, a multi-channel lead CRM, and a comprehensive administrative Content Management System (CMS) governing services, solutions, industry verticals, verified case studies, media galleries, insights, locations, and SEO configurations.

---

## 2. Target Users and Core Scenarios

### 2.1 Target Users
- **Enterprise, SME & Public Sector Clients**: Prospective clients exploring custom software, municipal/e-governance portals, AI solutions, cloud infrastructure, and ERP/CRM systems.
- **Job Applicants**: Candidates browsing openings and submitting job applications.
- **Sales & Support Operations**: Teams tracking and qualifying inbound leads, managing WhatsApp handoffs, recording notes, and exporting lead pipelines.
- **Content & System Administrators**: Operations staff maintaining services, solutions, industry pages, portfolio case studies, knowledge bases, gallery assets, and SEO metadata.

### 2.2 Core Scenarios
- **Capability Discovery & Case Study Inspection**: Visitors navigate through services, solutions, 21+ industry verticals, and 12 verified public/enterprise deployments with active live URLs.
- **Multi-Touch Inbound Conversion**: Visitors submit Get a Quote forms, contact requests, career applications, or service-specific inquiries that route automatically into the unified CRM.
- **Grounded AI Consultation**: Visitors interact with the on-page AI assistant for service overviews, lead qualification, and instant handoff to WhatsApp (`+91 90047 63926`).
- **Complete CMS & CRM Administration**: Administrators manage CMS entities (Services, Solutions, Industries, Portfolio, Insights, Galleries, FAQs, Locations) and process leads across pipeline statuses.

---

## 3. Page Structure and Functional Specifications

### 3.1 Information Architecture

```
ADYANTA Platform
├── Public Web Portal
│   ├── Sticky Header (Mega Menus, Theme Switcher, Direct Actions)
│   ├── Homepage (/)
│   ├── About Us (/about)
│   ├── Services System (/services, /services/{slug})
│   ├── Solutions System (/solutions, /solutions/{slug})
│   ├── Industries System (/industries, /industries/{slug})
│   ├── Technology Hubs (/technology, /ai, /cloud, /cybersecurity, /erp-crm, /mobile-app-development, /web-development)
│   ├── Portfolio & Case Studies (/portfolio, /portfolio/{slug})
│   ├── Insights & Articles (/insights, /insights/{slug})
│   ├── Media Gallery (/gallery)
│   ├── Locations Directory (/locations, /locations/{country}/{state}/{city})
│   ├── Interactive Get a Quote (/get-a-quote)
│   ├── Careers (/careers)
│   ├── FAQ (/faq)
│   ├── Contact Us (/contact)
│   ├── Legal Pages (/privacy-policy, /terms, /refund-policy, /cookie-policy, /sitemap)
│   └── Luxury Global Footer & Back-to-Top
├── Grounded AI Chatbot Widget (Floating Persistent Drawer)
└── Admin CMS & CRM System
    ├── Authentication (/admin/login)
    ├── Dashboard & Visitor Analytics (/admin/dashboard)
    ├── Unified Lead CRM (/admin/leads)
    ├── Content Management (/admin/content)
    │   ├── Services Manager
    │   ├── Solutions Manager
    │   ├── Industries Manager
    │   ├── Portfolio Manager
    │   ├── Insights / Blog Manager
    │   ├── Media Gallery Manager
    │   ├── FAQ Manager
    │   └── Locations Manager
    ├── AI Chatbot Knowledge Base Manager (/admin/chatbot-kb)
    ├── SEO & Metadata Configurator (/admin/seo)
    └── System Settings (/admin/settings)
```

---

### 3.2 Design System & Visual Tokens

- **Color Palette Tokens**:
  - Primary Navy: `#071A3D`
  - Secondary Deep Blue: `#0B2A5B`
  - Primary Accent Saffron: `#F59E0B`
  - Secondary Accent Deep Saffron: `#E87517`
  - Metallic Gold Accent: `#C58A24`
  - Light Background: `#F8FAFC`
  - Dark Background: `#0F172A`
  - Muted Neutral: `#64748B`
- **Theme Support**: Persistent Light and Dark mode toggle with preference persistence.
- **Visual Elements**: Refined card shadows, subtle border highlights, smooth transitions, and distinct active states.
- **Breadcrumb Hero on Inner Pages**: Full-width header banner with dark overlay, Saffron accent highlights, dynamic title, and interactive breadcrumb trail navigation.

---

### 3.3 Public Web Portal Specifications

#### 3.3.1 Global Sticky Header & Navigation
- **Branding**: Official logo linking to `/` with tagline \"FROM ORIGIN TO INFINITY\".
- **Navigation Structure**: Mega menu grouping for Services (22 items), Solutions, Industries (21+ items), Technology Hubs, Portfolio, Insights, Locations, and Company.
- **Quick Action Triggers**: Theme toggle, direct call trigger (`tel:+919004763926`), WhatsApp CTA (`https://wa.me/919004763926`), and \"Get a Quote\" CTA button.
- **Sticky Header Behavior**: Seamless visual transition from semi-transparent overlay to solid backdrop on scroll.

#### 3.3.2 Homepage (`/`) Structure & Narrative Flow
1. **Hero Slider (5 Full-Width Animated Slides)**:
   - *Controls*: 5-6 second autoplay cycle, pause on hover, previous/next controls, dot indicators, keyboard arrow support, and mobile touch swipe.
   - *Slide 1*: \"Technology From Origin to Infinity — Build Smarter. Transform Faster. Scale Further.\" CTAs: Explore Solutions, Request Consultation.
   - *Slide 2*: \"Custom Software Built Around Your Business — Workflow automation to enterprise platforms.\" CTAs: Custom Software, View Case Studies.
   - *Slide 3*: \"AI That Works With Your Business — AI automation, intelligent chatbots and data solutions.\" CTAs: AI Solutions, Try AI Chatbot.
   - *Slide 4*: \"Enterprise Technology. Real Business Outcomes. — ERP, CRM, HRMS, portals and integrations.\" CTAs: Enterprise Portals, Get Architecture Audit.
   - *Slide 5*: \"Technology for India and Global Businesses — Solutions for startups, SMEs, enterprises and institutions.\" CTAs: Pan-India Services, Global Delivery.
2. **Capability Metric Strip**: Operational numbers highlighting delivered e-governance systems, deployed enterprise platforms, and verified performance.
3. **About Summary & Trust Block**: Introduction to ADYANTA Technologies Pvt. Ltd., Kamothe headquarters, engineering values, and delivery rigor.
4. **Core Services Grid**: Cards showcasing core service offerings with \"Learn More\", \"Get Quote\", and direct \"WhatsApp\" actions.
5. **AI & Digital Transformation Highlight**: Dedicated block detailing automated pipelines, NLP engines, and intelligent decision systems.
6. **Solutions Architecture**: Enterprise modules overview (Citizen Portals, ERP Systems, Cloud Migration Engines).
7. **Industry Verticals Showcase**: Segmented interactive cards representing core sectors served.
8. **Verified 12 Portfolio Showcase**: Interactive showcase displaying live verified systems with direct external domain links.
9. **Technology Ecosystem**: Categorized display covering frontend, backend, cloud, AI, database, and cybersecurity competencies.
10. **How We Work (Methodology)**: 5-stage delivery cycle (Discovery & Blueprinting, Architecture & Security, Agile Development, Quality Verification, Deployment & Scale).
11. **Why ADYANTA**: Differentiators emphasizing technical depth, municipal compliance experience, transparent milestones, and ongoing SLA maintenance.
12. **Pan-India & Global Delivery Reach**: Visual map of regional operations from Navi Mumbai to domestic and international client nodes.
13. **AI Chatbot Interactive Teaser**: In-page interactive prompt inviting visitors to test knowledge queries.
14. **Latest Insights & Whitepapers**: Editorial article preview cards with reading time and topic tags.
15. **FAQ Accordion**: Structured Q&A covering engagement models, project timelines, security, and municipal compliance.
16. **High-Impact Lead CTA Banner**: Full-width conversion card with direct quotation and call triggers.
17. **Kamothe Office Map & Contact Block**: Embedded interactive map centered on Sector-34, Kamothe, Navi Mumbai, with operating hours and contact data.

#### 3.3.3 Core Services Catalog (`/services`, `/services/{slug}`)
- **Catalog Directory (`/services`)**: Filterable grid displaying 22 service offerings.
- **Individual Service Pages (`/services/{slug}`)**: Dedicated CMS-driven landing pages covering scope of deliverables, architectural blueprints, verified case studies, specific FAQs, and instant quotation inquiry form.
- **22 Core Services Covered**: Custom Software Development, Enterprise Web Application Development, Mobile App Development (iOS & Android), E-Governance & Municipal Portal Development, AI & Machine Learning Solutions, Generative AI & Conversational Chatbot Development, Cloud Architecture & DevOps Engineering, Enterprise ERP & CRM Implementation, Cybersecurity Auditing & Compliance Engineering, UI/UX Design & Digital Product Prototyping, Data Analytics & BI Reporting Engines, API Development & Microservices Architecture, Legacy System Modernization & Cloud Migration, E-Commerce & B2B Portal Engineering, Workflow Automation & RPA, Database Engineering & High-Availability Architecture, IoT Solutions & Industrial Automation Portals, Quality Assurance & Automated Testing Services, IT Consulting & Digital Transformation Strategy, Dedicated Engineering Team & Staff Augmentation, Maintenance Support & SLA Operations, SEO Performance Optimization & Web Audits.

#### 3.3.4 Industry Verticals Catalog (`/industries`, `/industries/{slug}`)
- **Industries Matrix (`/industries`)**: Interactive overview across 21+ industry verticals.
- **Individual Industry Pages (`/industries/{slug}`)**: Dedicated pages detailing domain pain points, regulatory compliance, technical architectures, relevant case studies, and inquiries.
- **Industry Verticals Covered**: Municipal & Public Governance, Process Equipment & Manufacturing, Real Estate Infrastructure & Construction, Healthcare Clinics & Hospital Systems, BFSI, Logistics Warehousing & Supply Chain, Retail & CPG, Education & E-Learning, Hospitality Travel & Tourism, Energy Utilities & Renewable Power, Legal & Professional Services, Pharmaceuticals & Life Sciences, Agriculture & Agritech, Media Entertainment & Publishing, Automotive & Dealerships, Telecommunications & ISP Systems, Non-Profit & NGO Operations, Food Beverage & Cloud Kitchens, Facility Management & Security, Defense Aerospace & Heavy Engineering, Startups & Technology Incubators.

#### 3.3.5 Technology Hubs (`/technology`, `/ai`, `/cloud`, `/cybersecurity`, `/erp-crm`, `/mobile-app-development`, `/web-development`)
- Comprehensive technical landing pages detailing frameworks, deployment stacks, performance benchmarks, and architectural patterns.

#### 3.3.6 Verified Portfolio System (`/portfolio`, `/portfolio/{slug}`)
- **Verified Project Roster** (12 Live Systems with verified external links):
  1. *Panvel Municipal Corporation (PMC) Main Portal*
  2. *PMC Fire Brigade NOC Application* (`https://fire.smartpmc.co.in`)
  3. *UMC Disability Welfare Scheme Portal (Divyang Yojana)* (`https://umc.divyangyojana.com`)
  4. *UMC Marriage Registration Portal* (`https://marriage.rtsumc.com`)
  5. *PMC Marriage Registration Portal* (`https://pmc.marriagepermission.com`)
  6. *UMC Festival / Pandal Registration Portal* (`https://smartumc.com/pandal_app`)
  7. *Shiv Shakkti Process Equipment Portal* (`http://shivshaktiequipments.com`)
  8. *PMC Dog License Portal* (`https://dog-license.smartpmc.co.in`)
  9. *PMC Cat License Portal* (`https://cat-license.smartpmc.co.in`)
  10. *Jett4 Data Center Construction Portal* (`https://www.jett4.com`)
  11. *Bhairaav Group Builders & Developers Portal* (`https://bhairaav.com`)
  12. *Damian Corporate Portal* (`https://damiancorporate.com`)
- **Features**: Category filtering (Municipal, Industrial, Real Estate, Corporate), direct link triggers to live domains, verified metric highlights, and project architecture summaries.

#### 3.3.7 Media Gallery (`/gallery`)
- **Categorized Tabs**: All, Tech, Software, AI, Cloud, Web, Mobile, ERP, Government, Manufacturing.
- **Image Viewer**: Lightbox modal with zoom, caption display, and structured alt-text for SEO.

#### 3.3.8 Insights & Knowledge Articles (`/insights`, `/insights/{slug}`)
- Articles categorized with search, author profile, publication date, calculated reading time, social sharing links, embedded FAQs, and related internal article recommendations.

#### 3.3.9 Interactive Get a Quote System (`/get-a-quote`)
- Multi-step structured inquiry form:
  - Step 1: Select required service(s) from 22 service categories.
  - Step 2: Define industry vertical and expected delivery timeline.
  - Step 3: Select estimated budget bracket.
  - Step 4: Contact details (Full Name, Company Name, Work Email, Phone Number, Requirement Scope).

#### 3.3.10 Locations & Regional Coverage (`/locations`, `/locations/{country}/{state}/{city}`)
- **Headquarters Location**: Kamothe, Sector-34, Navi Mumbai, Maharashtra, India.
- **Regional & Global Directories**: Dedicated landing pages structured by state/city and international nodes detailing localized contact options and delivery reach.

#### 3.3.11 Luxury Global Footer & Back-to-Top
- Complete brand statement, corporate address, operating hours, quick links to services, industries, technology hubs, portfolio, and legal policies.
- Floating Back-to-Top button positioned at bottom-right, offset to prevent overlap with the floating AI Chatbot widget.

---

### 3.4 AI Chatbot Widget Specifications

- **Presentation**: Floating launcher button (bottom-right); opens as a slide-out drawer on desktop and a clean full-screen overlay on mobile.
- **Grounded Knowledge Base**: Operates solely on verified corporate data (services, verified portfolio URLs, office address, operating hours, contact details).
- **Preset Quick Prompts**:
  - \"Explore Municipal & Government Portals\"
  - \"Request a Custom Software Quote\"
  - \"Our Office Location & Contact\"
  - \"Connect Directly on WhatsApp\"
- **In-Chat Lead Capture**: Prompts for Name, Email, Phone, and Project Requirements when visitor shows commercial intent.
- **Instant WhatsApp Handoff**: Dedicated button in chat header and response messages linking to WhatsApp (`+91 90047 63926`).
- **CRM Synchronization**: Stores full conversation transcripts and contact details directly in the Lead CRM.

---

### 3.5 Admin CMS & Lead CRM Specifications

#### 3.5.1 Authentication (`/admin/login`)
- Secure email and password login for authorized system operators.

#### 3.5.2 Operational Dashboard & First-Party Analytics (`/admin/dashboard`)
- Metric overviews: Total Leads, Qualified Leads, Active Chat Sessions, and Total Form Submissions.
- First-party privacy analytics: Pageviews, top-viewed services, referral sources, and geographic distribution.

#### 3.5.3 Unified Lead Management CRM (`/admin/leads`)
- **Ingestion Sources**: Get a Quote, Contact Us, Service Detail Forms, Portfolio Inquiries, Careers, Chatbot Inquiries, and WhatsApp Click Events.
- **Pipeline Statuses**: `New`, `Contacted`, `Qualified`, `Proposal`, `Negotiation`, `Won`, `Lost`, `Spam`, `Closed`.
- **Lead Operations**: Status transitions, internal follow-up notes, team assignment, search/filter by channel or date, and CSV export.

#### 3.5.4 CMS Content Management Suite (`/admin/content`)
- **Services Manager**: Create, Read, Update, Delete (CRUD) for all 22 service entries.
- **Solutions Manager**: CRUD for enterprise solution blueprints and capability blocks.
- **Industries Manager**: CRUD for all 21+ industry vertical records.
- **Portfolio Manager**: CRUD for verified case studies, metrics, and live external links.
- **Insights / Blog Manager**: Rich-text article editor, category tags, author metadata, and publication states.
- **Media Gallery Manager**: Asset uploading, category tagging, and alt-text configuration.
- **FAQ Manager**: Global and page-specific FAQ list management.
- **Locations Manager**: CMS records for regional and international landing pages.

#### 3.5.5 AI Chatbot Knowledge Base Manager (`/admin/chatbot-kb`)
- Interface to add and update verified Q&A pairs, manage snippet groundings, and review chat logs.

#### 3.5.6 SEO & Metadata Configurator (`/admin/seo`)
- Management of page-level meta titles, meta descriptions, canonical URLs, structured schema markup, sitemap generation, and robots.txt rules.

---

## 4. Business Rules and Core Logic

### 4.1 Lead Ingestion & Deduplication
- Every submission must record Source Channel, Page URL, Referral Source, Timestamp, Full Name, Email, Phone, and Requirement Payload.
- If an inquiry with a matching email arrives within 24 hours of an existing record, append the new payload to the existing lead's activity timeline rather than creating a duplicate record.
- Default all newly created leads to the `New` pipeline status.

### 4.2 AI Chatbot Operational Rules
- Chatbot responses must strictly adhere to the approved corporate knowledge base.
- Unverified topics or pricing quotation requests must trigger the lead capture prompt and provide the direct WhatsApp handoff button (`+91 90047 63926`).

### 4.3 Verified Portfolio Link Integrity
- External live links for the 12 verified case studies must remain accurately mapped to their designated client domains.

### 4.4 Theme and UI State Persistence
- User theme selection (Light or Dark) must persist across page navigation and return visits.

---

## 5. Edge Cases and Handling

| Scenario | Condition / Trigger | System Behavior |
| :--- | :--- | :--- |
| Incomplete Form Submission | Required fields missing or invalid format | Display inline field error messages and disable submission until resolved. |
| Chatbot Out-of-Scope Query | Visitor asks about unsupported topics | Politely explain scope boundary and provide WhatsApp consultation trigger. |
| External Portfolio Target Offline | External client domain is temporarily unreachable | Display internal case study architecture details with a note indicating live link status. |
| Duplicate Inquiries | User submits multiple identical quote forms in short succession | Consolidate entries under the active lead history in the CRM. |
| Session Expiration | Admin idle past session duration | Prompt re-login while preserving unsaved form inputs in local state. |

---

## 6. Acceptance Criteria

1. The homepage displays the full 5-slide animated hero slider with autoplay, pause-on-hover, arrow/dot navigation, and mobile touch swipe.
2. The homepage renders all 17 specified narrative sections in the defined sequence without layout errors.
3. Every inner page displays the Breadcrumb Hero with title, breadcrumb trail, and Saffron accents.
4. The Services Catalog renders all 22 dedicated service listings and individual detail pages with functional action triggers (Learn More, Get Quote, WhatsApp).
5. The Industries Catalog renders all 21+ industry vertical pages with sector-specific workflows and case study mappings.
6. The Portfolio section displays all 12 verified projects with functional external links and category filters.
7. The Media Gallery organizes images across defined category tabs with working lightbox previews.
8. The Grounded AI Chatbot operates on all public pages, answers solely from verified data, captures leads into the CRM, and provides WhatsApp handoff.
9. All public forms (Quote, Contact, Services, Careers, Chatbot) route submissions into the unified Lead CRM with correct attribution.
10. The Admin CMS allows authorized administrators to manage leads, update pipeline statuses, export CSVs, and perform CRUD operations on Services, Solutions, Industries, Portfolio, Insights, Gallery, FAQs, and Locations.
11. Light/Dark theme switching operates seamlessly and maintains design tokens across Navy (`#071A3D`), Saffron (`#F59E0B`), Gold (`#C58A24`), and neutral tokens.
12. The Back-to-Top button functions smoothly and remains visually separated from the floating AI Chatbot launcher.

---

## 7. Out of Scope (Current Release)

- Direct consumer credit card checkout for self-service digital purchases.
- Multi-currency payroll and automated tax calculation module within the CRM.
- Public user comment section and unmoderated community discussions.
- Native in-browser WebRTC VoIP calling.