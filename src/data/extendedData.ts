import { ServiceItem, IndustryItem } from "@/types/adyanta";

/* -------------------------------------------------------------------------- */
/* SERVICES                                                                   */
/* -------------------------------------------------------------------------- */

export const ALL_22_SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "custom-software-development",
    title: "Custom Software Development",
    category: "Engineering & Software",
    shortDesc:
      "Custom, secure, scalable software applications designed around your business workflows, operational requirements, integrations, and long-term growth.",
    overview:
      "ADYANTA Technologies provides end-to-end custom software development for businesses, enterprises, institutions, and public-sector organizations. We design web-based business applications, internal platforms, workflow systems, enterprise portals, SaaS products, and specialized digital solutions around the client's actual operational processes.",
    businessProblems: [
      "Off-the-shelf software that does not match unique business workflows",
      "Disconnected departments, spreadsheets, legacy applications, and duplicated data",
      "Recurring software licensing costs without sufficient control over customization",
    ],
    solution:
      "We architect tailored software platforms using modular architectures, clearly defined APIs, secure authentication, role-based permissions, optimized relational databases, background processing, integrations, testing, and deployment practices aligned with the project scope.",
    features: [
      "Custom Enterprise Application Architecture",
      "Modular Monolith or Service-Oriented Architecture",
      "Role-Based Access Control & Audit Logging",
      "REST API Development & Integrations",
      "Automated Testing & CI/CD Workflows",
    ],
    benefits: [
      "Software aligned with your actual business processes",
      "Greater control over features, integrations, and future enhancements",
      "Centralized operational data and improved workflow visibility",
    ],
    technologies: [
      "PHP / Laravel",
      "React / TypeScript",
      "PostgreSQL / MySQL",
      "Docker",
      "Redis",
    ],
    process: [
      {
        step: "01",
        title: "Business & Domain Discovery",
        desc: "Map business workflows, stakeholder requirements, operational bottlenecks, user roles, data sources, and technical constraints.",
      },
      {
        step: "02",
        title: "System Architecture",
        desc: "Define database models, application boundaries, API contracts, security controls, user journeys, and deployment architecture.",
      },
      {
        step: "03",
        title: "Agile Engineering",
        desc: "Build the application in structured milestones with testing, code reviews, API integration, and regular feature validation.",
      },
      {
        step: "04",
        title: "Security, QA & Deployment",
        desc: "Complete functional testing, security checks, performance verification, deployment configuration, documentation, and knowledge transfer.",
      },
    ],
    useCases: [
      "Custom enterprise business applications",
      "Municipal and e-governance service portals",
      "Industrial B2B platforms and workflow systems",
    ],
    deliverables: [
      "Production-ready application source code",
      "Database schema and migration assets",
      "Technical architecture documentation",
      "Deployment and operational documentation",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA build software specifically around our existing business workflow?",
        answer:
          "Yes. The application can be designed around your actual departments, approval stages, data structures, user roles, integrations, reports, and operational processes instead of forcing the organization into a fixed software template.",
      },
      {
        question:
          "Can custom software integrate with our existing ERP, CRM, APIs, or databases?",
        answer:
          "Yes. Depending on the available interfaces and security requirements, we can integrate custom applications with approved APIs, databases, payment systems, communication providers, ERP platforms, CRM systems, and internal business tools.",
      },
    ],
    relatedServices: [
      "laravel-development",
      "react-development",
      "cloud-devops-infrastructure",
    ],
    relatedIndustries: [
      "government-municipal",
      "manufacturing-engineering",
      "real-estate-infrastructure",
    ],
  },

  {
    id: "srv-2",
    slug: "laravel-development",
    title: "Laravel & PHP Development",
    category: "Backend Engineering",
    shortDesc:
      "Modern Laravel and PHP backend development for enterprise applications, APIs, portals, dashboards, workflow platforms, and data-driven systems.",
    overview:
      "ADYANTA Technologies develops secure and maintainable backend systems using Laravel and modern PHP. Our Laravel development approach focuses on clean application architecture, validation, authorization, database performance, APIs, queues, caching, integrations, testing, and long-term maintainability.",
    businessProblems: [
      "Difficult-to-maintain legacy PHP applications and tightly coupled code",
      "Slow queries and inefficient database operations as application usage grows",
      "Unreliable third-party integrations and background processes",
    ],
    solution:
      "We use structured Laravel application patterns including service layers, Form Requests, policies, queues, jobs, events, API resources, database optimization, automated tests, and secure configuration practices.",
    features: [
      "Modern Laravel Application Architecture",
      "Eloquent ORM & Database Optimization",
      "Redis Queues, Jobs & Caching",
      "REST API Development",
      "Feature, Unit & Integration Testing",
    ],
    benefits: [
      "Maintainable backend architecture for long-term development",
      "Better application performance and operational visibility",
      "Flexible foundations for APIs, admin panels, portals, and enterprise systems",
    ],
    technologies: [
      "Laravel",
      "Modern PHP",
      "MySQL / MariaDB",
      "Redis",
      "Nginx",
      "Docker",
    ],
    process: [
      {
        step: "01",
        title: "Database & Domain Design",
        desc: "Define entities, relationships, indexes, transactions, constraints, and data ownership before implementation.",
      },
      {
        step: "02",
        title: "Backend Architecture",
        desc: "Separate routing, validation, authorization, domain rules, services, jobs, events, and infrastructure concerns.",
      },
      {
        step: "03",
        title: "API, Queue & Cache Engineering",
        desc: "Build reliable APIs and move intensive processing into background queues where appropriate while using caching strategically.",
      },
      {
        step: "04",
        title: "Security & Performance Review",
        desc: "Review authorization, validation, database access, rate limiting, logging, query efficiency, and production configuration.",
      },
    ],
    useCases: [
      "Municipal registration and citizen service portals",
      "Fire NOC and regulatory workflow applications",
      "Industrial portals, ERP modules, and business APIs",
    ],
    deliverables: [
      "Production Laravel application",
      "Database migrations and seeders",
      "API documentation and collections",
      "Deployment configuration",
    ],
    faqs: [
      {
        question:
          "Why is Laravel suitable for enterprise web applications?",
        answer:
          "Laravel provides a mature application ecosystem covering routing, validation, authentication, authorization, database access, queues, caching, scheduled tasks, notifications, testing, and API development, making it suitable for many custom business applications.",
      },
      {
        question:
          "Can ADYANTA modernize an existing Laravel or PHP application?",
        answer:
          "Yes. Existing applications can be assessed for architecture, security, performance, technical debt, dependency versions, database design, and deployment issues before a phased modernization plan is prepared.",
      },
    ],
    relatedServices: [
      "custom-software-development",
      "php-development",
      "api-development",
    ],
    relatedIndustries: [
      "government-municipal",
      "manufacturing-engineering",
      "bfsi-finance",
    ],
  },

  {
    id: "srv-3",
    slug: "php-development",
    title: "Modern PHP Development",
    category: "Backend Engineering",
    shortDesc:
      "Modern PHP application development, modernization, API engineering, automation workers, and performance-focused backend solutions.",
    overview:
      "ADYANTA Technologies develops and modernizes PHP applications using current engineering practices, strict typing where appropriate, reusable services, testing, secure database access, performance profiling, and standards-based development.",
    businessProblems: [
      "Legacy PHP applications running on unsupported versions or frameworks",
      "Unstructured backend code with limited automated test coverage",
      "Slow batch jobs, repeated database work, and difficult maintenance",
    ],
    solution:
      "We build or modernize PHP systems using object-oriented architecture, dependency management, reusable components, database optimization, testing, background workers, secure coding practices, and deployment automation.",
    features: [
      "Modern Object-Oriented PHP",
      "Strict Typing & Static Analysis",
      "PSR-Oriented Development",
      "CLI & Background Automation",
      "Database and Application Performance Optimization",
    ],
    benefits: [
      "Improved code maintainability and developer productivity",
      "More predictable backend performance",
      "A stronger foundation for APIs, integrations, and future modernization",
    ],
    technologies: [
      "Modern PHP",
      "Composer",
      "PHPStan",
      "PHPUnit / Pest",
      "MySQL / MariaDB",
    ],
    process: [
      {
        step: "01",
        title: "Application Assessment",
        desc: "Review existing code, dependencies, architecture, database access, runtime constraints, and business-critical workflows.",
      },
      {
        step: "02",
        title: "Architecture Modernization",
        desc: "Separate business logic, persistence, integrations, controllers, commands, and reusable components.",
      },
      {
        step: "03",
        title: "Secure PHP Engineering",
        desc: "Implement validation, authorization, safe database access, error handling, logging, testing, and maintainable coding patterns.",
      },
      {
        step: "04",
        title: "Performance Verification",
        desc: "Profile expensive operations, optimize SQL and memory usage, and validate backend performance against expected workloads.",
      },
    ],
    useCases: [
      "Legacy PHP application modernization",
      "Government and enterprise data processing",
      "API services, automation workers, and integrations",
    ],
    deliverables: [
      "Production-ready PHP codebase",
      "Automated test suite",
      "Migration and deployment assets",
      "Technical modernization documentation",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA migrate an old PHP application to a modern PHP environment?",
        answer:
          "Yes. We can assess the legacy application and plan dependency upgrades, code refactoring, database compatibility work, security remediation, testing, and staged deployment according to the application's complexity.",
      },
    ],
    relatedServices: [
      "laravel-development",
      "legacy-modernization",
      "api-development",
    ],
    relatedIndustries: [
      "government-municipal",
      "retail-ecommerce",
      "education-elearning",
    ],
  },

  {
    id: "srv-4",
    slug: "react-development",
    title: "React & TypeScript Development",
    category: "Frontend Engineering",
    shortDesc:
      "Responsive, accessible, type-safe React and TypeScript interfaces for corporate websites, enterprise portals, dashboards, SaaS applications, and business systems.",
    overview:
      "ADYANTA Technologies builds modern React and TypeScript frontends for citizen services, enterprise dashboards, B2B applications, internal portals, SaaS platforms, and corporate websites. The focus is on reusable components, accessibility, responsive layouts, maintainable state management, and efficient rendering.",
    businessProblems: [
      "Slow or inconsistent user interfaces across devices",
      "Runtime JavaScript issues caused by weak type safety and unstructured frontend code",
      "Repeated UI patterns without a consistent component system",
    ],
    solution:
      "We create component-driven React applications using TypeScript, reusable design systems, responsive layouts, accessible interaction patterns, API-driven data flows, and performance-conscious frontend architecture.",
    features: [
      "Strict TypeScript Application Structure",
      "Reusable Component Architecture",
      "Responsive Mobile-First UI",
      "Accessible Interaction Patterns",
      "Code Splitting and Frontend Performance Optimization",
    ],
    benefits: [
      "Consistent and maintainable user interfaces",
      "Better developer feedback through static typing",
      "Scalable frontend architecture for growing applications",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Lucide Icons",
      "Context / Zustand",
    ],
    process: [
      {
        step: "01",
        title: "UI & Interaction Architecture",
        desc: "Define page hierarchy, reusable components, responsive behavior, form patterns, states, and interaction requirements.",
      },
      {
        step: "02",
        title: "Component System",
        desc: "Build reusable UI primitives and page-level components with consistent spacing, typography, states, and accessibility.",
      },
      {
        step: "03",
        title: "API & State Integration",
        desc: "Connect frontend components to backend APIs with validation, loading states, error handling, caching, and predictable state updates.",
      },
      {
        step: "04",
        title: "Performance & Accessibility QA",
        desc: "Review bundle size, rendering behavior, responsiveness, semantic markup, keyboard access, and major user journeys.",
      },
    ],
    useCases: [
      "Citizen service and welfare portals",
      "B2B product and technical catalogues",
      "Executive dashboards and enterprise applications",
    ],
    deliverables: [
      "Reusable React component system",
      "TypeScript source and interfaces",
      "Production-optimized frontend build",
      "Frontend architecture documentation",
    ],
    faqs: [
      {
        question:
          "Why use TypeScript for large React applications?",
        answer:
          "TypeScript can identify many interface, state, and data contract issues during development and can improve maintainability as the application grows across multiple modules and developers.",
      },
    ],
    relatedServices: [
      "web-development",
      "custom-software-development",
      "ui-ux-design",
    ],
    relatedIndustries: [
      "government-municipal",
      "real-estate-infrastructure",
      "healthcare-hospitals",
    ],
  },

  {
    id: "srv-5",
    slug: "web-development",
    title: "Enterprise Web Development",
    category: "Full-Stack Development",
    shortDesc:
      "Custom corporate websites, business portals, enterprise web applications, CMS platforms, and SEO-focused digital experiences.",
    overview:
      "ADYANTA Technologies develops high-performance websites and web applications for businesses, institutions, manufacturers, real-estate companies, public-sector organizations, and professional service firms. Projects combine structured information architecture, responsive design, backend functionality, content management, technical SEO, and lead-generation workflows.",
    businessProblems: [
      "Generic templates that do not reflect the organization's products or expertise",
      "Poor website performance and mobile usability",
      "Websites that provide information but lack structured enquiry and conversion workflows",
    ],
    solution:
      "We build custom websites and web applications with semantic page structures, responsive UI, CMS integration, secure forms, optimized media delivery, structured data support, analytics readiness, and measurable enquiry pathways.",
    features: [
      "Custom Corporate Website Architecture",
      "Technical SEO & Structured Data Support",
      "Responsive and Accessible UI",
      "CMS and Content Management",
      "Lead Forms, WhatsApp & CRM Integrations",
    ],
    benefits: [
      "Clearer presentation of products and services",
      "Better user experience across mobile and desktop",
      "A stronger technical foundation for organic search visibility",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Laravel / Node.js",
      "CDN Infrastructure",
    ],
    process: [
      {
        step: "01",
        title: "Information Architecture",
        desc: "Structure navigation, pages, service hierarchies, internal linking, and enquiry journeys around user search intent.",
      },
      {
        step: "02",
        title: "Design System",
        desc: "Create a consistent visual system covering typography, spacing, cards, forms, CTAs, responsive behavior, and content hierarchy.",
      },
      {
        step: "03",
        title: "Full-Stack Development",
        desc: "Implement frontend interfaces, backend functionality, CMS controls, forms, APIs, integrations, and required business workflows.",
      },
      {
        step: "04",
        title: "SEO & Performance QA",
        desc: "Review metadata, canonical URLs, structured data, indexability, image optimization, Core Web Vitals, forms, analytics, and deployment readiness.",
      },
    ],
    useCases: [
      "Corporate and technology company websites",
      "Industrial B2B product platforms",
      "Government and municipal information portals",
    ],
    deliverables: [
      "Production-ready website or web application",
      "CMS and content management setup",
      "SEO and technical documentation",
      "Deployment-ready source repository",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA build an SEO-friendly website from scratch?",
        answer:
          "Yes. SEO considerations can be built into the information architecture, page hierarchy, semantic markup, internal links, metadata, structured data, performance, indexability, and content organization from the beginning.",
      },
    ],
    relatedServices: [
      "react-development",
      "technical-seo",
      "ui-ux-design",
    ],
    relatedIndustries: [
      "real-estate-infrastructure",
      "manufacturing-engineering",
      "government-municipal",
    ],
  },

  {
    id: "srv-6",
    slug: "mobile-app-development",
    title: "Mobile App Development (Android & iOS)",
    category: "Mobile Engineering",
    shortDesc:
      "Business and enterprise mobile applications for Android and iOS, including field operations, logistics, citizen services, and offline-capable workflows.",
    overview:
      "ADYANTA Technologies develops mobile applications for businesses, field teams, logistics operators, service organizations, institutions, and citizen-facing use cases. Applications can connect to enterprise APIs, support local data storage, background synchronization, push notifications, and device capabilities such as GPS and camera access.",
    businessProblems: [
      "Mobile applications that perform poorly on lower-end devices",
      "Loss of field data when network connectivity becomes unavailable",
      "Separate maintenance requirements across multiple mobile codebases",
    ],
    solution:
      "We design mobile experiences around the actual field workflow, using API-connected mobile applications, local persistence where required, synchronization logic, offline states, secure authentication, and device integrations.",
    features: [
      "Offline-Capable Application Workflows",
      "GPS, Camera & Device Integration",
      "API-Based Data Synchronization",
      "Push Notifications",
      "Android & iOS Deployment Support",
    ],
    benefits: [
      "Better field productivity and data capture",
      "More reliable workflows in variable connectivity",
      "Centralized synchronization with existing enterprise systems",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Expo",
      "SQLite",
      "Firebase Cloud Messaging",
      "REST APIs",
    ],
    process: [
      {
        step: "01",
        title: "Mobile Workflow Mapping",
        desc: "Define mobile tasks, user roles, offline states, device capabilities, notifications, and API requirements.",
      },
      {
        step: "02",
        title: "Local Data & Sync Design",
        desc: "Define local storage, synchronization strategy, validation rules, conflict handling, and data recovery behavior.",
      },
      {
        step: "03",
        title: "Native Feature Integration",
        desc: "Integrate camera capture, GPS, push notifications, secure storage, and other device capabilities required by the application.",
      },
      {
        step: "04",
        title: "Device QA & Release",
        desc: "Test supported devices, screen sizes, connection states, permissions, app flows, and store-release requirements.",
      },
    ],
    useCases: [
      "Field inspection and survey applications",
      "Logistics driver dispatch and proof-of-delivery apps",
      "Citizen reporting and service applications",
    ],
    deliverables: [
      "Android and/or iOS application build",
      "Backend API integration",
      "Source code and environment documentation",
      "Release and deployment support",
    ],
    faqs: [
      {
        question:
          "Can a business mobile application continue working when internet connectivity is unavailable?",
        answer:
          "Yes. For suitable workflows, offline-capable architecture can store selected data locally and synchronize approved changes with the backend after connectivity is restored.",
      },
    ],
    relatedServices: [
      "custom-software-development",
      "react-development",
      "api-development",
    ],
    relatedIndustries: [
      "government-municipal",
      "logistics-supply-chain",
      "healthcare-hospitals",
    ],
  },

  {
    id: "srv-7",
    slug: "erp-development",
    title: "Custom ERP Software Development",
    category: "Enterprise Solutions",
    shortDesc:
      "Custom ERP systems for inventory, procurement, production, sales, finance, approvals, reporting, and integrated business operations.",
    overview:
      "ADYANTA Technologies develops ERP systems tailored to manufacturing, distribution, service, and enterprise workflows. Instead of forcing a business into a rigid standard process, the platform can be structured around departments, approval hierarchies, inventory rules, reporting needs, procurement, production, finance, and integrations.",
    businessProblems: [
      "Multiple spreadsheets and disconnected departmental systems",
      "Limited real-time visibility into inventory, purchasing, production, and operations",
      "Standard ERP software that requires extensive customization to fit the business",
    ],
    solution:
      "We build modular ERP platforms with role-based access, structured master data, approval workflows, transaction ledgers, reporting, document generation, notifications, and integrations with relevant business systems.",
    features: [
      "Inventory & Warehouse Management",
      "Purchase & Vendor Management",
      "Production and Workflow Modules",
      "Role-Based Approvals",
      "Business MIS & Reporting",
    ],
    benefits: [
      "Centralized business data and operational visibility",
      "Better consistency across departments",
      "ERP workflows aligned with the organization's actual processes",
    ],
    technologies: [
      "Laravel",
      "React",
      "PostgreSQL / MySQL",
      "Redis",
      "PDF Reporting",
    ],
    process: [
      {
        step: "01",
        title: "Process & Department Mapping",
        desc: "Map purchasing, stores, production, sales, finance, approvals, users, reports, and inter-department dependencies.",
      },
      {
        step: "02",
        title: "ERP Data Architecture",
        desc: "Design master tables, transactional records, inventory movements, permissions, and audit structures.",
      },
      {
        step: "03",
        title: "Module-Based Development",
        desc: "Deliver core modules in prioritized milestones with integrated reporting and approval workflows.",
      },
      {
        step: "04",
        title: "Migration, Training & Rollout",
        desc: "Validate historical data, configure user roles, conduct training, and release the system in controlled stages.",
      },
    ],
    useCases: [
      "Manufacturing ERP and inventory management",
      "Procurement and vendor management systems",
      "Multi-department enterprise operations platforms",
    ],
    deliverables: [
      "Custom ERP web application",
      "Role and permission configuration",
      "Data migration utilities",
      "ERP user and administration documentation",
    ],
    faqs: [
      {
        question:
          "Can a custom ERP be designed around our company's existing SOPs?",
        answer:
          "Yes. The system can be designed around approved SOPs, approval matrices, inventory rules, departments, reports, documents, and operational requirements rather than forcing the organization to adopt unrelated workflows.",
      },
    ],
    relatedServices: [
      "crm-development",
      "hrms-development",
      "custom-software-development",
    ],
    relatedIndustries: [
      "manufacturing-engineering",
      "logistics-supply-chain",
      "energy-utilities",
    ],
  },

  {
    id: "srv-8",
    slug: "crm-development",
    title: "CRM Software & Sales Automation",
    category: "Enterprise Solutions",
    shortDesc:
      "Custom CRM platforms for lead management, sales pipelines, enquiry tracking, follow-ups, team workflows, quotations, and customer communication.",
    overview:
      "ADYANTA Technologies develops CRM applications for B2B companies, real-estate businesses, service organizations, manufacturers, and enterprise sales teams. The platform can centralize enquiries from websites, landing pages, referrals, communication channels, and other approved lead sources.",
    businessProblems: [
      "Customer enquiries scattered across email, spreadsheets, phone calls, and messaging apps",
      "Limited visibility into lead ownership and follow-up status",
      "Inconsistent sales processes and weak source attribution",
    ],
    solution:
      "We build centralized CRM systems with lead pipelines, assignment rules, activity history, reminders, follow-up workflows, quotation management, source tracking, reporting, and approved communication integrations.",
    features: [
      "Lead & Opportunity Pipelines",
      "Lead Source & Campaign Attribution",
      "Follow-Up Reminders and Activity History",
      "Quotation & Proposal Workflows",
      "Sales Performance Dashboards",
    ],
    benefits: [
      "Centralized visibility over leads and opportunities",
      "More consistent follow-up processes",
      "Better understanding of enquiry sources and sales activity",
    ],
    technologies: [
      "React",
      "Laravel",
      "Tailwind CSS",
      "WhatsApp Business APIs",
      "PostgreSQL / MySQL",
    ],
    process: [
      {
        step: "01",
        title: "Sales Funnel Definition",
        desc: "Define lead stages, qualification rules, teams, assignments, follow-up states, and conversion milestones.",
      },
      {
        step: "02",
        title: "Lead Source Integration",
        desc: "Connect approved website forms, APIs, landing pages, imports, and communication sources into a central lead workflow.",
      },
      {
        step: "03",
        title: "Automation Setup",
        desc: "Configure notifications, reminders, assignment rules, status transitions, task generation, and workflow escalations.",
      },
      {
        step: "04",
        title: "Reporting & Dashboarding",
        desc: "Create dashboards for lead volume, pipeline stages, response activity, source attribution, and team performance.",
      },
    ],
    useCases: [
      "Industrial RFQ and sales enquiry management",
      "Real-estate lead and site-visit management",
      "Corporate service sales pipeline automation",
    ],
    deliverables: [
      "Production CRM application",
      "Lead import and export utilities",
      "API and webhook connectors",
      "CRM administration guide",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA integrate website enquiries and approved WhatsApp business workflows into a CRM?",
        answer:
          "Yes. Depending on the available APIs and account setup, website forms, approved WhatsApp Business integrations, and other lead sources can be connected to the CRM for centralized enquiry management.",
      },
    ],
    relatedServices: [
      "erp-development",
      "workflow-automation",
      "custom-software-development",
    ],
    relatedIndustries: [
      "real-estate-infrastructure",
      "manufacturing-engineering",
      "professional-services",
    ],
  },

  {
    id: "srv-9",
    slug: "hrms-development",
    title: "HRMS & Workforce Management Software",
    category: "Enterprise Solutions",
    shortDesc:
      "HRMS platforms for employee records, attendance, leave, payroll workflows, workforce operations, approvals, and employee self-service.",
    overview:
      "ADYANTA Technologies builds HRMS and workforce management platforms for corporate offices, manufacturing environments, service organizations, and distributed teams. Systems can manage employee records, attendance, leave, shift rules, payroll inputs, documents, approvals, notifications, and employee self-service.",
    businessProblems: [
      "Manual attendance and leave management",
      "Time-consuming payroll preparation and employee document administration",
      "Disconnected employee records across departments or branches",
    ],
    solution:
      "We develop configurable HRMS applications with attendance integration, employee profiles, leave workflows, shift management, payroll inputs, document repositories, approval chains, notifications, and reporting.",
    features: [
      "Employee Lifecycle Management",
      "Attendance & Shift Management",
      "Leave & Approval Workflows",
      "Payroll Input Management",
      "Employee Self-Service Portal",
    ],
    benefits: [
      "Centralized employee and workforce records",
      "Reduced manual administrative work",
      "Better visibility into attendance, leave, shifts, and HR processes",
    ],
    technologies: [
      "Laravel",
      "React",
      "MySQL / PostgreSQL",
      "Biometric Device APIs",
      "PDF Generation",
    ],
    process: [
      {
        step: "01",
        title: "HR Policy Mapping",
        desc: "Map employee structures, attendance rules, leave policies, shifts, approval chains, and payroll inputs.",
      },
      {
        step: "02",
        title: "Attendance & Employee Setup",
        desc: "Configure employee records, departments, branches, shifts, attendance sources, and self-service permissions.",
      },
      {
        step: "03",
        title: "HR Workflow Development",
        desc: "Build leave, attendance correction, approval, document, and payroll-related workflows.",
      },
      {
        step: "04",
        title: "Validation & Rollout",
        desc: "Test attendance rules, permissions, reporting, employee access, integrations, and administrative processes before rollout.",
      },
    ],
    useCases: [
      "Manufacturing workforce attendance systems",
      "Corporate HR and employee self-service portals",
      "Multi-branch workforce management",
    ],
    deliverables: [
      "HRMS application",
      "Attendance and device integration layer",
      "Role and permission configuration",
      "HR administration documentation",
    ],
    faqs: [
      {
        question:
          "Can HRMS software support custom attendance, shift, and overtime rules?",
        answer:
          "Yes. Attendance and shift logic can be designed around the organization's approved working patterns, grace rules, leave policies, overtime rules, and operational requirements.",
      },
    ],
    relatedServices: [
      "erp-development",
      "workflow-automation",
      "custom-software-development",
    ],
    relatedIndustries: [
      "manufacturing-engineering",
      "healthcare-hospitals",
      "logistics-supply-chain",
    ],
  },

  {
    id: "srv-10",
    slug: "saas-development",
    title: "SaaS Platform Development",
    category: "Product Engineering",
    shortDesc:
      "Scalable SaaS product engineering for multi-tenant applications, subscription workflows, dashboards, APIs, and customer self-service.",
    overview:
      "ADYANTA Technologies develops SaaS platforms from product discovery and architecture through application development, tenant management, billing integrations, administration, analytics, deployment, and ongoing optimization.",
    businessProblems: [
      "Poor tenant isolation in early-stage SaaS architecture",
      "Difficult subscription, plan, entitlement, and usage management",
      "Infrastructure architecture that becomes expensive as customers increase",
    ],
    solution:
      "We design SaaS applications around a suitable multi-tenant model, access controls, subscription workflows, feature entitlements, customer onboarding, usage tracking, APIs, observability, and scalable deployment patterns.",
    features: [
      "Multi-Tenant Application Architecture",
      "Subscription and Plan Management",
      "Feature & Permission Controls",
      "Customer Self-Service Administration",
      "Usage and Platform Reporting",
    ],
    benefits: [
      "A scalable architecture for growing customer volumes",
      "Clear separation of customer data and permissions",
      "Flexible product plans and future feature expansion",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Laravel / Node.js",
      "PostgreSQL",
      "Stripe / Razorpay",
      "Cloud Infrastructure",
    ],
    process: [
      {
        step: "01",
        title: "Product & Tenancy Architecture",
        desc: "Define user roles, tenant boundaries, data isolation strategy, product modules, and system architecture.",
      },
      {
        step: "02",
        title: "Plans & Entitlements",
        desc: "Design subscription tiers, feature access, usage limits, billing states, and administrative controls.",
      },
      {
        step: "03",
        title: "Core Product Development",
        desc: "Develop customer-facing workflows, administration, APIs, integrations, reporting, and automated tests.",
      },
      {
        step: "04",
        title: "Launch & Operational Monitoring",
        desc: "Prepare deployment, observability, backups, application metrics, error monitoring, and support workflows.",
      },
    ],
    useCases: [
      "B2B SaaS business platforms",
      "Workflow and operations management SaaS",
      "Customer portals and subscription-based applications",
    ],
    deliverables: [
      "Production SaaS application",
      "Tenant and admin management",
      "Subscription integration support",
      "Technical architecture documentation",
    ],
    faqs: [
      {
        question:
          "How can SaaS applications keep customer data separated?",
        answer:
          "The architecture can use appropriate tenant identification, authorization, scoped queries, isolated schemas or databases where required, and consistent access controls based on the application's security and operational requirements.",
      },
    ],
    relatedServices: [
      "custom-software-development",
      "react-development",
      "cloud-devops-infrastructure",
    ],
    relatedIndustries: [
      "startups-incubators",
      "bfsi-finance",
      "retail-ecommerce",
    ],
  },

  {
    id: "srv-11",
    slug: "ai-solutions",
    title: "AI & Machine Learning Solutions",
    category: "Artificial Intelligence",
    shortDesc:
      "Practical AI and machine learning solutions for document processing, classification, anomaly detection, prediction, and business automation.",
    overview:
      "ADYANTA Technologies develops practical AI systems for organizations that want to automate selected business processes using structured data, machine learning, computer vision, document processing, or intelligent classification. AI is integrated into real operational workflows rather than treated as an isolated demonstration.",
    businessProblems: [
      "Large amounts of manual document processing and data extraction",
      "Difficulty identifying patterns, anomalies, or classification signals at scale",
      "Operational teams spending excessive time on repetitive analysis",
    ],
    solution:
      "We design AI pipelines using suitable models and supporting application services for OCR, document extraction, classification, forecasting, anomaly detection, and other approved use cases.",
    features: [
      "Document OCR & Data Extraction",
      "Classification & Categorization",
      "Anomaly Detection",
      "Predictive Model Integration",
      "Private or Controlled AI Inference Options",
    ],
    benefits: [
      "Automation of repetitive data-processing tasks",
      "Faster analysis of large document and operational datasets",
      "AI capabilities integrated directly into existing business workflows",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PyTorch / Scikit-learn",
      "OCR Technologies",
      "Docker",
      "Redis",
    ],
    process: [
      {
        step: "01",
        title: "Data & Use-Case Assessment",
        desc: "Identify the business process, available data, expected outcome, quality constraints, and measurable success criteria.",
      },
      {
        step: "02",
        title: "Model & Pipeline Design",
        desc: "Select suitable algorithms, data processing methods, validation strategies, and infrastructure requirements.",
      },
      {
        step: "03",
        title: "Model Service Development",
        desc: "Expose approved AI capabilities through secure application services, APIs, batch processing, or workflow integrations.",
      },
      {
        step: "04",
        title: "Evaluation & Integration",
        desc: "Test output quality, monitor failure cases, connect the service to the business application, and document operational usage.",
      },
    ],
    useCases: [
      "Automated document and invoice data extraction",
      "Business data classification and anomaly detection",
      "Industrial and enterprise process intelligence",
    ],
    deliverables: [
      "AI or ML service implementation",
      "Model or inference integration",
      "Evaluation and test documentation",
      "Application integration layer",
    ],
    faqs: [
      {
        question:
          "Can AI be deployed without sending sensitive business data to a public AI service?",
        answer:
          "Depending on the use case and infrastructure, AI processing can be deployed in private or controlled environments using suitable self-hosted models, APIs, or secured inference services.",
      },
    ],
    relatedServices: [
      "ai-chatbots",
      "workflow-automation",
      "custom-software-development",
    ],
    relatedIndustries: [
      "manufacturing-engineering",
      "government-municipal",
      "bfsi-finance",
    ],
  },

  {
    id: "srv-12",
    slug: "ai-chatbots",
    title: "AI Chatbots & Virtual Assistants",
    category: "Artificial Intelligence",
    shortDesc:
      "Grounded AI chatbots for websites and business applications that answer approved knowledge, qualify enquiries, and support human handoff.",
    overview:
      "ADYANTA Technologies builds business-focused AI chatbots and virtual assistants using curated knowledge bases, retrieval-based approaches, response boundaries, lead capture workflows, and approved human handoff channels. The objective is to make useful information available while reducing unsupported answers.",
    businessProblems: [
      "Website visitors needing answers outside office hours",
      "Support teams repeatedly answering common product or service questions",
      "Uncontrolled chatbot responses that may provide incorrect business information",
    ],
    solution:
      "We combine structured business knowledge, retrieval mechanisms, response guardrails, conversation flows, lead capture, and human escalation to create practical enterprise chatbot experiences.",
    features: [
      "Grounded Knowledge Base Retrieval",
      "Response Guardrails",
      "Lead Capture Within Conversation",
      "Human Handoff Workflows",
      "Multilingual Conversation Support",
    ],
    benefits: [
      "Faster answers to repetitive customer questions",
      "Better capture of high-intent enquiries",
      "Clearer escalation from automated support to human teams",
    ],
    technologies: [
      "React Chat Widget",
      "Vector Search / Embeddings",
      "FastAPI / Node.js",
      "WhatsApp Business APIs",
      "CRM Webhooks",
    ],
    process: [
      {
        step: "01",
        title: "Knowledge Base Preparation",
        desc: "Organize approved company information including services, products, FAQs, policies, case studies, and contact details.",
      },
      {
        step: "02",
        title: "Conversation & Safety Design",
        desc: "Define permitted topics, fallback behavior, escalation paths, structured answers, and response boundaries.",
      },
      {
        step: "03",
        title: "Website Integration",
        desc: "Embed and theme the chatbot widget for desktop and mobile while connecting approved APIs and knowledge services.",
      },
      {
        step: "04",
        title: "Lead & Human Handoff",
        desc: "Connect conversation intent to lead capture, CRM workflows, contact forms, WhatsApp, or another approved human channel.",
      },
    ],
    useCases: [
      "Corporate website information assistants",
      "Industrial product and RFQ qualification chatbots",
      "Citizen or customer support guidance assistants",
    ],
    deliverables: [
      "Embeddable chatbot interface",
      "Knowledge-base integration",
      "Conversation and transcript infrastructure",
      "CRM or human-handoff integration",
    ],
    faqs: [
      {
        question:
          "How can an enterprise chatbot reduce unsupported answers?",
        answer:
          "The chatbot can be designed to prioritize approved knowledge, use retrieval-based responses, define explicit fallback behavior, and escalate questions that require a human response or information outside the supported knowledge base.",
      },
    ],
    relatedServices: [
      "ai-solutions",
      "crm-development",
      "workflow-automation",
    ],
    relatedIndustries: [
      "government-municipal",
      "real-estate-infrastructure",
      "healthcare-hospitals",
    ],
  },

  {
    id: "srv-13",
    slug: "workflow-automation",
    title: "Business Workflow Automation",
    category: "Enterprise Solutions",
    shortDesc:
      "Automate approvals, notifications, document workflows, repetitive operations, data movement, and cross-system business processes.",
    overview:
      "ADYANTA Technologies builds workflow automation systems that connect departments, applications, notifications, documents, approval rules, and operational data into structured digital processes. This can replace repetitive manual coordination with traceable application workflows.",
    businessProblems: [
      "Employees repeating the same data-entry and approval tasks",
      "Business processes dependent on email chains and spreadsheets",
      "Limited visibility into pending approvals and operational bottlenecks",
    ],
    solution:
      "We design event-driven and rule-based workflows with configurable states, approvals, retries, escalation logic, notifications, audit trails, document generation, and integration support.",
    features: [
      "Approval and State-Based Workflows",
      "Webhook and Event Triggers",
      "Automated Document Generation",
      "Notification and Escalation Rules",
      "Audit Trails and Process Logs",
    ],
    benefits: [
      "Less repetitive administrative work",
      "Better visibility into operational status",
      "More consistent execution of repeatable processes",
    ],
    technologies: [
      "Node.js",
      "Python",
      "Laravel",
      "Redis",
      "REST APIs / Webhooks",
      "Scheduled Workers",
    ],
    process: [
      {
        step: "01",
        title: "Process Discovery",
        desc: "Identify manual steps, dependencies, approvals, inputs, outputs, exceptions, and timing requirements.",
      },
      {
        step: "02",
        title: "Workflow Modeling",
        desc: "Translate the business process into states, conditions, assignments, notifications, approvals, and escalation rules.",
      },
      {
        step: "03",
        title: "Automation Development",
        desc: "Build reliable workers, integrations, document generation, notifications, and activity logging.",
      },
      {
        step: "04",
        title: "Exception Handling & Monitoring",
        desc: "Add retries, failure queues, administrator alerts, logs, and verification tools for operational reliability.",
      },
    ],
    useCases: [
      "Departmental approval and clearance workflows",
      "ERP and CRM automation",
      "Document, notification, and reporting automation",
    ],
    deliverables: [
      "Workflow automation services",
      "Integration and webhook configuration",
      "Operational monitoring setup",
      "Workflow documentation",
    ],
    faqs: [
      {
        question:
          "Can workflow automation connect more than one business application?",
        answer:
          "Yes. Where APIs, database interfaces, or approved integration methods are available, workflows can connect systems and pass validated information between them.",
      },
    ],
    relatedServices: [
      "erp-development",
      "custom-software-development",
      "system-integrations",
    ],
    relatedIndustries: [
      "logistics-supply-chain",
      "manufacturing-engineering",
      "government-municipal",
    ],
  },

  {
    id: "srv-14",
    slug: "api-development",
    title: "API Development & Microservices",
    category: "Backend Engineering",
    shortDesc:
      "Secure REST and API services for websites, mobile apps, enterprise systems, third-party integrations, and digital platforms.",
    overview:
      "ADYANTA Technologies develops structured APIs for web applications, mobile applications, internal systems, partners, and third-party integrations. API design includes authentication, validation, versioning, error handling, documentation, rate controls, logging, and performance considerations.",
    businessProblems: [
      "Undocumented APIs that are difficult for development teams to consume",
      "Inconsistent endpoint behavior across web and mobile applications",
      "Weak authentication, validation, or traffic controls on public-facing APIs",
    ],
    solution:
      "We build versioned REST APIs and service layers using clear request and response contracts, authentication, validation, authorization, rate controls, structured errors, logging, caching where appropriate, and automated testing.",
    features: [
      "Versioned REST API Architecture",
      "OAuth / JWT / API Key Authentication",
      "Rate Limiting & Validation",
      "OpenAPI / Swagger Documentation",
      "Automated API Testing",
    ],
    benefits: [
      "Consistent integration between digital products",
      "Easier mobile, partner, and third-party integration",
      "Better maintainability and observability of application services",
    ],
    technologies: [
      "Laravel",
      "FastAPI",
      "Node.js",
      "Redis",
      "Swagger / OpenAPI",
      "Postman",
    ],
    process: [
      {
        step: "01",
        title: "API Contract Definition",
        desc: "Define resources, requests, responses, validation rules, status codes, authentication, and versioning requirements.",
      },
      {
        step: "02",
        title: "Security & Access Layer",
        desc: "Implement authentication, authorization scopes, validation, rate limits, and endpoint protection.",
      },
      {
        step: "03",
        title: "Business Logic & Data Layer",
        desc: "Implement efficient queries, service logic, serialization, logging, and controlled external integrations.",
      },
      {
        step: "04",
        title: "Documentation & Load Verification",
        desc: "Validate API behavior, publish documentation, test common integrations, and measure performance against project requirements.",
      },
    ],
    useCases: [
      "Mobile application backend APIs",
      "ERP, CRM, payment, and third-party integrations",
      "Partner and public-service APIs",
    ],
    deliverables: [
      "Production API services",
      "OpenAPI / Postman documentation",
      "API authentication and integration configuration",
      "Automated test coverage for critical endpoints",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA provide API documentation for external developers?",
        answer:
          "Yes. API projects can include OpenAPI or Postman documentation with request examples, authentication requirements, response structures, validation rules, and common integration scenarios.",
      },
    ],
    relatedServices: [
      "laravel-development",
      "custom-software-development",
      "system-integrations",
    ],
    relatedIndustries: [
      "bfsi-finance",
      "telecommunications-isp",
      "government-municipal",
    ],
  },

  {
    id: "srv-15",
    slug: "cloud-devops-infrastructure",
    title: "Cloud & DevOps Infrastructure",
    category: "Cloud & Infrastructure",
    shortDesc:
      "Cloud deployment, Linux server administration, containerization, monitoring, backups, CI/CD, security hardening, and scalable infrastructure.",
    overview:
      "ADYANTA Technologies helps organizations deploy and maintain web applications, APIs, databases, and enterprise systems on cloud, dedicated, private, or on-premise infrastructure according to project requirements. Infrastructure planning considers performance, security, backup, observability, deployment, and operational continuity.",
    businessProblems: [
      "Unreliable server environments and avoidable deployment failures",
      "Manual deployments that create inconsistent production states",
      "Insufficient backups, monitoring, or recovery procedures",
    ],
    solution:
      "We configure hardened Linux environments, containerized applications where appropriate, automated deployment pipelines, monitoring, backups, SSL, server access controls, and recovery procedures.",
    features: [
      "Cloud and Dedicated Server Deployment",
      "Docker-Based Application Hosting",
      "Automated CI/CD Deployment",
      "Backup & Recovery Configuration",
      "Infrastructure Monitoring",
    ],
    benefits: [
      "More predictable deployment and server operations",
      "Improved visibility into application and infrastructure health",
      "Stronger backup and recovery readiness",
    ],
    technologies: [
      "AWS",
      "DigitalOcean",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "Linux",
    ],
    process: [
      {
        step: "01",
        title: "Infrastructure Assessment",
        desc: "Review application requirements, traffic patterns, database needs, storage, networking, security, and hosting constraints.",
      },
      {
        step: "02",
        title: "Provisioning & Hardening",
        desc: "Configure servers, networking, firewall rules, SSL, SSH controls, application runtime, and required services.",
      },
      {
        step: "03",
        title: "Deployment Automation",
        desc: "Set up version-controlled deployment workflows, environment configuration, migrations, health checks, and release procedures.",
      },
      {
        step: "04",
        title: "Monitoring & Recovery",
        desc: "Implement monitoring, backup verification, alerting, operational runbooks, and recovery procedures appropriate to the system.",
      },
    ],
    useCases: [
      "Enterprise web application hosting",
      "Government and institutional application deployment",
      "Industrial portals and API infrastructure",
    ],
    deliverables: [
      "Configured application infrastructure",
      "Deployment and CI/CD setup",
      "Backup and recovery procedures",
      "Infrastructure documentation",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA deploy applications on private or organization-controlled infrastructure?",
        answer:
          "Yes. Depending on the project, deployment can be prepared for dedicated servers, private cloud environments, on-premise infrastructure, approved data centers, or public cloud providers.",
      },
    ],
    relatedServices: [
      "devops-automation",
      "cybersecurity-application-security",
      "custom-software-development",
    ],
    relatedIndustries: [
      "government-municipal",
      "bfsi-finance",
      "healthcare-hospitals",
    ],
  },

  {
    id: "srv-16",
    slug: "devops-automation",
    title: "DevOps Automation & CI/CD",
    category: "Cloud & Infrastructure",
    shortDesc:
      "Automated build, test, deployment, release, rollback, and environment workflows for faster and more reliable software delivery.",
    overview:
      "ADYANTA Technologies implements practical CI/CD and DevOps workflows that connect source control, automated testing, builds, deployment steps, environment configuration, monitoring, and release management.",
    businessProblems: [
      "Manual file uploads and error-prone server changes",
      "Production bugs caused by inconsistent testing or deployment procedures",
      "Slow release processes that make software updates difficult to manage",
    ],
    solution:
      "We create automated pipelines for code validation, testing, application builds, deployments, migrations, environment configuration, and controlled rollback procedures.",
    features: [
      "Automated Build and Test Pipelines",
      "Environment-Based Deployments",
      "Deployment Automation",
      "Rollback and Failure Handling",
      "Release Monitoring and Notifications",
    ],
    benefits: [
      "More repeatable releases",
      "Earlier detection of deployment and code issues",
      "Reduced dependence on manual production procedures",
    ],
    technologies: [
      "GitHub Actions",
      "Docker",
      "Shell / Bash",
      "Composer / NPM",
      "Linux",
      "Systemd",
    ],
    process: [
      {
        step: "01",
        title: "Repository & Branch Strategy",
        desc: "Define source-control structure, environments, branch workflows, approvals, and release responsibilities.",
      },
      {
        step: "02",
        title: "Pipeline Development",
        desc: "Automate linting, tests, builds, artifact generation, deployment, and environment-specific configuration.",
      },
      {
        step: "03",
        title: "Release Safety Controls",
        desc: "Add deployment checks, backups, migrations, health checks, controlled release steps, and rollback procedures.",
      },
      {
        step: "04",
        title: "Operational Monitoring",
        desc: "Connect deployment results with logs, alerts, service health checks, and incident response procedures.",
      },
    ],
    useCases: [
      "Laravel and React application deployment",
      "SaaS release automation",
      "Corporate and enterprise application maintenance",
    ],
    deliverables: [
      "CI/CD workflow configuration",
      "Deployment scripts",
      "Release and rollback procedures",
      "Environment management documentation",
    ],
    faqs: [
      {
        question:
          "Can CI/CD workflows include automated testing before production deployment?",
        answer:
          "Yes. Pipelines can run linting, unit tests, integration tests, static analysis, build checks, and other project-specific validations before an approved release is deployed.",
      },
    ],
    relatedServices: [
      "cloud-devops-infrastructure",
      "custom-software-development",
      "laravel-development",
    ],
    relatedIndustries: [
      "it-ites-services",
      "startups-incubators",
      "smes-enterprises",
    ],
  },

  {
    id: "srv-17",
    slug: "cybersecurity-application-security",
    title: "Cybersecurity & Application Security",
    category: "Security & Compliance",
    shortDesc:
      "Application security reviews, secure coding improvements, access-control hardening, vulnerability remediation, and security-focused deployment practices.",
    overview:
      "ADYANTA Technologies provides application security and cybersecurity engineering for web applications, APIs, enterprise platforms, portals, and infrastructure. Security work can include vulnerability review, secure authentication, authorization, input validation, file security, HTTP security headers, logging, hardening, and remediation.",
    businessProblems: [
      "Security weaknesses in public-facing web applications",
      "Excessive permissions and weak access controls",
      "Insufficient validation, secure file handling, logging, monitoring, or patch management",
    ],
    solution:
      "We review application and infrastructure attack surfaces and apply practical security controls covering authentication, authorization, input validation, secure storage, session protection, file uploads, API security, rate limiting, and infrastructure hardening.",
    features: [
      "OWASP-Oriented Application Security Review",
      "Authentication & Authorization Hardening",
      "Secure File and Input Handling",
      "Security Headers & Rate Controls",
      "Vulnerability Remediation",
    ],
    benefits: [
      "Reduced exposure to common application security weaknesses",
      "Stronger access control and auditability",
      "Better security readiness for enterprise and institutional deployments",
    ],
    technologies: [
      "OWASP ZAP",
      "ModSecurity / WAF",
      "SSL/TLS",
      "Fail2ban",
      "Security Logging",
    ],
    process: [
      {
        step: "01",
        title: "Security Surface Review",
        desc: "Identify public endpoints, authentication flows, file uploads, APIs, administrative routes, and infrastructure entry points.",
      },
      {
        step: "02",
        title: "Application Security Assessment",
        desc: "Review common weaknesses such as injection risks, access-control issues, input validation problems, insecure file handling, and session weaknesses.",
      },
      {
        step: "03",
        title: "Remediation & Hardening",
        desc: "Apply code, configuration, access-control, infrastructure, and monitoring improvements according to the identified risks.",
      },
      {
        step: "04",
        title: "Verification & Documentation",
        desc: "Retest the relevant controls and document findings, remediation status, and recommended ongoing security practices.",
      },
    ],
    useCases: [
      "Enterprise web application security",
      "Government and institutional portals",
      "Secure API and administrative application hardening",
    ],
    deliverables: [
      "Security assessment findings",
      "Remediation implementation",
      "Application hardening checklist",
      "Security recommendations and documentation",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA help prepare an application for an independent security assessment?",
        answer:
          "Yes. We can identify and remediate common application and infrastructure weaknesses and prepare technical documentation before an organization's independent security or compliance assessment.",
      },
    ],
    relatedServices: [
      "cloud-devops-infrastructure",
      "custom-software-development",
      "laravel-development",
    ],
    relatedIndustries: [
      "government-municipal",
      "bfsi-finance",
      "healthcare-hospitals",
    ],
  },

  {
    id: "srv-18",
    slug: "ecommerce-portals",
    title: "E-Commerce & B2B Commerce Portals",
    category: "Commercial Applications",
    shortDesc:
      "Custom e-commerce and B2B commerce platforms with product catalogues, technical specifications, enquiries, payments, orders, and customer workflows.",
    overview:
      "ADYANTA Technologies builds e-commerce and B2B commerce platforms for manufacturers, distributors, retailers, and service businesses. Platforms can support product discovery, technical specification filters, customer accounts, quotations, payments, orders, inventory integration, and business-specific pricing rules.",
    businessProblems: [
      "Standard storefronts that cannot represent complex B2B purchasing workflows",
      "Poor product discovery and technical information architecture",
      "Disconnected catalogue, enquiry, payment, and order processes",
    ],
    solution:
      "We create commerce platforms with flexible product structures, category and attribute management, RFQ workflows, customer accounts, pricing rules, payment integrations, order processing, and business-specific administration.",
    features: [
      "Technical Product Catalogues",
      "B2B RFQ and Enquiry Workflows",
      "Customer and Pricing Management",
      "Payment Gateway Integration",
      "Order and Inventory Integration",
    ],
    benefits: [
      "Better digital product discovery",
      "Centralized catalogue and enquiry management",
      "Commerce workflows adapted to B2B or D2C requirements",
    ],
    technologies: [
      "React",
      "Laravel",
      "Tailwind CSS",
      "PostgreSQL / MySQL",
      "Razorpay",
      "Redis",
    ],
    process: [
      {
        step: "01",
        title: "Catalog & Product Architecture",
        desc: "Structure categories, products, variants, attributes, technical documents, pricing, and search/filter requirements.",
      },
      {
        step: "02",
        title: "Commerce Workflow Design",
        desc: "Define product enquiry, RFQ, account, checkout, payment, order, shipping, and notification workflows.",
      },
      {
        step: "03",
        title: "Payment & Business Integration",
        desc: "Connect payment providers, ERP or inventory systems, customer workflows, and order management where required.",
      },
      {
        step: "04",
        title: "QA & Launch",
        desc: "Validate catalogues, checkout, payment states, order workflows, mobile behavior, admin processes, and analytics.",
      },
    ],
    useCases: [
      "Industrial equipment and technical product catalogues",
      "B2B wholesale portals",
      "Retail and D2C commerce websites",
    ],
    deliverables: [
      "Production commerce platform",
      "Product and catalogue management",
      "Payment integration",
      "Order and administration workflows",
    ],
    faqs: [
      {
        question:
          "Can an e-commerce portal support both direct purchase and RFQ-based sales?",
        answer:
          "Yes. The platform can be designed so standard products can follow an online purchase flow while complex or configurable products use an enquiry or Request-for-Quotation workflow.",
      },
    ],
    relatedServices: [
      "custom-software-development",
      "web-development",
      "erp-development",
    ],
    relatedIndustries: [
      "manufacturing-engineering",
      "retail-ecommerce",
      "ecommerce-platforms",
    ],
  },

  {
    id: "srv-19",
    slug: "system-integrations",
    title: "Enterprise System Integration",
    category: "Integration & Middleware",
    shortDesc:
      "Secure integrations connecting websites, mobile apps, ERPs, CRMs, payment gateways, databases, communication services, and third-party platforms.",
    overview:
      "ADYANTA Technologies builds middleware and integration services that connect applications and reduce manual data exchange. Integrations can include REST APIs, webhooks, database synchronization, payment services, SMS and messaging systems, internal applications, and approved third-party platforms.",
    businessProblems: [
      "Data trapped inside disconnected applications",
      "Manual re-entry of information between teams and software platforms",
      "Unreliable synchronization processes without clear logging or recovery procedures",
    ],
    solution:
      "We design integration layers with validation, transformation, queue processing, retries, reconciliation, logging, monitoring, and controlled data movement according to the connected systems.",
    features: [
      "REST API and Webhook Integrations",
      "Database and Data Synchronization",
      "Message Queues & Background Processing",
      "Data Validation & Transformation",
      "Integration Logging and Reconciliation",
    ],
    benefits: [
      "Reduced duplicate data entry",
      "More connected business systems",
      "Better visibility into integration failures and data flow",
    ],
    technologies: [
      "Node.js",
      "Python",
      "Laravel",
      "Redis",
      "RabbitMQ",
      "PostgreSQL",
    ],
    process: [
      {
        step: "01",
        title: "Integration Discovery",
        desc: "Review source and destination systems, available APIs, authentication, data formats, limits, and business rules.",
      },
      {
        step: "02",
        title: "Data Mapping",
        desc: "Define field mappings, transformations, validation, identifiers, statuses, and synchronization direction.",
      },
      {
        step: "03",
        title: "Middleware Development",
        desc: "Build connectors, workers, queues, retries, validation, logs, alerts, and controlled data transfer processes.",
      },
      {
        step: "04",
        title: "Reconciliation & Monitoring",
        desc: "Verify synchronization accuracy and provide tools for failed records, retries, audit records, and operational monitoring.",
      },
    ],
    useCases: [
      "ERP and CRM synchronization",
      "Payment, SMS, WhatsApp, and communication integrations",
      "Legacy application and database integration",
    ],
    deliverables: [
      "Integration or middleware services",
      "Data mapping documentation",
      "API and webhook configuration",
      "Monitoring and troubleshooting documentation",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA connect a modern application with an older legacy database?",
        answer:
          "Yes. Depending on the legacy system's access model, we can use controlled database connectors, APIs, read replicas, export/import interfaces, or an integration layer to move approved data between systems.",
      },
    ],
    relatedServices: [
      "api-development",
      "workflow-automation",
      "custom-software-development",
    ],
    relatedIndustries: [
      "government-municipal",
      "manufacturing-engineering",
      "bfsi-finance",
    ],
  },

  {
    id: "srv-20",
    slug: "technical-seo",
    title: "Technical SEO & Web Performance",
    category: "Digital Optimization",
    shortDesc:
      "Technical SEO, crawlability, structured data, site architecture, Core Web Vitals, metadata, internal linking, and performance optimization.",
    overview:
      "ADYANTA Technologies approaches technical SEO as part of website engineering. We improve crawlability, semantic page structure, canonicalization, structured data, metadata, internal links, media handling, frontend performance, and indexability to create a stronger technical foundation for organic search.",
    businessProblems: [
      "Search engines unable to clearly understand website structure and page relationships",
      "Slow pages, large assets, layout instability, or poor mobile usability",
      "Duplicate URLs, weak internal linking, missing metadata, or incomplete structured data",
    ],
    solution:
      "We implement technical SEO improvements across information architecture, HTML semantics, metadata, canonical URLs, robots directives, XML sitemaps, JSON-LD structured data, media optimization, rendering, and performance.",
    features: [
      "Technical Crawl & Indexability Review",
      "JSON-LD Structured Data",
      "Canonical and Metadata Management",
      "XML Sitemap and Robots Configuration",
      "Core Web Vitals and Frontend Performance Optimization",
    ],
    benefits: [
      "Clearer website structure for users and search engines",
      "Improved technical foundation for organic visibility",
      "Faster and more usable web experiences",
    ],
    technologies: [
      "Schema.org",
      "Google Search Console",
      "Lighthouse",
      "Vite",
      "CDN / Edge Delivery",
    ],
    process: [
      {
        step: "01",
        title: "Technical SEO Audit",
        desc: "Review indexability, redirects, canonical URLs, metadata, internal links, broken pages, page structure, and crawl signals.",
      },
      {
        step: "02",
        title: "Performance Optimization",
        desc: "Optimize images, JavaScript, CSS, fonts, rendering, caching, and asset delivery based on the actual application.",
      },
      {
        step: "03",
        title: "Structured Data & Semantic SEO",
        desc: "Implement relevant Schema.org entities, semantic HTML, content hierarchy, internal links, and page-specific metadata.",
      },
      {
        step: "04",
        title: "Search Monitoring",
        desc: "Validate sitemap and indexing setup, monitor Search Console data, and address technical issues discovered after deployment.",
      },
    ],
    useCases: [
      "Corporate and service websites",
      "Industrial B2B websites and product catalogues",
      "Local and regional business websites",
    ],
    deliverables: [
      "Technical SEO audit",
      "Implemented SEO improvements",
      "Structured data configuration",
      "Performance and crawlability documentation",
    ],
    faqs: [
      {
        question:
          "Does technical SEO guarantee a specific Google ranking?",
        answer:
          "No. Technical SEO improves crawlability, structure, performance, and search-engine understanding, but rankings depend on many factors including content quality, competition, relevance, authority, user behavior, and search intent.",
      },
    ],
    relatedServices: [
      "web-development",
      "react-development",
      "ui-ux-design",
    ],
    relatedIndustries: [
      "manufacturing-engineering",
      "real-estate-infrastructure",
      "healthcare-hospitals",
    ],
  },

  {
    id: "srv-21",
    slug: "digital-transformation",
    title: "Digital Transformation & Technology Advisory",
    category: "Consulting & Strategy",
    shortDesc:
      "Technology strategy, process digitization, application modernization, architecture planning, and roadmap consulting for growing organizations.",
    overview:
      "ADYANTA Technologies helps businesses and institutions assess current technology environments, identify process bottlenecks, prioritize digital initiatives, and create practical software roadmaps. Advisory can cover applications, integrations, data, cloud, security, workflow automation, modernization, and implementation planning.",
    businessProblems: [
      "Uncertainty about which technology projects should be prioritized",
      "Business processes still dependent on paper, spreadsheets, and disconnected tools",
      "Technology investments that do not clearly map to operational requirements",
    ],
    solution:
      "We create structured digital transformation roadmaps based on current-state analysis, stakeholder needs, business impact, technical dependencies, security requirements, and practical implementation stages.",
    features: [
      "Technology and Architecture Assessment",
      "Business Process Digitization Planning",
      "Legacy Modernization Roadmaps",
      "Technical RFP and Requirement Support",
      "Implementation Governance",
    ],
    benefits: [
      "Clearer prioritization of technology initiatives",
      "Better alignment between business operations and software",
      "Reduced technical and implementation uncertainty",
    ],
    technologies: [
      "Enterprise Architecture",
      "BPMN",
      "UML",
      "Cloud Architecture",
      "Security Frameworks",
    ],
    process: [
      {
        step: "01",
        title: "Stakeholder Discovery",
        desc: "Understand business objectives, operational challenges, systems, users, data dependencies, and organizational priorities.",
      },
      {
        step: "02",
        title: "Current-State Assessment",
        desc: "Review existing applications, technology stack, infrastructure, data flows, security posture, and process bottlenecks.",
      },
      {
        step: "03",
        title: "Transformation Roadmap",
        desc: "Prioritize initiatives into practical phases with dependencies, architecture requirements, risks, and implementation milestones.",
      },
      {
        step: "04",
        title: "Execution Support",
        desc: "Provide technical guidance, architecture oversight, vendor coordination, or implementation support as required.",
      },
    ],
    useCases: [
      "Business process digitization",
      "Legacy ERP and application modernization",
      "Enterprise software and cloud transformation planning",
    ],
    deliverables: [
      "Digital transformation roadmap",
      "Technology architecture documentation",
      "Requirement and implementation plan",
      "Technical decision recommendations",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA help before software development begins?",
        answer:
          "Yes. Discovery, process mapping, technical assessment, architecture planning, requirement definition, and implementation roadmaps can be completed before full development begins.",
      },
    ],
    relatedServices: [
      "custom-software-development",
      "legacy-modernization",
      "erp-development",
    ],
    relatedIndustries: [
      "government-municipal",
      "manufacturing-engineering",
      "healthcare-hospitals",
    ],
  },

  {
    id: "srv-22",
    slug: "legacy-modernization",
    title: "Legacy Modernization & Application Migration",
    category: "Engineering & Software",
    shortDesc:
      "Modernize outdated applications, frameworks, databases, and infrastructure while preserving critical business data and workflows.",
    overview:
      "ADYANTA Technologies helps organizations modernize legacy software without treating existing systems as disposable. We assess older applications, dependencies, databases, integrations, security risks, and business-critical workflows before planning phased migration to maintainable modern architectures.",
    businessProblems: [
      "Unsupported software versions and outdated application frameworks",
      "Critical business processes trapped inside difficult-to-maintain legacy systems",
      "Legacy applications that cannot easily support new APIs, mobile applications, integrations, or modern infrastructure",
    ],
    solution:
      "We use phased modernization strategies such as modular refactoring, API extraction, controlled data migration, parallel validation, incremental module replacement, and infrastructure modernization according to project risk.",
    features: [
      "Legacy Application Assessment",
      "Incremental Module Modernization",
      "Database Migration & Validation",
      "API-Based Decoupling",
      "Security and Infrastructure Modernization",
    ],
    benefits: [
      "Extend the life of critical business applications",
      "Reduce technical debt and security exposure",
      "Create a clearer path toward APIs, mobile apps, cloud, and future integrations",
    ],
    technologies: [
      "Modern PHP",
      "Laravel",
      "React",
      "Docker",
      "MySQL / PostgreSQL",
      "Linux",
    ],
    process: [
      {
        step: "01",
        title: "Legacy System Assessment",
        desc: "Map code, databases, dependencies, integrations, user roles, undocumented business rules, and operational risks.",
      },
      {
        step: "02",
        title: "Modernization Strategy",
        desc: "Select a suitable migration approach based on downtime constraints, business criticality, data complexity, and desired architecture.",
      },
      {
        step: "03",
        title: "Incremental Migration",
        desc: "Modernize or extract modules in controlled phases while validating data and business behavior against the legacy system.",
      },
      {
        step: "04",
        title: "Cutover & Stabilization",
        desc: "Complete final validation, migrate or synchronize approved data, switch production workflows, monitor the new platform, and document the architecture.",
      },
    ],
    useCases: [
      "Legacy PHP application modernization",
      "Old ERP to modern web platform migration",
      "Legacy database integration and application replacement",
    ],
    deliverables: [
      "Modernized application codebase",
      "Data migration and validation utilities",
      "Migration and cutover documentation",
      "New architecture and deployment documentation",
    ],
    faqs: [
      {
        question:
          "Can a legacy application be modernized without replacing the entire system at once?",
        answer:
          "Yes. A phased approach can modernize selected modules, APIs, interfaces, or infrastructure progressively while keeping critical business operations running during the transition.",
      },
    ],
    relatedServices: [
      "custom-software-development",
      "laravel-development",
      "cloud-devops-infrastructure",
    ],
    relatedIndustries: [
      "government-municipal",
      "manufacturing-engineering",
      "bfsi-finance",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* INDUSTRIES                                                                 */
/* -------------------------------------------------------------------------- */

export const ALL_21_INDUSTRIES: IndustryItem[] = [
  {
    id: "ind-1",
    slug: "government-municipal",
    name: "Municipal Corporations & Government Technology",
    category: "Public Administration",
    overview:
      "Digital platforms for municipal corporations, government departments, statutory bodies, citizen services, regulatory workflows, public information, applications, certificates, and departmental operations.",
    challenges: [
      "Paper-based applications and fragmented citizen-service processes",
      "Multiple departmental approvals and coordination requirements",
      "High security, auditability, accessibility, and operational governance requirements",
    ],
    opportunities: [
      "Digitizing citizen applications, registrations, licences, and service requests",
      "Centralizing departmental workflows, records, notifications, and reporting",
      "Improving public access to information through responsive and accessible digital portals",
    ],
    relevantServices: [
      "custom-software-development",
      "laravel-development",
      "cybersecurity-application-security",
    ],
    relevantSolutions: [
      "e-governance-citizen-service-platforms",
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Citizen submits an online application -> Uploads supporting documents -> Department reviews the application -> Required approvals are completed -> Status and final output are made available through the digital platform.",
    technologyOptions: [
      "Laravel",
      "Modern PHP",
      "MySQL / MariaDB",
      "React / TypeScript",
      "Redis",
      "Docker",
    ],
    securityConsiderations: [
      "Role-based access control",
      "Secure administrative authentication",
      "Audit logging and protected document access",
    ],
    verifiedCaseStudies: [
      "panvel-municipal-corporation-main-portal",
      "pmc-fire-brigade-noc-application",
      "umc-disability-welfare-scheme-portal",
      "umc-marriage-registration-portal",
      "pmc-marriage-registration-portal",
      "umc-festival-pandal-registration",
      "pmc-dog-license-portal",
      "pmc-cat-license-portal",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA build municipal citizen service and e-governance portals?",
        answer:
          "Yes. Municipal platforms can include online applications, document workflows, departmental dashboards, role-based approvals, status tracking, notifications, reporting, public information, and other approved citizen-service functions.",
      },
    ],
  },

  {
    id: "ind-2",
    slug: "manufacturing-engineering",
    name: "Manufacturing, Process Equipment & Engineering",
    category: "Industrial",
    overview:
      "Technology solutions for manufacturers, process equipment companies, engineering organizations, EPC contractors, industrial suppliers, and B2B technical businesses.",
    challenges: [
      "Complex product specifications that are difficult to represent in generic catalogues",
      "Manual coordination between sales, engineering, procurement, and production teams",
      "Disconnected technical documents, RFQs, customer enquiries, and operational records",
    ],
    opportunities: [
      "Technical B2B catalogues with structured specifications and search",
      "Digital RFQ and enquiry workflows for engineering buyers",
      "ERP, CRM, workflow automation, and business reporting for industrial operations",
    ],
    relevantServices: [
      "web-development",
      "erp-development",
      "custom-software-development",
    ],
    relevantSolutions: [
      "industrial-b2b-commerce-rfq-systems",
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Engineering buyer reviews technical product information -> Selects relevant specifications -> Submits structured RFQ -> Sales and engineering teams receive the enquiry -> Commercial and technical follow-up continues through the business workflow.",
    technologyOptions: [
      "React / TypeScript",
      "Laravel",
      "PostgreSQL / MySQL",
      "Redis",
      "REST APIs",
    ],
    securityConsiderations: [
      "Protection of proprietary technical documents",
      "Controlled access to client and engineering data",
      "Secure RFQ and enquiry transmission",
    ],
    verifiedCaseStudies: ["shiv-shakkti-process-equipment"],
    faqs: [
      {
        question:
          "Can an industrial website include technical specifications and RFQ functionality?",
        answer:
          "Yes. Industrial platforms can include structured product catalogues, specification filters, downloadable technical documents, configurable enquiry forms, and RFQ workflows based on the business process.",
      },
    ],
  },

  {
    id: "ind-3",
    slug: "real-estate-infrastructure",
    name: "Real Estate, Construction & Infrastructure",
    category: "Built Environment",
    overview:
      "Digital platforms for real-estate developers, builders, infrastructure companies, architecture firms, data-center organizations, and construction businesses.",
    challenges: [
      "Large volumes of property, project, technical, and compliance information",
      "Difficulty maintaining consistent project information across marketing channels",
      "Lead management and enquiry follow-up across sales teams and locations",
    ],
    opportunities: [
      "High-quality property and infrastructure project websites",
      "Structured project, location, amenity, and compliance information",
      "Integrated enquiry, CRM, site-visit, and sales workflows",
    ],
    relevantServices: [
      "web-development",
      "custom-software-development",
      "crm-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Visitor explores a project -> Reviews project information, location, and amenities -> Submits an enquiry or site-visit request -> Sales team receives the lead -> Follow-up is managed through the CRM workflow.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "Tailwind CSS",
      "CDN Infrastructure",
    ],
    securityConsiderations: [
      "Secure lead and enquiry handling",
      "Protected administrative access",
      "Controlled document publishing",
    ],
    verifiedCaseStudies: [
      "jett4-data-center-construction",
      "bhairaav-group-builders-developers",
      "damian-corporate",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA develop real-estate websites with lead capture and CRM integration?",
        answer:
          "Yes. Real-estate websites can include project pages, galleries, location information, enquiry forms, site-visit workflows, CRM integrations, WhatsApp contact paths, and other business-specific features.",
      },
    ],
  },

  {
    id: "ind-4",
    slug: "healthcare-hospitals",
    name: "Healthcare, Clinics & Hospital Technology",
    category: "Healthcare & Life Sciences",
    overview:
      "Digital software for hospitals, clinics, healthcare organizations, patient workflows, appointments, administration, internal operations, and healthcare-related applications.",
    challenges: [
      "Sensitive information requiring controlled access and secure handling",
      "Complex appointment, patient, staff, and departmental workflows",
      "Need for simple and accessible experiences for patients and staff",
    ],
    opportunities: [
      "Digital appointment and patient-service workflows",
      "Secure portals for approved healthcare operations",
      "Integration between internal systems, APIs, notifications, and support channels",
    ],
    relevantServices: [
      "custom-software-development",
      "react-development",
      "mobile-app-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Patient or staff user selects the required service -> Completes the relevant form -> The request is routed to the appropriate department -> Status and follow-up are managed digitally.",
    technologyOptions: [
      "React",
      "Laravel",
      "PostgreSQL",
      "REST APIs",
      "Secure Cloud Infrastructure",
    ],
    securityConsiderations: [
      "Role-based access to sensitive records",
      "Secure authentication and authorization",
      "Controlled storage and transmission of sensitive information",
    ],
    verifiedCaseStudies: ["umc-disability-welfare-scheme-portal"],
    faqs: [
      {
        question:
          "Can healthcare applications be integrated with existing internal systems?",
        answer:
          "Yes. Where suitable APIs or approved integration methods are available, healthcare applications can exchange controlled data with existing systems, communication services, scheduling tools, and administrative platforms.",
      },
    ],
  },

  {
    id: "ind-5",
    slug: "pharmaceuticals-life-sciences",
    name: "Pharmaceuticals & Life Sciences",
    category: "Healthcare & Life Sciences",
    overview:
      "Enterprise software, product information platforms, documentation workflows, compliance-oriented systems, and business applications for pharmaceutical and life-science organizations.",
    challenges: [
      "Structured management of batches, products, records, and operational information",
      "Need for traceable approvals and controlled electronic records",
      "Complex coordination between manufacturing, quality, distribution, and commercial teams",
    ],
    opportunities: [
      "Digital product and documentation workflows",
      "Traceable approvals, records, and audit trails",
      "ERP, CRM, workflow, and integration platforms for operational teams",
    ],
    relevantServices: [
      "custom-software-development",
      "erp-development",
      "cybersecurity-application-security",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Authorized user enters or imports operational information -> System validates required fields -> Relevant department reviews the record -> Approved information is stored with a traceable activity history.",
    technologyOptions: [
      "Laravel",
      "PostgreSQL",
      "Docker",
      "Redis",
      "Secure APIs",
    ],
    securityConsiderations: [
      "Controlled access to quality and operational records",
      "Audit logging",
      "Secure storage of business and compliance information",
    ],
    verifiedCaseStudies: ["shiv-shakkti-process-equipment"],
    faqs: [
      {
        question:
          "Can pharmaceutical software include detailed audit trails and role-based approvals?",
        answer:
          "Yes. Enterprise applications can include role-specific permissions, approval steps, activity logging, document history, and traceability features according to the organization's requirements and compliance framework.",
      },
    ],
  },

  {
    id: "ind-6",
    slug: "education-elearning",
    name: "Education & E-Learning Platforms",
    category: "Education",
    overview:
      "Web and mobile software for schools, colleges, training organizations, education businesses, admissions, student administration, online learning, fees, and communication.",
    challenges: [
      "High-volume admission and enquiry processes",
      "Manual student records and administrative workflows",
      "Need for accessible digital experiences for students, parents, faculty, and staff",
    ],
    opportunities: [
      "Online admission and document submission",
      "Student and parent self-service portals",
      "Learning, communication, payment, attendance, and reporting workflows",
    ],
    relevantServices: [
      "web-development",
      "mobile-app-development",
      "custom-software-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Student or parent begins an application -> Submits required details and documents -> Institution reviews the application -> Fees or next steps are communicated -> Status remains available through the portal.",
    technologyOptions: [
      "React",
      "Laravel",
      "MySQL",
      "Payment APIs",
      "Cloud Infrastructure",
    ],
    securityConsiderations: [
      "Student information access controls",
      "Secure payment handling",
      "Role-based administration",
    ],
    verifiedCaseStudies: [
      "panvel-municipal-corporation-main-portal",
    ],
    faqs: [
      {
        question:
          "Can education portals support online admissions, documents, fees, and student dashboards?",
        answer:
          "Yes. Education platforms can combine admissions, document uploads, fees, applications, attendance, notifications, dashboards, and other institution-specific workflows.",
      },
    ],
  },

  {
    id: "ind-7",
    slug: "bfsi-finance",
    name: "Banking, Financial Services & Insurance",
    category: "Finance",
    overview:
      "Secure enterprise software and workflow systems for financial services, insurance, internal operations, customer platforms, document workflows, and API-driven processes.",
    challenges: [
      "Strict security, authorization, auditing, and data-protection requirements",
      "Complex customer onboarding and document-processing workflows",
      "Legacy systems that require controlled integration with modern applications",
    ],
    opportunities: [
      "Digital customer and internal workflows",
      "API-based integration with approved financial systems",
      "Workflow automation, document processing, reporting, and secure portals",
    ],
    relevantServices: [
      "custom-software-development",
      "cybersecurity-application-security",
      "api-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Customer or employee submits structured information -> System validates the data -> Authorized team reviews the request -> Required approvals are recorded -> Application status is updated.",
    technologyOptions: [
      "Laravel",
      "React",
      "PostgreSQL",
      "Docker",
      "Secure API Infrastructure",
    ],
    securityConsiderations: [
      "Strong authentication and authorization",
      "Protection of sensitive financial data",
      "Detailed access and activity logging",
    ],
    verifiedCaseStudies: [
      "umc-disability-welfare-scheme-portal",
    ],
    faqs: [
      {
        question:
          "Can financial software integrate with existing APIs and enterprise systems?",
        answer:
          "Yes. Approved APIs and controlled integration layers can connect customer-facing applications, internal workflows, document systems, notification services, and other enterprise platforms.",
      },
    ],
  },

  {
    id: "ind-8",
    slug: "retail-ecommerce",
    name: "Retail & Consumer Businesses",
    category: "Retail",
    overview:
      "Retail technology solutions for e-commerce, inventory, customer management, store operations, product catalogues, loyalty workflows, and omnichannel business processes.",
    challenges: [
      "Inventory discrepancies between online and offline sales channels",
      "Manual order, customer, and fulfilment processes",
      "Limited visibility into customer activity and product performance",
    ],
    opportunities: [
      "Integrated e-commerce and inventory workflows",
      "Customer accounts and personalized business journeys",
      "Automated notifications, reporting, payments, and fulfilment operations",
    ],
    relevantServices: [
      "ecommerce-portals",
      "mobile-app-development",
      "custom-software-development",
    ],
    relevantSolutions: [
      "industrial-b2b-commerce-rfq-systems",
    ],
    workflowExample:
      "Customer discovers a product -> Places an order or enquiry -> Payment or approval is completed -> Order data moves into the fulfilment process -> Customer receives status updates.",
    technologyOptions: [
      "React",
      "Laravel",
      "Redis",
      "PostgreSQL / MySQL",
      "Payment APIs",
    ],
    securityConsiderations: [
      "Secure customer account handling",
      "Payment integration security",
      "Controlled access to business and order information",
    ],
    verifiedCaseStudies: [
      "shiv-shakkti-process-equipment",
    ],
    faqs: [
      {
        question:
          "Can a retail platform connect e-commerce, inventory, orders, and customer data?",
        answer:
          "Yes. A custom retail platform can connect product information, inventory, orders, customer records, payments, fulfilment, notifications, and reporting based on the business workflow.",
      },
    ],
  },

  {
    id: "ind-9",
    slug: "ecommerce-platforms",
    name: "E-Commerce & Marketplace Platforms",
    category: "Retail",
    overview:
      "Scalable B2B and B2C commerce platforms for multi-vendor marketplaces, wholesale businesses, direct-to-consumer brands, and digital product catalogues.",
    challenges: [
      "Multiple vendors, products, pricing models, and fulfilment workflows",
      "Complex order, refund, commission, and payment processes",
      "Need for scalable catalogues and customer experiences",
    ],
    opportunities: [
      "Multi-vendor onboarding and administration",
      "B2B pricing and RFQ workflows",
      "Product, order, payment, vendor, and customer management from a central platform",
    ],
    relevantServices: [
      "ecommerce-portals",
      "cloud-devops-infrastructure",
      "api-development",
    ],
    relevantSolutions: [
      "industrial-b2b-commerce-rfq-systems",
    ],
    workflowExample:
      "Vendor or administrator creates product information -> Product is reviewed and published -> Customer submits enquiry or places an order -> Relevant seller receives the order -> Payment and fulfilment follow the configured workflow.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "Redis",
      "Payment APIs",
    ],
    securityConsiderations: [
      "Vendor-specific access control",
      "Secure customer and payment information",
      "Order and transaction auditability",
    ],
    verifiedCaseStudies: [
      "shiv-shakkti-process-equipment",
    ],
    faqs: [
      {
        question:
          "Can a marketplace support multiple vendors and different pricing rules?",
        answer:
          "Yes. Multi-vendor applications can include vendor accounts, product management, pricing rules, order routing, commissions, permissions, customer accounts, and platform administration.",
      },
    ],
  },

  {
    id: "ind-10",
    slug: "logistics-supply-chain",
    name: "Logistics, Warehousing & Supply Chain",
    category: "Logistics",
    overview:
      "Digital logistics and supply-chain software for warehouse operations, dispatch, inventory movement, field delivery, tracking, documents, and enterprise workflow automation.",
    challenges: [
      "Limited visibility into shipment and warehouse status",
      "Manual warehouse and dispatch processes",
      "Disconnected driver, vehicle, order, customer, and proof-of-delivery information",
    ],
    opportunities: [
      "Warehouse and inventory workflow automation",
      "Mobile driver and field-operation applications",
      "Real-time operational dashboards, notifications, and delivery records",
    ],
    relevantServices: [
      "custom-software-development",
      "mobile-app-development",
      "workflow-automation",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Shipment is received -> Warehouse scans or records the item -> Dispatch assigns the shipment -> Driver or field operator receives the task -> Delivery completion and supporting evidence are recorded digitally.",
    technologyOptions: [
      "Laravel",
      "React Native",
      "MySQL / PostgreSQL",
      "Redis",
      "GPS / Barcode APIs",
    ],
    securityConsiderations: [
      "Restricted driver and dispatcher permissions",
      "Secure proof-of-delivery records",
      "Protection of customer and shipment data",
    ],
    verifiedCaseStudies: [
      "jett4-data-center-construction",
    ],
    faqs: [
      {
        question:
          "Can logistics software support mobile delivery operations and proof of delivery?",
        answer:
          "Yes. Mobile applications can capture delivery status, photographs, signatures, GPS information, notes, and other required field data and synchronize those records with the backend system.",
      },
    ],
  },

  {
    id: "ind-11",
    slug: "transportation-fleet",
    name: "Transportation & Fleet Management",
    category: "Logistics",
    overview:
      "Fleet management software for vehicles, drivers, maintenance, schedules, documents, dispatch, operational records, and location-aware workflows.",
    challenges: [
      "Manual vehicle maintenance and document renewal tracking",
      "Limited visibility into vehicle activity and field operations",
      "Disconnected fleet records across transport teams and branches",
    ],
    opportunities: [
      "Centralized digital vehicle and driver records",
      "Maintenance, permit, insurance, and compliance reminders",
      "Mobile and API integrations for dispatch and fleet operations",
    ],
    relevantServices: [
      "custom-software-development",
      "mobile-app-development",
      "api-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Vehicle or driver reaches a configured maintenance or document milestone -> System creates an alert -> Fleet team reviews the task -> Required action is completed -> Vehicle record is updated.",
    technologyOptions: [
      "Laravel",
      "React Native",
      "PostgreSQL / MySQL",
      "GPS APIs",
      "REST APIs",
    ],
    securityConsiderations: [
      "Controlled access to driver records",
      "Protection of vehicle and location information",
      "Audit logging for operational changes",
    ],
    verifiedCaseStudies: [
      "pmc-fire-brigade-noc-application",
    ],
    faqs: [
      {
        question:
          "Can fleet software connect with existing GPS tracking systems?",
        answer:
          "Yes. Where the tracking provider exposes a suitable API or supported data protocol, the platform can ingest approved vehicle telemetry and make it available to operational workflows and dashboards.",
      },
    ],
  },

  {
    id: "ind-12",
    slug: "automotive-dealerships",
    name: "Automotive & Dealership Technology",
    category: "Automotive",
    overview:
      "Digital solutions for dealerships, automotive service operations, customer enquiries, test-drive bookings, workshop workflows, and sales management.",
    challenges: [
      "Delayed response to customer enquiries and vehicle leads",
      "Manual workshop scheduling and service coordination",
      "Disconnected customer records across sales and service teams",
    ],
    opportunities: [
      "Lead capture and CRM automation",
      "Online test-drive and service booking workflows",
      "Integrated customer communication and sales reporting",
    ],
    relevantServices: [
      "crm-development",
      "web-development",
      "mobile-app-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Customer submits a vehicle or service enquiry -> Lead is assigned to an appropriate team -> Sales or service representative follows up -> Booking or next action is recorded in the system.",
    technologyOptions: [
      "React",
      "Laravel",
      "Tailwind CSS",
      "WhatsApp Business APIs",
      "CRM Infrastructure",
    ],
    securityConsiderations: [
      "Secure customer account access",
      "Controlled sales and service permissions",
      "Protection of customer contact information",
    ],
    verifiedCaseStudies: [
      "bhairaav-group-builders-developers",
    ],
    faqs: [
      {
        question:
          "Can dealership websites connect enquiries directly with CRM workflows?",
        answer:
          "Yes. Website forms, campaign landing pages, booking forms, and other approved enquiry channels can feed a centralized CRM for assignment, follow-up, reporting, and sales management.",
      },
    ],
  },

  {
    id: "ind-13",
    slug: "hospitality-tourism",
    name: "Hospitality & Tourism Technology",
    category: "Hospitality",
    overview:
      "Websites and digital systems for hotels, resorts, hospitality businesses, travel operators, event venues, and guest-service workflows.",
    challenges: [
      "High dependency on disconnected booking and enquiry channels",
      "Manual coordination between reservations, guest services, and events",
      "Need for visually rich but performant websites",
    ],
    opportunities: [
      "Direct booking and enquiry experiences",
      "Guest communication and digital service workflows",
      "Event, banquet, property, and accommodation enquiry management",
    ],
    relevantServices: [
      "web-development",
      "custom-software-development",
      "technical-seo",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Guest explores accommodation or service details -> Submits booking or enquiry -> Reservation or sales team receives the request -> Confirmation and follow-up are managed through the configured workflow.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "Payment APIs",
      "CDN Infrastructure",
    ],
    securityConsiderations: [
      "Secure guest information",
      "Protected booking and payment flows",
      "Role-based access for reservation and operations teams",
    ],
    verifiedCaseStudies: [
      "damian-corporate",
    ],
    faqs: [
      {
        question:
          "Can hospitality websites combine strong visual design with technical SEO and performance?",
        answer:
          "Yes. A hospitality website can use optimized images, responsive layouts, structured content, technical SEO, caching, and efficient asset delivery while maintaining a visually rich presentation.",
      },
    ],
  },

  {
    id: "ind-14",
    slug: "travel-booking",
    name: "Travel & Booking Platforms",
    category: "Hospitality",
    overview:
      "Custom travel, booking, itinerary, enquiry, corporate travel, and package management software for travel businesses and service providers.",
    challenges: [
      "Complex itinerary, package, and pricing workflows",
      "Multiple booking sources and external integration dependencies",
      "Manual coordination of confirmations, documents, and customer communication",
    ],
    opportunities: [
      "Digital itinerary builders and quotation systems",
      "Integrated booking, payment, and voucher workflows",
      "Corporate travel approvals and customer self-service",
    ],
    relevantServices: [
      "custom-software-development",
      "api-development",
      "ecommerce-portals",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Customer selects destination and travel requirements -> System builds or requests an itinerary -> Price and availability are reviewed -> Payment or approval is completed -> Booking documents and customer communication are generated.",
    technologyOptions: [
      "React",
      "Laravel",
      "Redis",
      "PostgreSQL",
      "Third-Party Travel APIs",
    ],
    securityConsiderations: [
      "Secure customer identity and booking information",
      "Controlled access to financial records",
      "Secure external API integrations",
    ],
    verifiedCaseStudies: [
      "damian-corporate",
    ],
    faqs: [
      {
        question:
          "Can a travel platform integrate multiple external booking or service APIs?",
        answer:
          "Yes. Where third-party providers expose suitable APIs, a central platform can aggregate selected data and manage the resulting booking, pricing, confirmation, and customer workflows.",
      },
    ],
  },

  {
    id: "ind-15",
    slug: "energy-utilities",
    name: "Energy, Power & Renewable Technology",
    category: "Energy",
    overview:
      "Digital software for renewable energy companies, utility operations, field teams, customer services, project workflows, and energy-related business applications.",
    challenges: [
      "Field teams managing inspections and documentation manually",
      "Complex project, customer, asset, and approval workflows",
      "Disconnected data across field operations and office teams",
    ],
    opportunities: [
      "Digital field inspection and survey applications",
      "Customer enquiry and quotation workflows",
      "Project, asset, documentation, and approval management",
    ],
    relevantServices: [
      "custom-software-development",
      "web-development",
      "mobile-app-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Customer or field team initiates a project request -> Site or technical information is collected -> Required assessment is completed -> Commercial or technical workflow continues -> Project status is tracked digitally.",
    technologyOptions: [
      "React",
      "Laravel",
      "MySQL / PostgreSQL",
      "GIS / Mapping APIs",
      "Mobile Applications",
    ],
    securityConsiderations: [
      "Controlled access to customer and project data",
      "Secure field applications",
      "Protection of operational and infrastructure information",
    ],
    verifiedCaseStudies: [
      "shiv-shakkti-process-equipment",
    ],
    faqs: [
      {
        question:
          "Can energy companies use mobile applications for field inspections and reporting?",
        answer:
          "Yes. Mobile applications can capture forms, photographs, GPS information, site observations, measurements, documents, and workflow approvals and synchronize those records with the central platform.",
      },
    ],
  },

  {
    id: "ind-16",
    slug: "telecommunications-isp",
    name: "Telecommunications & ISP Technology",
    category: "Technology & Telecom",
    overview:
      "Software for ISPs and telecom businesses covering subscriber services, support workflows, customer portals, billing integration, field operations, and network-related business processes.",
    challenges: [
      "Large customer and support volumes",
      "Manual customer onboarding, service requests, and payment workflows",
      "Need to connect customer-facing applications with existing network or billing systems",
    ],
    opportunities: [
      "Customer self-service portals",
      "Field technician and support workflows",
      "Billing, payment, notification, and service integrations",
    ],
    relevantServices: [
      "custom-software-development",
      "mobile-app-development",
      "api-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Customer submits a service request -> Support workflow creates and assigns the task -> Field or technical team processes the request -> Resolution is recorded -> Customer receives an updated status.",
    technologyOptions: [
      "Laravel",
      "React",
      "REST APIs",
      "PostgreSQL / MySQL",
      "Network System Integrations",
    ],
    securityConsiderations: [
      "Subscriber data protection",
      "Strong administrative access controls",
      "Secure integration with billing and network systems",
    ],
    verifiedCaseStudies: [
      "jett4-data-center-construction",
    ],
    faqs: [
      {
        question:
          "Can an ISP customer portal connect with billing or network systems?",
        answer:
          "Yes. Depending on the available vendor APIs and access methods, the portal can connect customer records, service status, billing information, payments, support workflows, and other approved data.",
      },
    ],
  },

  {
    id: "ind-17",
    slug: "professional-services",
    name: "Professional Services & Consulting",
    category: "Professional Services",
    overview:
      "Digital platforms for consulting firms, legal practices, accounting firms, agencies, architecture companies, and professional service organizations.",
    challenges: [
      "Document-heavy workflows and client information spread across multiple tools",
      "Difficulty tracking deadlines, assignments, approvals, and billable activities",
      "Need for strong confidentiality and controlled access",
    ],
    opportunities: [
      "Secure client portals and document management",
      "Workflow, task, case, project, and deadline automation",
      "CRM, billing, enquiry, and reporting systems",
    ],
    relevantServices: [
      "web-development",
      "custom-software-development",
      "cybersecurity-application-security",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Client submits a requirement -> Professional team creates the internal task or matter -> Documents and updates are managed through controlled access -> Deliverables and follow-ups are tracked digitally.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "PostgreSQL",
      "Secure File Storage",
    ],
    securityConsiderations: [
      "Restricted client-document access",
      "Role-based internal permissions",
      "Private content and controlled sharing",
    ],
    verifiedCaseStudies: [
      "damian-corporate",
    ],
    faqs: [
      {
        question:
          "Can professional service firms have secure client portals?",
        answer:
          "Yes. Client portals can include role-based access, document sharing, task visibility, enquiry workflows, approvals, notifications, and private content that is not intended for public access.",
      },
    ],
  },

  {
    id: "ind-18",
    slug: "media-entertainment",
    name: "Media, Publishing & Digital Content",
    category: "Media",
    overview:
      "Digital publishing websites, editorial platforms, content management systems, media catalogues, membership platforms, and performance-focused content experiences.",
    challenges: [
      "Large content volumes and complex publishing workflows",
      "Traffic fluctuations around breaking news or high-interest content",
      "Need for fast, mobile-friendly, crawlable content experiences",
    ],
    opportunities: [
      "Headless or API-driven publishing architectures",
      "Structured content and technical SEO",
      "Scalable content delivery and editorial workflows",
    ],
    relevantServices: [
      "web-development",
      "react-development",
      "technical-seo",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Editor creates content -> Content is reviewed and approved -> Article or media item is published -> Cached or optimized content is distributed to visitors -> Analytics are collected for future decisions.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel APIs",
      "CDN Infrastructure",
      "Search / Content Systems",
    ],
    securityConsiderations: [
      "Editorial role permissions",
      "Administrative account protection",
      "Content and media access controls",
    ],
    verifiedCaseStudies: [
      "panvel-municipal-corporation-main-portal",
    ],
    faqs: [
      {
        question:
          "Can digital publishing websites be optimized for search engines and large content libraries?",
        answer:
          "Yes. The platform can use structured content, semantic page architecture, internal linking, metadata, XML sitemaps, optimized media, caching, and performance-focused frontend delivery.",
      },
    ],
  },

  {
    id: "ind-19",
    slug: "it-ites-services",
    name: "IT & ITES Companies",
    category: "Technology & Telecom",
    overview:
      "Corporate websites, client portals, service platforms, project dashboards, CRM systems, and software solutions for IT and IT-enabled service organizations.",
    challenges: [
      "Generic websites that fail to communicate technical expertise",
      "Distributed teams and projects requiring better visibility",
      "Need to present services, case studies, capabilities, and technical information clearly",
    ],
    opportunities: [
      "Authority-focused corporate websites",
      "Client portals and project collaboration platforms",
      "CRM, project workflows, lead capture, and internal automation",
    ],
    relevantServices: [
      "web-development",
      "react-development",
      "custom-software-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Prospective client explores service and case-study pages -> Submits an enquiry -> Sales or technical team evaluates the requirement -> Discovery and proposal workflows are managed through the internal platform.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Laravel / Node.js",
    ],
    securityConsiderations: [
      "Confidential client information",
      "Role-based access to project data",
      "Secure document and staging environments",
    ],
    verifiedCaseStudies: [
      "jett4-data-center-construction",
      "damian-corporate",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA build an IT company website with technical case studies and lead-generation workflows?",
        answer:
          "Yes. IT company websites can include service pages, solution pages, case studies, technology information, industry pages, contact forms, enquiry routing, analytics, and technical SEO.",
      },
    ],
  },

  {
    id: "ind-20",
    slug: "startups-incubators",
    name: "Startups & Technology Ventures",
    category: "Innovation",
    overview:
      "MVP development, SaaS engineering, product prototypes, startup websites, investor-facing applications, and technology architecture support for new digital products.",
    challenges: [
      "Limited development resources and tight product-validation timelines",
      "Need to balance MVP scope with future scalability",
      "Unclear technical architecture during early product stages",
    ],
    opportunities: [
      "Rapid development of focused MVP products",
      "Scalable SaaS and business application foundations",
      "Technical documentation and architecture suitable for future product growth",
    ],
    relevantServices: [
      "custom-software-development",
      "saas-development",
      "react-development",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Founder or product team defines the business problem -> Product scope and user journeys are prioritized -> MVP is designed and developed -> Feedback is collected -> New product capabilities are added in subsequent phases.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    securityConsiderations: [
      "Protection of startup intellectual property",
      "Secure authentication and authorization",
      "Tenant and customer data isolation where required",
    ],
    verifiedCaseStudies: [
      "jett4-data-center-construction",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA help a startup build an MVP before full product development?",
        answer:
          "Yes. We can help define the initial scope, user journeys, architecture, core modules, integrations, and deployment requirements and then develop the MVP in prioritized milestones.",
      },
    ],
  },

  {
    id: "ind-21",
    slug: "smes-enterprises",
    name: "SMEs & Enterprise Organizations",
    category: "Corporate",
    overview:
      "Custom software, ERP, CRM, workflow automation, dashboards, integrations, internal portals, and modernization services for established businesses and growing enterprises.",
    challenges: [
      "Disconnected spreadsheets, SaaS tools, legacy applications, and departmental data",
      "Limited real-time visibility into operational performance",
      "Technology systems that require excessive manual processes or customization",
    ],
    opportunities: [
      "Centralized business software and management dashboards",
      "Custom workflow automation aligned with internal SOPs",
      "Modernization of legacy applications and integration of existing systems",
    ],
    relevantServices: [
      "custom-software-development",
      "erp-development",
      "legacy-modernization",
    ],
    relevantSolutions: [
      "business-process-workflow-automation",
    ],
    workflowExample:
      "Management identifies an operational bottleneck -> Current process and systems are assessed -> Digital workflow is designed -> Software modules and integrations are implemented -> Teams use reporting and automation to manage the new process.",
    technologyOptions: [
      "Laravel",
      "React",
      "PostgreSQL / MySQL",
      "Redis",
      "Docker",
    ],
    securityConsiderations: [
      "Role-based access to business data",
      "Audit trails for sensitive operational changes",
      "Secure integrations and protected administrative interfaces",
    ],
    verifiedCaseStudies: [
      "shiv-shakkti-process-equipment",
      "bhairaav-group-builders-developers",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA consolidate disconnected business workflows into one custom platform?",
        answer:
          "Yes. Where practical, multiple manual or disconnected processes can be mapped into a centralized platform combining workflows, dashboards, integrations, user permissions, documents, notifications, and reporting.",
      },
    ],
  },
];