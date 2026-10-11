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
      "Custom, secure, and scalable software applications built around your business workflows, operational requirements, integrations, and long-term growth.",
    overview:
      "ADYANTA Technologies delivers custom software development for businesses, enterprises, institutions, and public-sector organizations. We design web-based business applications, internal platforms, workflow systems, enterprise portals, SaaS products, and specialized digital solutions tailored to real operational requirements.",
    businessProblems: [
      "Off-the-shelf software that does not match specific business workflows",
      "Disconnected departments, spreadsheets, legacy applications, and duplicated data",
      "Recurring licensing costs with limited customization and integration flexibility",
    ],
    solution:
      "We architect tailored software platforms using modular application architectures, clearly defined APIs, secure authentication, role-based permissions, optimized relational databases, background processing, integrations, automated testing, and deployment practices aligned with project requirements.",
    features: [
      "Custom Enterprise Application Architecture",
      "Modular Monolith and Service-Oriented Architecture",
      "Role-Based Access Control and Audit Logging",
      "REST API Development and Integrations",
      "Automated Testing and CI/CD Workflows",
    ],
    benefits: [
      "Software aligned with actual business processes",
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
        title: "Business and Domain Discovery",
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
        desc: "Develop the application in structured milestones with code reviews, automated testing, API integration, and regular feature validation.",
      },
      {
        step: "04",
        title: "Security, QA, and Deployment",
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
          "Can ADYANTA build software specifically around our existing business workflows?",
        answer:
          "Yes. Applications can be designed around your departments, approval stages, data structures, user roles, integrations, reports, and operational processes rather than forcing your organization into a fixed software template.",
      },
      {
        question:
          "Can custom software integrate with our existing ERP, CRM, APIs, or databases?",
        answer:
          "Yes. Subject to available interfaces and security requirements, custom applications can integrate with approved APIs, databases, payment systems, communication providers, ERP platforms, CRM systems, and internal business tools.",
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
      "ADYANTA Technologies develops secure, maintainable backend systems using Laravel and modern PHP. Our approach emphasizes clean architecture, validation, authorization, database performance, APIs, queues, caching, integrations, automated testing, and long-term maintainability.",
    businessProblems: [
      "Difficult-to-maintain legacy PHP applications and tightly coupled code",
      "Slow database queries and inefficient data operations as usage grows",
      "Unreliable third-party integrations and background processing",
    ],
    solution:
      "We use structured Laravel patterns, including service layers, Form Requests, policies, queues, jobs, events, API resources, database optimization, automated tests, and secure configuration practices.",
    features: [
      "Modern Laravel Application Architecture",
      "Eloquent ORM and Database Optimization",
      "Redis Queues, Jobs, and Caching",
      "REST API Development",
      "Feature, Unit, and Integration Testing",
    ],
    benefits: [
      "Maintainable backend architecture for long-term development",
      "Improved application performance and operational visibility",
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
        title: "Database and Domain Design",
        desc: "Define entities, relationships, indexes, transactions, constraints, and data ownership before implementation.",
      },
      {
        step: "02",
        title: "Backend Architecture",
        desc: "Separate routing, validation, authorization, domain rules, services, jobs, events, and infrastructure concerns.",
      },
      {
        step: "03",
        title: "API, Queue, and Cache Engineering",
        desc: "Build reliable APIs and move intensive processing into background queues where appropriate while applying caching strategically.",
      },
      {
        step: "04",
        title: "Security and Performance Review",
        desc: "Review authorization, validation, database access, rate limiting, logging, query efficiency, and production configuration.",
      },
    ],
    useCases: [
      "Municipal registration and citizen service portals",
      "Fire NOC and regulatory workflow applications",
      "Industrial portals, ERP modules, and business APIs",
    ],
    deliverables: [
      "Production-ready Laravel application",
      "Database migrations and seeders",
      "API documentation and collections",
      "Deployment configuration",
    ],
    faqs: [
      {
        question: "Why is Laravel suitable for enterprise web applications?",
        answer:
          "Laravel provides a mature ecosystem for routing, validation, authentication, authorization, database access, queues, caching, scheduled tasks, notifications, testing, and API development, making it suitable for many custom business applications.",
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
      "Modern PHP application development, legacy modernization, API engineering, automation workers, and performance-focused backend solutions.",
    overview:
      "ADYANTA Technologies develops and modernizes PHP applications using current engineering practices, strict typing where appropriate, reusable services, automated testing, secure database access, performance profiling, and standards-based development.",
    businessProblems: [
      "Legacy PHP applications running on unsupported versions or frameworks",
      "Unstructured backend code with limited automated test coverage",
      "Slow batch jobs, repeated database operations, and difficult maintenance",
    ],
    solution:
      "We build or modernize PHP systems using object-oriented architecture, dependency management, reusable components, database optimization, testing, background workers, secure coding practices, and deployment automation.",
    features: [
      "Modern Object-Oriented PHP",
      "Strict Typing and Static Analysis",
      "PSR-Oriented Development",
      "CLI and Background Automation",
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
        desc: "Profile expensive operations, optimize SQL and memory usage, and validate performance against expected workloads.",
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
      "ADYANTA Technologies builds modern React and TypeScript frontends for citizen services, enterprise dashboards, B2B applications, internal portals, SaaS platforms, and corporate websites. We focus on reusable components, accessibility, responsive layouts, maintainable state management, and efficient rendering.",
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
        title: "UI and Interaction Architecture",
        desc: "Define page hierarchy, reusable components, responsive behavior, form patterns, states, and interaction requirements.",
      },
      {
        step: "02",
        title: "Component System",
        desc: "Build reusable UI primitives and page-level components with consistent spacing, typography, states, and accessibility.",
      },
      {
        step: "03",
        title: "API and State Integration",
        desc: "Connect frontend components to backend APIs with validation, loading states, error handling, caching, and predictable state updates.",
      },
      {
        step: "04",
        title: "Performance and Accessibility QA",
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
        question: "Why use TypeScript for large React applications?",
        answer:
          "TypeScript can identify many interface, state, and data contract issues during development and improve maintainability as an application grows across multiple modules and developers.",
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
      "ADYANTA Technologies develops websites and web applications for businesses, institutions, manufacturers, real-estate companies, public-sector organizations, and professional service firms. Projects combine structured information architecture, responsive design, backend functionality, content management, technical SEO, and lead-generation workflows.",
    businessProblems: [
      "Generic templates that do not reflect an organization's products or expertise",
      "Poor website performance and mobile usability",
      "Websites that provide information but lack structured enquiry and conversion workflows",
    ],
    solution:
      "We build custom websites and web applications with semantic page structures, responsive UI, CMS integration, secure forms, optimized media delivery, structured data support, analytics readiness, and measurable enquiry pathways.",
    features: [
      "Custom Corporate Website Architecture",
      "Technical SEO and Structured Data Support",
      "Responsive and Accessible UI",
      "CMS and Content Management",
      "Lead Forms, WhatsApp, and CRM Integrations",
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
        desc: "Create a consistent visual system covering typography, spacing, cards, forms, calls to action, responsive behavior, and content hierarchy.",
      },
      {
        step: "03",
        title: "Full-Stack Development",
        desc: "Implement frontend interfaces, backend functionality, CMS controls, forms, APIs, integrations, and required business workflows.",
      },
      {
        step: "04",
        title: "SEO and Performance QA",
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
          "Yes. SEO considerations can be incorporated into information architecture, page hierarchy, semantic markup, internal links, metadata, structured data, performance, indexability, and content organization from the beginning.",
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
      "ADYANTA Technologies develops mobile applications for businesses, field teams, logistics operators, service organizations, institutions, and citizen-facing use cases. Our solutions can integrate with enterprise APIs, support local data storage, synchronize data in the background, deliver push notifications, and use device capabilities such as GPS and camera access.",
    businessProblems: [
      "Mobile applications that perform poorly on lower-end devices or unreliable networks",
      "Loss of field data when internet connectivity becomes unavailable",
      "Separate development and maintenance overhead across Android and iOS codebases",
      "Limited integration between mobile workflows and existing enterprise systems",
    ],
    solution:
      "We design mobile experiences around real business workflows, combining API-connected applications, local persistence where required, background synchronization, secure authentication, permission management, offline states, and device integrations. The architecture is selected according to performance, security, maintainability, and deployment requirements.",
    features: [
      "Offline-Capable Application Workflows",
      "GPS, Camera & Device Integration",
      "API-Based Data Synchronization",
      "Push Notifications",
      "Secure Authentication & Access Control",
      "Responsive Mobile User Interfaces",
      "Android & iOS Deployment Support",
    ],
    benefits: [
      "Improved field productivity and data collection",
      "More reliable workflows in areas with inconsistent connectivity",
      "Centralized synchronization with existing enterprise systems",
      "A consistent mobile experience across supported devices",
      "Reduced manual reporting and duplicate data entry",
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
        desc: "Define mobile tasks, user roles, offline states, device capabilities, notifications, security requirements, and API dependencies.",
      },
      {
        step: "02",
        title: "Local Data & Sync Design",
        desc: "Design local storage, synchronization rules, validation, conflict handling, retry behavior, and data recovery workflows.",
      },
      {
        step: "03",
        title: "Mobile Application Development",
        desc: "Build application screens, integrate backend APIs, implement authentication, and connect the device capabilities required by the business.",
      },
      {
        step: "04",
        title: "Device QA & Release",
        desc: "Test supported devices, screen sizes, connectivity states, permissions, application flows, performance, and store-release requirements.",
      },
    ],
    useCases: [
      "Field inspection and survey applications",
      "Logistics driver dispatch and proof-of-delivery apps",
      "Citizen reporting and public service applications",
      "Field sales and service management tools",
      "Workforce attendance and on-site data collection",
    ],
    deliverables: [
      "Android and/or iOS application build",
      "Mobile UI and application source code",
      "Backend API integration",
      "Application configuration and environment documentation",
      "Testing and release support",
    ],
    faqs: [
      {
        question:
          "Can a business mobile application continue working when internet connectivity is unavailable?",
        answer:
          "Yes. For suitable workflows, an offline-capable architecture can store selected data locally and synchronize approved changes with the backend after connectivity is restored. The exact behavior depends on data sensitivity, conflict rules, and business requirements.",
      },
      {
        question:
          "Can the same application support both Android and iOS?",
        answer:
          "Yes. Cross-platform technologies such as React Native can support both platforms from a shared codebase where appropriate. Platform-specific integrations and release requirements are handled as needed.",
      },
      {
        question:
          "Can a mobile app connect to our existing ERP, CRM, or business software?",
        answer:
          "Yes. Applications can integrate with existing systems through available APIs and approved authentication mechanisms. Integration feasibility depends on the capabilities and access provided by the existing system.",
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
      "ADYANTA Technologies develops ERP systems tailored to manufacturing, distribution, service organizations, and enterprise workflows. Rather than forcing a business into a rigid process, a custom ERP can be structured around departments, approval hierarchies, inventory rules, procurement, production, finance, reporting, and integrations with existing business systems.",
    businessProblems: [
      "Multiple spreadsheets and disconnected departmental systems",
      "Limited visibility into inventory, purchasing, production, and daily operations",
      "Standard ERP software that requires extensive customization to fit business processes",
      "Manual approvals, duplicate records, and inconsistent operational reporting",
    ],
    solution:
      "We build modular ERP platforms with role-based access, structured master data, transaction records, approval workflows, inventory movement tracking, reporting, document generation, notifications, and integrations. Modules can be prioritized according to business needs and delivered in manageable implementation phases.",
    features: [
      "Inventory & Warehouse Management",
      "Purchase & Vendor Management",
      "Production & Workflow Modules",
      "Sales & Order Management",
      "Role-Based Approvals",
      "Business MIS & Reporting",
      "Audit Trails & Document Generation",
    ],
    benefits: [
      "Centralized business data and operational visibility",
      "Better consistency across departments",
      "ERP workflows aligned with actual organizational processes",
      "Improved traceability of transactions and approvals",
      "More structured management reporting and decision-making",
    ],
    technologies: [
      "Laravel",
      "React",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "PDF Reporting",
      "REST APIs",
    ],
    process: [
      {
        step: "01",
        title: "Process & Department Mapping",
        desc: "Map purchasing, stores, production, sales, finance, approvals, user roles, reports, and dependencies between departments.",
      },
      {
        step: "02",
        title: "ERP Data Architecture",
        desc: "Design master data, transactional records, inventory movements, permission models, validation rules, and audit structures.",
      },
      {
        step: "03",
        title: "Module-Based Development",
        desc: "Deliver prioritized ERP modules in milestones, integrating business rules, approval workflows, reports, and required external systems.",
      },
      {
        step: "04",
        title: "Migration, Training & Rollout",
        desc: "Validate historical data, configure user roles, test business scenarios, train users, and release the system in controlled stages.",
      },
    ],
    useCases: [
      "Manufacturing ERP and inventory management",
      "Procurement and vendor management systems",
      "Production planning and operational tracking",
      "Multi-branch business operations platforms",
      "Integrated sales, stores, and finance workflows",
    ],
    deliverables: [
      "Custom ERP web application",
      "Configured modules, roles, and permissions",
      "Data import and migration utilities where required",
      "Business reports and document templates",
      "ERP administration and user documentation",
    ],
    faqs: [
      {
        question:
          "Can a custom ERP be designed around our company's existing SOPs?",
        answer:
          "Yes. The system can be designed around approved SOPs, approval matrices, inventory rules, departments, reports, documents, and operational requirements instead of forcing the organization to adopt unrelated workflows.",
      },
      {
        question:
          "Can an ERP integrate with our existing accounting or inventory software?",
        answer:
          "Integration is possible when the existing software provides suitable APIs, supported data exchange methods, or other approved integration mechanisms. The integration scope depends on the systems involved.",
      },
      {
        question:
          "Can we implement ERP modules in phases?",
        answer:
          "Yes. A phased implementation can prioritize critical modules first, followed by additional workflows and integrations. Dependencies, data consistency, and rollout planning should be considered during architecture and project planning.",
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
      "ADYANTA Technologies develops CRM applications for B2B companies, real-estate businesses, service organizations, manufacturers, and enterprise sales teams. The platform can centralize enquiries from websites, landing pages, referrals, imports, and other approved lead sources while maintaining ownership, activity history, follow-up schedules, and pipeline visibility.",
    businessProblems: [
      "Customer enquiries scattered across email, spreadsheets, phone calls, and messaging platforms",
      "Limited visibility into lead ownership, response time, and follow-up status",
      "Inconsistent sales processes and weak lead-source attribution",
      "Difficulty measuring pipeline movement and team performance",
    ],
    solution:
      "We build centralized CRM systems with lead pipelines, assignment rules, activity history, reminders, follow-up workflows, quotation management, source tracking, dashboards, and approved communication integrations. Workflows can be configured around the organization's sales stages and qualification rules.",
    features: [
      "Lead & Opportunity Pipelines",
      "Lead Source & Campaign Attribution",
      "Follow-Up Reminders & Activity History",
      "Quotation & Proposal Workflows",
      "Lead Assignment & Ownership Rules",
      "Sales Performance Dashboards",
      "API & Communication Integrations",
    ],
    benefits: [
      "Centralized visibility into leads and opportunities",
      "More consistent follow-up and enquiry handling",
      "Better understanding of lead sources and sales activity",
      "Improved accountability across sales teams",
      "Reduced manual reporting and duplicate data entry",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Laravel",
      "Tailwind CSS",
      "WhatsApp Business APIs",
      "PostgreSQL",
      "MySQL",
    ],
    process: [
      {
        step: "01",
        title: "Sales Funnel Definition",
        desc: "Define lead stages, qualification rules, teams, assignment logic, follow-up states, and conversion milestones.",
      },
      {
        step: "02",
        title: "Lead Source Integration",
        desc: "Connect approved website forms, APIs, landing pages, data imports, and supported communication sources to a central lead workflow.",
      },
      {
        step: "03",
        title: "Automation Setup",
        desc: "Configure notifications, reminders, assignment rules, status transitions, task generation, and workflow escalations.",
      },
      {
        step: "04",
        title: "Reporting & Dashboarding",
        desc: "Create dashboards for lead volume, pipeline stages, response activity, source attribution, conversion trends, and team performance.",
      },
    ],
    useCases: [
      "Industrial RFQ and sales enquiry management",
      "Real-estate lead and site-visit management",
      "Corporate service sales pipeline automation",
      "B2B customer relationship management",
      "Marketing campaign and enquiry-source tracking",
    ],
    deliverables: [
      "Custom CRM application",
      "Lead import and export utilities where required",
      "API and webhook integrations",
      "Configured sales stages and workflows",
      "CRM administration and user documentation",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA integrate website enquiries and approved WhatsApp Business workflows into a CRM?",
        answer:
          "Yes. Depending on the available APIs, account configuration, and platform permissions, website forms and approved WhatsApp Business integrations can be connected to the CRM for centralized enquiry management.",
      },
      {
        question:
          "Can the CRM assign leads automatically to sales representatives?",
        answer:
          "Yes. Lead assignment can follow configured rules such as territory, product category, team, workload, or other business criteria. The final rules depend on the organization's sales process.",
      },
      {
        question:
          "Can a CRM generate quotations and sales reports?",
        answer:
          "Yes. A custom CRM can support quotation workflows and reports covering lead sources, pipeline stages, follow-up activity, and conversion metrics based on the available data.",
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
      "ADYANTA Technologies builds HRMS and workforce management platforms for corporate offices, manufacturing environments, service organizations, and distributed teams. Solutions can manage employee records, attendance, leave, shift rules, payroll inputs, documents, approvals, notifications, and employee self-service according to organizational policies.",
    businessProblems: [
      "Manual attendance tracking and leave management",
      "Time-consuming payroll preparation and employee document administration",
      "Disconnected employee records across departments or branches",
      "Limited visibility into shifts, workforce availability, and approval status",
    ],
    solution:
      "We develop configurable HRMS applications with employee profiles, attendance integrations, leave workflows, shift management, payroll inputs, document repositories, approval chains, notifications, and reporting. Rules and access permissions are designed around the organization's HR policies and operational requirements.",
    features: [
      "Employee Lifecycle Management",
      "Attendance & Shift Management",
      "Leave & Approval Workflows",
      "Payroll Input Management",
      "Employee Self-Service Portal",
      "Employee Document Management",
      "HR Reports & Workforce Dashboards",
    ],
    benefits: [
      "Centralized employee and workforce records",
      "Reduced manual administrative work",
      "Improved visibility into attendance, leave, and shifts",
      "More consistent HR approval workflows",
      "Better access to workforce reports and employee information",
    ],
    technologies: [
      "Laravel",
      "React",
      "MySQL",
      "PostgreSQL",
      "Biometric Device APIs",
      "PDF Generation",
      "REST APIs",
    ],
    process: [
      {
        step: "01",
        title: "HR Policy Mapping",
        desc: "Map employee structures, attendance rules, leave policies, shifts, approval chains, payroll inputs, and reporting requirements.",
      },
      {
        step: "02",
        title: "Employee & Attendance Setup",
        desc: "Configure employee records, departments, branches, shifts, attendance sources, permissions, and self-service access.",
      },
      {
        step: "03",
        title: "HR Workflow Development",
        desc: "Build leave requests, attendance corrections, approvals, employee document management, notifications, and payroll-related workflows.",
      },
      {
        step: "04",
        title: "Validation & Rollout",
        desc: "Test attendance rules, permissions, reports, employee access, device integrations, and administrative workflows before deployment.",
      },
    ],
    useCases: [
      "Manufacturing workforce attendance systems",
      "Corporate HR and employee self-service portals",
      "Multi-branch workforce management",
      "Shift-based employee scheduling",
      "Attendance and leave approval automation",
    ],
    deliverables: [
      "Custom HRMS application",
      "Employee and workforce management modules",
      "Attendance and device integration layer where required",
      "Role and permission configuration",
      "HR administration and user documentation",
    ],
    faqs: [
      {
        question:
          "Can HRMS software support custom attendance, shift, and overtime rules?",
        answer:
          "Yes. Attendance and shift logic can be designed around approved working patterns, grace periods, leave policies, overtime rules, and operational requirements. Final behavior should be validated against the organization's applicable policies and regulations.",
      },
      {
        question:
          "Can an HRMS integrate with biometric attendance devices?",
        answer:
          "Integration may be possible when the device or its management software supports a compatible API, SDK, database interface, or approved data export method. Compatibility needs to be assessed for the specific device.",
      },
      {
        question:
          "Does HRMS software have to calculate payroll?",
        answer:
          "Not necessarily. A solution can manage employee data and payroll inputs, or include broader payroll workflows if they are part of the agreed scope. Statutory calculations and compliance requirements should be validated for the relevant jurisdiction.",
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
      "ADYANTA Technologies develops SaaS platforms from product discovery and architecture through application development, tenant management, billing integrations, administration, analytics, deployment, and ongoing optimization. Each solution is planned around product requirements, tenant isolation, subscription logic, operational visibility, and future expansion.",
    businessProblems: [
      "Poor tenant isolation in early-stage SaaS architecture",
      "Complex subscription, plan, entitlement, and usage management",
      "Infrastructure architecture that becomes difficult to operate as customer numbers grow",
      "Limited visibility into platform usage, errors, and customer activity",
    ],
    solution:
      "We design SaaS applications around a suitable multi-tenant model, access controls, subscription workflows, feature entitlements, customer onboarding, usage tracking, APIs, observability, backups, and deployment patterns. Architecture decisions are based on expected workload, data isolation requirements, operational capacity, and growth plans.",
    features: [
      "Multi-Tenant Application Architecture",
      "Subscription & Plan Management",
      "Feature Entitlement & Permission Controls",
      "Customer Self-Service Administration",
      "Usage & Platform Reporting",
      "API Integration & Webhooks",
      "Operational Monitoring & Backup Planning",
    ],
    benefits: [
      "A maintainable architecture for growing customer volumes",
      "Clear separation of customer data and permissions",
      "Flexible product plans and feature expansion",
      "Improved visibility into platform usage and operations",
      "A foundation for ongoing product development",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Laravel",
      "Node.js",
      "PostgreSQL",
      "Stripe",
      "Razorpay",
      "Cloud Infrastructure",
    ],
    process: [
      {
        step: "01",
        title: "Product & Tenancy Architecture",
        desc: "Define user roles, tenant boundaries, data isolation strategy, product modules, expected workloads, and system architecture.",
      },
      {
        step: "02",
        title: "Plans & Entitlements",
        desc: "Design subscription tiers, feature access, usage limits, billing states, customer onboarding, and administrative controls.",
      },
      {
        step: "03",
        title: "Core Product Development",
        desc: "Develop customer-facing workflows, tenant administration, APIs, integrations, reporting, access controls, and automated tests.",
      },
      {
        step: "04",
        title: "Launch & Operational Monitoring",
        desc: "Prepare deployment, observability, backup and recovery procedures, application metrics, error monitoring, and support workflows.",
      },
    ],
    useCases: [
      "B2B SaaS business platforms",
      "Workflow and operations management SaaS",
      "Customer portals and subscription-based applications",
      "Industry-specific software products",
      "Multi-tenant reporting and management platforms",
    ],
    deliverables: [
      "Production-ready SaaS application within the agreed scope",
      "Tenant and administrative management",
      "Subscription integration support where required",
      "API and integration documentation",
      "Technical architecture and deployment documentation",
    ],
    faqs: [
      {
        question:
          "How can SaaS applications keep customer data separated?",
        answer:
          "The architecture can use tenant identification, authorization checks, tenant-scoped queries, and isolated schemas or databases where appropriate. Consistent access controls and security testing are essential to help prevent cross-tenant data access.",
      },
      {
        question:
          "Can a SaaS platform support recurring subscriptions and different pricing plans?",
        answer:
          "Yes. A platform can integrate with a suitable payment provider and implement plan management, subscription states, feature entitlements, and usage limits. Payment methods and recurring billing capabilities depend on the provider and account configuration.",
      },
      {
        question:
          "Can we launch a basic SaaS product and add features later?",
        answer:
          "Yes. A phased product roadmap can prioritize the core use case first and add modules, integrations, analytics, and plan options over time while accounting for architectural dependencies.",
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
      "ADYANTA Technologies develops practical AI and machine learning solutions for organizations seeking to automate selected business processes using structured data, computer vision, document processing, intelligent classification, and predictive analytics. Our focus is on integrating AI into real operational workflows with measurable objectives, suitable evaluation methods, and controlled deployment.",
    businessProblems: [
      "Large volumes of manual document processing and data extraction",
      "Difficulty identifying patterns, anomalies, or classification signals at scale",
      "Operational teams spending excessive time on repetitive analysis",
      "Limited ability to turn existing business data into actionable insights",
    ],
    solution:
      "We design AI pipelines using appropriate models, data-processing components, and application services for OCR, document extraction, classification, forecasting, anomaly detection, and other approved use cases. Solutions are evaluated against business-specific accuracy, reliability, latency, and privacy requirements.",
    features: [
      "Document OCR & Data Extraction",
      "Classification & Categorization",
      "Anomaly Detection",
      "Predictive Model Integration",
      "Computer Vision Integration",
      "Private or Controlled AI Inference Options",
      "Model Evaluation & Monitoring",
    ],
    benefits: [
      "Automation of repetitive data-processing tasks",
      "Faster analysis of large document and operational datasets",
      "AI capabilities integrated directly into existing business workflows",
      "More consistent processing of suitable repetitive tasks",
      "Better visibility into model performance and limitations",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PyTorch",
      "Scikit-learn",
      "OCR Technologies",
      "Docker",
      "Redis",
    ],
    process: [
      {
        step: "01",
        title: "Data & Use-Case Assessment",
        desc: "Identify the business process, available data, expected outcome, data quality constraints, privacy requirements, and measurable success criteria.",
      },
      {
        step: "02",
        title: "Model & Pipeline Design",
        desc: "Select suitable algorithms, preprocessing methods, evaluation datasets, validation strategies, and infrastructure requirements.",
      },
      {
        step: "03",
        title: "Model Service Development",
        desc: "Expose approved AI capabilities through secure application services, APIs, batch processing, or existing business workflow integrations.",
      },
      {
        step: "04",
        title: "Evaluation & Integration",
        desc: "Test output quality, review failure cases, connect the service to the business application, and document operational usage and limitations.",
      },
    ],
    useCases: [
      "Automated document and invoice data extraction",
      "Business data classification and anomaly detection",
      "Demand forecasting and operational prediction",
      "Industrial image and quality inspection",
      "Enterprise data processing and decision-support workflows",
    ],
    deliverables: [
      "AI or ML service implementation",
      "Model training or inference integration where required",
      "Evaluation and testing documentation",
      "Application and API integration layer",
      "Deployment and operational documentation",
    ],
    faqs: [
      {
        question:
          "Can AI be deployed without sending sensitive business data to a public AI service?",
        answer:
          "Depending on the use case and infrastructure, AI processing can run in private or controlled environments using suitable self-hosted models or secured inference services. Data access, retention, logging, and deployment requirements should be evaluated during solution design.",
      },
      {
        question:
          "Can AI models be integrated with existing business software?",
        answer:
          "Yes. AI capabilities can be exposed through APIs, background jobs, or application integrations, provided the existing systems support an appropriate integration method.",
      },
      {
        question:
          "Can AI deliver completely accurate results?",
        answer:
          "No AI model can be assumed to be completely accurate. Results depend on data quality, the selected model, and the use case. Evaluation, exception handling, monitoring, and human review should be included where the consequences of an incorrect result are significant.",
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
      "ADYANTA Technologies builds business-focused AI chatbots and virtual assistants using curated knowledge bases, retrieval-based approaches, response guardrails, lead capture workflows, and approved human handoff channels. The objective is to make useful information available while reducing unsupported answers and providing a clear route to human assistance when needed.",
    businessProblems: [
      "Website visitors needing answers outside office hours",
      "Support teams repeatedly answering common product or service questions",
      "Uncontrolled chatbot responses that may provide incorrect business information",
      "Missed sales enquiries and inconsistent lead qualification",
    ],
    solution:
      "We combine structured business knowledge, retrieval mechanisms, response guardrails, conversation flows, lead capture, and human escalation to create practical enterprise chatbot experiences. The solution can be integrated into websites and approved business communication channels.",
    features: [
      "Grounded Knowledge Base Retrieval",
      "Response Guardrails & Fallback Handling",
      "Lead Capture Within Conversations",
      "Human Handoff Workflows",
      "Multilingual Conversation Support",
      "Conversation History & Analytics",
      "CRM and Business API Integration",
    ],
    benefits: [
      "Faster answers to repetitive customer questions",
      "Better capture of high-intent enquiries",
      "Clearer escalation from automated support to human teams",
      "More consistent responses based on approved business information",
      "Reduced repetitive workload for customer support teams",
    ],
    technologies: [
      "React Chat Widget",
      "Vector Search / Embeddings",
      "FastAPI",
      "Node.js",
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
        title: "Chatbot Development & Integration",
        desc: "Build and theme the chatbot widget for desktop and mobile while connecting approved APIs and knowledge services.",
      },
      {
        step: "04",
        title: "Lead Capture & Human Handoff",
        desc: "Connect conversation intent to lead capture, CRM workflows, contact forms, WhatsApp, or another approved human support channel.",
      },
    ],
    useCases: [
      "Corporate website information assistants",
      "Industrial product and RFQ qualification chatbots",
      "Customer support and service guidance assistants",
      "Lead qualification for sales teams",
      "Internal knowledge assistants for employees",
    ],
    deliverables: [
      "Embeddable chatbot interface",
      "Knowledge-base integration",
      "Conversation and transcript infrastructure where required",
      "CRM or human-handoff integration",
      "Chatbot configuration and usage documentation",
    ],
    faqs: [
      {
        question:
          "How can an enterprise chatbot reduce unsupported answers?",
        answer:
          "The chatbot can prioritize approved knowledge, use retrieval-based responses, define explicit fallback behavior, and escalate questions that require a human response or information outside the supported knowledge base. Testing and ongoing knowledge maintenance remain important.",
      },
      {
        question:
          "Can an AI chatbot capture leads on our website?",
        answer:
          "Yes. A chatbot can collect approved enquiry details, ask qualification questions, and send submissions to a CRM or designated team, subject to privacy requirements and the agreed integration scope.",
      },
      {
        question:
          "Can the chatbot support multiple languages?",
        answer:
          "Multilingual support can be implemented depending on the selected model, language coverage, knowledge-base quality, and testing requirements for each supported language.",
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
      "ADYANTA Technologies builds workflow automation systems that connect departments, applications, notifications, documents, approval rules, and operational data into structured digital processes. These solutions can replace repetitive manual coordination with traceable workflows while preserving business rules, exception handling, and administrative oversight.",
    businessProblems: [
      "Employees repeating the same data-entry and approval tasks",
      "Business processes dependent on email chains and spreadsheets",
      "Limited visibility into pending approvals and operational bottlenecks",
      "Information being re-entered manually across multiple applications",
    ],
    solution:
      "We design event-driven and rule-based workflows with configurable states, approvals, retries, escalation logic, notifications, audit trails, document generation, and integration support. Automation is planned around existing business rules, system capabilities, and operational exception scenarios.",
    features: [
      "Approval & State-Based Workflows",
      "Webhook and Event Triggers",
      "Automated Document Generation",
      "Notification & Escalation Rules",
      "Audit Trails & Process Logs",
      "Scheduled and Background Jobs",
      "Cross-System Data Synchronization",
    ],
    benefits: [
      "Less repetitive administrative work",
      "Better visibility into operational status",
      "More consistent execution of repeatable processes",
      "Improved traceability of approvals and process changes",
      "Reduced manual data transfer between connected systems",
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
        desc: "Identify manual steps, dependencies, approvals, inputs, outputs, exceptions, ownership, and timing requirements.",
      },
      {
        step: "02",
        title: "Workflow Modeling",
        desc: "Translate the business process into states, conditions, assignments, notifications, approvals, and escalation rules.",
      },
      {
        step: "03",
        title: "Automation Development",
        desc: "Build reliable workers, integrations, document generation, notifications, validation, and activity logging.",
      },
      {
        step: "04",
        title: "Exception Handling & Monitoring",
        desc: "Add retries, failure handling, administrator alerts, logs, and verification tools for operational reliability.",
      },
    ],
    useCases: [
      "Departmental approval and clearance workflows",
      "ERP and CRM process automation",
      "Document, notification, and reporting automation",
      "Employee onboarding and internal request workflows",
      "Cross-system data synchronization",
    ],
    deliverables: [
      "Workflow automation services",
      "Integration and webhook configuration",
      "Approval and notification rules",
      "Operational monitoring and error handling",
      "Workflow and administration documentation",
    ],
    faqs: [
      {
        question:
          "Can workflow automation connect more than one business application?",
        answer:
          "Yes. Where APIs, supported database interfaces, or approved integration methods are available, workflows can connect systems and pass validated information between them.",
      },
      {
        question:
          "Can an automated workflow include human approvals?",
        answer:
          "Yes. Workflows can pause for authorized review, record decisions, notify responsible users, and continue after approval or rejection according to configured business rules.",
      },
      {
        question:
          "What happens when an automated task fails?",
        answer:
          "Failure handling can include controlled retries, error logs, administrator notifications, and manual recovery workflows. The appropriate strategy depends on the task and whether repeating an operation could create duplicate or unintended changes.",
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
      "Secure REST APIs and backend services for websites, mobile apps, enterprise systems, third-party integrations, and digital platforms.",
    overview:
      "ADYANTA Technologies develops structured APIs for web applications, mobile applications, internal systems, partners, and third-party integrations. API design covers authentication, validation, authorization, versioning, error handling, documentation, rate controls, logging, and performance considerations. Microservices are considered where independent deployment or scaling justifies the additional operational complexity.",
    businessProblems: [
      "Undocumented APIs that are difficult for development teams to consume",
      "Inconsistent endpoint behavior across web and mobile applications",
      "Weak authentication, validation, or traffic controls on public-facing APIs",
      "Tightly coupled backend components that are difficult to maintain",
    ],
    solution:
      "We build versioned REST APIs and service layers using clear request and response contracts, authentication, validation, authorization, rate controls, structured errors, logging, caching where appropriate, and automated testing. Service boundaries are designed according to actual application needs rather than adding unnecessary architectural complexity.",
    features: [
      "Versioned REST API Architecture",
      "OAuth / JWT / API Key Authentication",
      "Rate Limiting & Input Validation",
      "OpenAPI / Swagger Documentation",
      "Automated API Testing",
      "Webhook & Third-Party Integrations",
      "Logging & Performance Monitoring",
    ],
    benefits: [
      "Consistent integration between digital products",
      "Easier mobile, partner, and third-party integration",
      "Better maintainability of application services",
      "Improved visibility into API errors and performance",
      "Clearer contracts for internal and external developers",
    ],
    technologies: [
      "Laravel",
      "FastAPI",
      "Node.js",
      "Redis",
      "Swagger / OpenAPI",
      "Postman",
      "PostgreSQL / MySQL",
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
        desc: "Implement service logic, efficient queries, response serialization, logging, and controlled external integrations.",
      },
      {
        step: "04",
        title: "Documentation & Performance Testing",
        desc: "Validate API behavior, publish documentation, test common integration scenarios, and measure performance against project requirements.",
      },
    ],
    useCases: [
      "Mobile application backend APIs",
      "ERP, CRM, and payment integrations",
      "Partner and public-service APIs",
      "Third-party data synchronization",
      "Backend services for SaaS applications",
    ],
    deliverables: [
      "Production API services",
      "OpenAPI or Postman documentation",
      "API authentication and integration configuration",
      "Automated tests for critical endpoints",
      "API deployment and maintenance documentation",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA provide API documentation for external developers?",
        answer:
          "Yes. API projects can include OpenAPI or Postman documentation with request examples, authentication requirements, response structures, validation rules, and common integration scenarios.",
      },
      {
        question:
          "Can an API connect our website, mobile app, and ERP system?",
        answer:
          "Yes. APIs can provide a controlled integration layer between these systems, provided the systems expose suitable interfaces and the required access permissions are available.",
      },
      {
        question:
          "Does every application need a microservices architecture?",
        answer:
          "No. A modular monolith may be more suitable for many applications. Microservices are most useful when independent deployment, scaling, ownership, or isolation requirements justify their additional operational overhead.",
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
      "ADYANTA Technologies helps organizations deploy and maintain web applications, APIs, databases, and enterprise systems on cloud, dedicated, private, or on-premise infrastructure according to project requirements. Infrastructure planning considers performance, security, backup and recovery, observability, deployment practices, availability, and operational continuity.",
    businessProblems: [
      "Unreliable server environments and avoidable deployment failures",
      "Manual deployments that create inconsistent production states",
      "Insufficient backups, monitoring, or recovery procedures",
      "Infrastructure costs and resource usage that are difficult to track",
    ],
    solution:
      "We configure hardened Linux environments, containerized applications where appropriate, automated deployment pipelines, monitoring, backups, SSL, server access controls, and recovery procedures. Infrastructure choices are based on application requirements, expected workload, security needs, and the team's operational capabilities.",
    features: [
      "Cloud and Dedicated Server Deployment",
      "Docker-Based Application Hosting",
      "Automated CI/CD Deployment",
      "Backup & Recovery Configuration",
      "Infrastructure Monitoring & Alerting",
      "SSL and Server Security Hardening",
      "Capacity and Resource Monitoring",
    ],
    benefits: [
      "More predictable deployment and server operations",
      "Improved visibility into application and infrastructure health",
      "Better backup and recovery readiness",
      "Infrastructure aligned with application workload",
      "More structured server maintenance and operational procedures",
    ],
    technologies: [
      "AWS",
      "DigitalOcean",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "Linux",
      "PostgreSQL / MySQL",
    ],
    process: [
      {
        step: "01",
        title: "Infrastructure Assessment",
        desc: "Review application requirements, traffic patterns, database needs, storage, networking, security, budget, and hosting constraints.",
      },
      {
        step: "02",
        title: "Provisioning & Hardening",
        desc: "Configure servers, networking, firewall rules, SSL, SSH controls, application runtime, and required infrastructure services.",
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
      "Production database and application hosting",
      "Private and organization-controlled deployments",
    ],
    deliverables: [
      "Configured application infrastructure",
      "Deployment and CI/CD setup where required",
      "Backup and recovery procedures",
      "Monitoring and alert configuration",
      "Infrastructure documentation and operational runbooks",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA deploy applications on private or organization-controlled infrastructure?",
        answer:
          "Yes. Depending on the project, deployment can be prepared for dedicated servers, private cloud environments, on-premise infrastructure, approved data centers, or public cloud providers.",
      },
      {
        question:
          "Can existing applications be migrated to a cloud server?",
        answer:
          "Yes. Migration can include application files, databases, environment configuration, storage, DNS, SSL, and deployment procedures. The migration plan should account for compatibility, downtime, data validation, and rollback requirements.",
      },
      {
        question:
          "Are backups enough to guarantee disaster recovery?",
        answer:
          "No. Backups should be tested and combined with documented recovery procedures, suitable retention policies, access controls, and recovery objectives. Actual recovery capability depends on the architecture and testing frequency.",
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
      "ADYANTA Technologies implements practical CI/CD and DevOps workflows that connect source control, automated testing, builds, deployment steps, environment configuration, monitoring, and release management. The goal is to make software delivery more repeatable while preserving appropriate testing, approvals, and production safeguards.",
    businessProblems: [
      "Manual file uploads and error-prone server changes",
      "Production bugs caused by inconsistent testing or deployment procedures",
      "Slow release processes that make software updates difficult to manage",
      "Limited visibility into deployment failures and release history",
    ],
    solution:
      "We create automated pipelines for code validation, testing, application builds, deployments, migrations, environment configuration, and controlled rollback procedures. Pipeline complexity is tailored to the repository, hosting environment, team workflow, and release requirements.",
    features: [
      "Automated Build & Test Pipelines",
      "Environment-Based Deployments",
      "Deployment Automation",
      "Rollback & Failure Handling",
      "Release Monitoring & Notifications",
      "Secrets and Environment Configuration",
      "Deployment Approval Controls",
    ],
    benefits: [
      "More repeatable software releases",
      "Earlier detection of code and deployment issues",
      "Reduced dependence on manual production procedures",
      "Clearer release history and deployment feedback",
      "Better consistency between development and production environments",
    ],
    technologies: [
      "GitHub Actions",
      "Docker",
      "Shell / Bash",
      "Composer / NPM",
      "Linux",
      "Systemd",
      "Git",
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
      "Automated staging and production releases",
      "Build and test pipelines for development teams",
    ],
    deliverables: [
      "CI/CD workflow configuration",
      "Deployment and build scripts",
      "Release and rollback procedures",
      "Environment and secrets management configuration",
      "Pipeline documentation and maintenance guidance",
    ],
    faqs: [
      {
        question:
          "Can CI/CD workflows include automated testing before production deployment?",
        answer:
          "Yes. Pipelines can run linting, unit tests, integration tests, static analysis, build checks, and other project-specific validations before an approved release is deployed.",
      },
      {
        question:
          "Can deployments be triggered automatically after code is pushed?",
        answer:
          "Yes. Pipelines can run on configured repository events, branches, tags, or manual approvals. Production deployments should include safeguards appropriate to the application's risk and release process.",
      },
      {
        question:
          "Can a deployment be rolled back if something goes wrong?",
        answer:
          "Rollback procedures can be designed for supported application and infrastructure changes. Database migrations and irreversible data changes require additional planning because restoring application code alone may not safely reverse them.",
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
      "ADYANTA Technologies provides application security and cybersecurity engineering for web applications, APIs, enterprise platforms, portals, and infrastructure. Our services cover vulnerability assessment, secure authentication, authorization, input validation, file security, HTTP security headers, logging, infrastructure hardening, and practical remediation planning.",
    businessProblems: [
      "Security weaknesses in public-facing web applications and APIs",
      "Excessive permissions, weak authentication, and insufficient access controls",
      "Inadequate input validation, secure file handling, and session protection",
      "Limited security monitoring, patch management, and remediation visibility",
    ],
    solution:
      "We assess application and infrastructure attack surfaces and implement practical security controls covering authentication, authorization, input validation, secure storage, session protection, file uploads, API security, rate limiting, logging, and infrastructure hardening. Recommendations are prioritized according to risk, application architecture, and operational requirements.",
    features: [
      "OWASP-Oriented Application Security Review",
      "Authentication & Authorization Hardening",
      "Secure File Upload & Input Validation",
      "HTTP Security Headers & Rate Limiting",
      "API and Session Security Improvements",
      "Vulnerability Remediation & Retesting",
      "Security Logging & Hardening Recommendations",
    ],
    benefits: [
      "Reduced exposure to common application security weaknesses",
      "Stronger authentication, access control, and auditability",
      "Improved visibility into identified risks and remediation status",
      "Better security readiness for enterprise and institutional deployments",
      "A practical foundation for ongoing security maintenance",
    ],
    technologies: [
      "OWASP ZAP",
      "ModSecurity / WAF",
      "SSL/TLS",
      "Fail2ban",
      "Security Logging",
      "Linux Security Tools",
    ],
    process: [
      {
        step: "01",
        title: "Security Surface Review",
        desc: "Identify public endpoints, authentication flows, file uploads, APIs, administrative routes, dependencies, and infrastructure entry points.",
      },
      {
        step: "02",
        title: "Application Security Assessment",
        desc: "Review common weaknesses involving injection risks, access controls, input validation, file handling, session security, and exposed services.",
      },
      {
        step: "03",
        title: "Remediation & Hardening",
        desc: "Apply code, configuration, access-control, infrastructure, and monitoring improvements according to identified risks and agreed priorities.",
      },
      {
        step: "04",
        title: "Verification & Documentation",
        desc: "Retest relevant controls, document findings and remediation status, and provide recommendations for ongoing security maintenance.",
      },
    ],
    useCases: [
      "Enterprise web application security reviews",
      "Government and institutional portal hardening",
      "Secure API and administrative application development",
      "Authentication and authorization improvements",
      "Security remediation before independent assessments",
    ],
    deliverables: [
      "Security assessment findings and risk summary",
      "Agreed vulnerability remediation implementation",
      "Application security hardening checklist",
      "Verification and retesting documentation",
      "Security recommendations and maintenance guidance",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA help prepare an application for an independent security assessment?",
        answer:
          "Yes. We can review and remediate common application and infrastructure weaknesses and prepare technical documentation before an independent security or compliance assessment. Final compliance and certification depend on the applicable standard and the authorized assessor.",
      },
      {
        question:
          "Can you improve the security of an existing Laravel or React application?",
        answer:
          "Yes. Depending on the application's architecture, we can review authentication, authorization, API endpoints, input validation, dependencies, session handling, file uploads, security headers, and deployment configuration.",
      },
      {
        question:
          "Does an application security review guarantee that an application is completely secure?",
        answer:
          "No. Security reviews reduce identified risks but cannot guarantee the absence of every vulnerability. Security requirements, application changes, testing scope, and ongoing maintenance all influence the overall security posture.",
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
      "ADYANTA Technologies develops e-commerce and B2B commerce platforms for manufacturers, distributors, retailers, and service businesses. Solutions can support structured product catalogues, technical specification filters, customer accounts, quotation requests, online payments, order management, inventory integration, and business-specific pricing rules.",
    businessProblems: [
      "Standard storefronts that cannot accommodate complex B2B purchasing workflows",
      "Poor product discovery and technical product information architecture",
      "Disconnected catalogue, enquiry, payment, inventory, and order processes",
      "Limited control over customer-specific pricing and purchasing permissions",
    ],
    solution:
      "We develop commerce platforms with flexible product structures, category and attribute management, RFQ workflows, customer accounts, pricing rules, payment integrations, order processing, and business-specific administration. The architecture is tailored to the agreed B2B, B2C, or hybrid commerce model.",
    features: [
      "Technical Product Catalogues & Specification Filters",
      "B2B RFQ and Enquiry Workflows",
      "Customer Accounts & Pricing Management",
      "Shopping Cart & Checkout Workflows",
      "Payment Gateway Integration",
      "Order & Inventory System Integration",
      "Catalogue Administration & Sales Reporting",
    ],
    benefits: [
      "Improved digital product discovery and catalogue usability",
      "Centralized catalogue, enquiry, and order management",
      "Commerce workflows aligned with B2B or D2C requirements",
      "Better coordination between customers and internal sales teams",
      "A flexible foundation for future catalogue and integration growth",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Laravel",
      "Tailwind CSS",
      "PostgreSQL / MySQL",
      "Razorpay",
      "Redis",
    ],
    process: [
      {
        step: "01",
        title: "Catalogue & Product Architecture",
        desc: "Structure categories, products, variants, attributes, technical documents, pricing, and search and filter requirements.",
      },
      {
        step: "02",
        title: "Commerce Workflow Design",
        desc: "Define product enquiry, RFQ, customer account, checkout, payment, order, shipping, and notification workflows.",
      },
      {
        step: "03",
        title: "Payment & Business Integration",
        desc: "Connect approved payment providers, ERP or inventory systems, customer workflows, and order management where required.",
      },
      {
        step: "04",
        title: "Quality Assurance & Launch",
        desc: "Validate catalogues, checkout, payment states, order workflows, responsive layouts, administration, and analytics before release.",
      },
    ],
    useCases: [
      "Industrial equipment and technical product catalogues",
      "B2B wholesale and distributor portals",
      "Retail and direct-to-consumer commerce websites",
      "Custom product quotation and RFQ platforms",
      "Commerce platforms integrated with ERP and inventory systems",
    ],
    deliverables: [
      "Production commerce platform within the agreed scope",
      "Product catalogue and administration workflows",
      "Payment gateway integration where required",
      "Order and customer management workflows",
      "Integration and deployment documentation",
    ],
    faqs: [
      {
        question:
          "Can an e-commerce portal support both direct purchases and RFQ-based sales?",
        answer:
          "Yes. Standard products can follow an online purchase flow while complex, configurable, or high-value products use an enquiry or Request for Quotation workflow.",
      },
      {
        question:
          "Can a B2B portal display different prices for different customers?",
        answer:
          "Yes. Subject to the agreed business rules, the platform can support customer groups, negotiated pricing, quantity-based pricing, account-specific catalogues, and approval-based purchasing.",
      },
      {
        question:
          "Can the commerce platform integrate with an existing ERP?",
        answer:
          "Yes. Where suitable APIs or approved integration methods are available, the platform can exchange product, inventory, customer, pricing, and order information with an existing ERP.",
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
      "ADYANTA Technologies builds integration and middleware services that connect applications and reduce manual data exchange. Integrations can include REST APIs, webhooks, database synchronization, payment services, SMS and messaging systems, internal applications, and approved third-party platforms. Each integration is designed around data consistency, access controls, failure handling, and operational visibility.",
    businessProblems: [
      "Business data trapped inside disconnected applications",
      "Manual re-entry of information between departments and software platforms",
      "Unreliable synchronization without clear logging or recovery procedures",
      "Inconsistent data formats and identifiers across connected systems",
    ],
    solution:
      "We design integration layers with validation, data transformation, queue processing, retries, reconciliation, logging, monitoring, and controlled data movement. Integration methods are selected according to the connected systems, available interfaces, data sensitivity, and business requirements.",
    features: [
      "REST API & Webhook Integrations",
      "Database & Data Synchronization",
      "Message Queues & Background Processing",
      "Data Validation & Transformation",
      "Retry & Failure Handling",
      "Integration Logging & Reconciliation",
      "Monitoring & Operational Alerts",
    ],
    benefits: [
      "Reduced duplicate data entry and manual coordination",
      "More connected and consistent business systems",
      "Better visibility into data movement and integration failures",
      "Improved handling of synchronization errors and retries",
      "A maintainable foundation for future integrations",
    ],
    technologies: [
      "Node.js",
      "Python",
      "Laravel",
      "Redis",
      "RabbitMQ",
      "PostgreSQL",
      "REST APIs / Webhooks",
    ],
    process: [
      {
        step: "01",
        title: "Integration Discovery",
        desc: "Review source and destination systems, available APIs, authentication, data formats, rate limits, and business rules.",
      },
      {
        step: "02",
        title: "Data Mapping & Validation",
        desc: "Define field mappings, transformations, validation rules, identifiers, status handling, and synchronization direction.",
      },
      {
        step: "03",
        title: "Middleware Development",
        desc: "Build connectors, workers, queues, retries, validation, logs, alerts, and controlled data transfer processes.",
      },
      {
        step: "04",
        title: "Reconciliation & Monitoring",
        desc: "Verify synchronization accuracy and provide processes for failed records, retries, audit trails, and operational monitoring.",
      },
    ],
    useCases: [
      "ERP and CRM synchronization",
      "Payment gateway and financial system integrations",
      "SMS, WhatsApp Business, and communication integrations",
      "Legacy application and database integration",
      "Website, mobile application, and enterprise API connectivity",
    ],
    deliverables: [
      "Integration or middleware services",
      "Data mapping and transformation documentation",
      "API and webhook configuration",
      "Retry, logging, and reconciliation workflows",
      "Monitoring and troubleshooting documentation",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA connect a modern application with an older legacy database?",
        answer:
          "Yes. Depending on the legacy system's access model, we can use controlled database connectors, APIs, read replicas, export/import interfaces, or an integration layer to exchange approved data.",
      },
      {
        question:
          "How are integration failures handled?",
        answer:
          "Depending on the workflow, integrations can use structured logs, retries, queues, failure alerts, and reconciliation processes. Idempotency and duplicate handling are considered where repeated requests could otherwise create inconsistent records.",
      },
      {
        question:
          "Can multiple business applications synchronize data automatically?",
        answer:
          "Yes. Where the systems provide suitable interfaces and permissions, integration workflows can validate and synchronize agreed data between multiple applications.",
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
      "ADYANTA Technologies approaches technical SEO as part of website engineering. We improve crawlability, semantic page structure, canonicalization, structured data, metadata, internal links, media handling, frontend performance, rendering, and indexability to create a stronger technical foundation for organic search.",
    businessProblems: [
      "Search engines struggling to understand website structure and page relationships",
      "Slow pages, oversized assets, layout instability, or poor mobile usability",
      "Duplicate URLs, weak internal linking, missing metadata, or incomplete structured data",
      "Technical issues that prevent important pages from being discovered or indexed",
    ],
    solution:
      "We implement technical SEO improvements across information architecture, HTML semantics, metadata, canonical URLs, robots directives, XML sitemaps, JSON-LD structured data, media optimization, rendering, caching, and frontend performance. Recommendations are prioritized using the site's technical condition and measurable performance data.",
    features: [
      "Technical Crawl & Indexability Audit",
      "JSON-LD Structured Data Implementation",
      "Canonical URL & Metadata Management",
      "XML Sitemap & Robots Configuration",
      "Core Web Vitals Optimization",
      "Internal Linking & Semantic HTML Improvements",
      "Frontend Asset & Rendering Optimization",
    ],
    benefits: [
      "Clearer website structure for users and search engines",
      "A stronger technical foundation for organic search visibility",
      "Faster and more usable web experiences",
      "Improved discovery and indexing of important pages",
      "More consistent technical SEO practices across the website",
    ],
    technologies: [
      "Schema.org",
      "Google Search Console",
      "Lighthouse",
      "Vite",
      "CDN / Edge Delivery",
      "Web Performance APIs",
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
        title: "Validation & Search Monitoring",
        desc: "Validate sitemap and indexing configuration, monitor Search Console data, and address technical issues discovered after deployment.",
      },
    ],
    useCases: [
      "Corporate and professional service websites",
      "Industrial B2B websites and product catalogues",
      "Local and regional business websites",
      "Large service websites with multiple landing pages",
      "React and other JavaScript-rendered websites",
    ],
    deliverables: [
      "Technical SEO audit and prioritized findings",
      "Implemented SEO improvements within the agreed scope",
      "Structured data and metadata configuration",
      "Performance and crawlability documentation",
      "Post-deployment validation recommendations",
    ],
    faqs: [
      {
        question:
          "Does technical SEO guarantee a specific Google ranking?",
        answer:
          "No. Technical SEO improves crawlability, structure, performance, and search-engine understanding, but rankings depend on many factors, including content quality, competition, relevance, authority, user intent, and search algorithms.",
      },
      {
        question:
          "Can technical SEO be implemented on a React website?",
        answer:
          "Yes. Depending on the application's rendering architecture, improvements can include metadata management, canonical URLs, structured data, sitemap generation, internal linking, and rendering or performance changes.",
      },
      {
        question:
          "Can technical SEO improve website loading performance?",
        answer:
          "Yes. Performance work can address oversized images, JavaScript bundles, render-blocking resources, caching, font loading, and layout stability. Actual results depend on the current implementation and hosting environment.",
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
      "ADYANTA Technologies helps businesses and institutions assess existing technology environments, identify process bottlenecks, prioritize digital initiatives, and create practical software roadmaps. Advisory services can cover applications, integrations, data, cloud, security, workflow automation, modernization, and implementation planning.",
    businessProblems: [
      "Uncertainty about which technology projects should be prioritized",
      "Business processes dependent on paper, spreadsheets, and disconnected tools",
      "Technology investments that do not clearly map to operational requirements",
      "Legacy architecture and integration constraints affecting future growth",
    ],
    solution:
      "We create structured digital transformation roadmaps based on current-state analysis, stakeholder requirements, business impact, technical dependencies, security needs, implementation risks, and practical delivery stages. Recommendations are aligned with organizational priorities and available implementation capacity.",
    features: [
      "Technology & Architecture Assessment",
      "Business Process Digitization Planning",
      "Legacy Application Modernization Roadmaps",
      "Technical RFP & Requirement Support",
      "Integration and Data Flow Planning",
      "Implementation Governance & Prioritization",
      "Technology Risk Assessment",
    ],
    benefits: [
      "Clearer prioritization of technology initiatives",
      "Better alignment between business operations and software",
      "Reduced technical and implementation uncertainty",
      "More informed architecture and technology decisions",
      "A phased roadmap for sustainable digital improvement",
    ],
    technologies: [
      "Enterprise Architecture",
      "BPMN",
      "UML",
      "Cloud Architecture",
      "Security Frameworks",
      "Data & Integration Architecture",
    ],
    process: [
      {
        step: "01",
        title: "Stakeholder Discovery",
        desc: "Understand business objectives, operational challenges, existing systems, user needs, data dependencies, and organizational priorities.",
      },
      {
        step: "02",
        title: "Current-State Assessment",
        desc: "Review applications, technology stacks, infrastructure, data flows, security considerations, and process bottlenecks.",
      },
      {
        step: "03",
        title: "Transformation Roadmap",
        desc: "Prioritize initiatives into practical phases with dependencies, architecture requirements, risks, and implementation milestones.",
      },
      {
        step: "04",
        title: "Execution Support",
        desc: "Provide technical guidance, architecture oversight, vendor coordination, implementation planning, or engineering support as agreed.",
      },
    ],
    useCases: [
      "Business process digitization",
      "Legacy ERP and application modernization",
      "Enterprise software and cloud transformation planning",
      "Cross-department system integration planning",
      "Technical requirement and RFP preparation",
    ],
    deliverables: [
      "Digital transformation roadmap",
      "Current-state technology assessment",
      "Technology architecture documentation",
      "Requirement and implementation plan",
      "Prioritized technical recommendations",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA help before software development begins?",
        answer:
          "Yes. Discovery, process mapping, technical assessment, architecture planning, requirement definition, and implementation roadmaps can be completed before full development begins.",
      },
      {
        question:
          "Can you help prioritize a large list of digital initiatives?",
        answer:
          "Yes. Initiatives can be evaluated according to business value, urgency, implementation effort, dependencies, risk, and available resources to establish a practical delivery sequence.",
      },
      {
        question:
          "Does technology advisory include software implementation?",
        answer:
          "Implementation support can be included when agreed. Advisory work can also be delivered as a standalone assessment and roadmap for organizations planning to use their own development teams or external vendors.",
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
      "ADYANTA Technologies helps organizations modernize legacy software without treating existing systems as disposable. We assess older applications, dependencies, databases, integrations, security risks, and business-critical workflows before planning phased migration to maintainable modern architectures. Modernization is designed around business continuity, data integrity, and controlled technical change.",
    businessProblems: [
      "Unsupported software versions and outdated application frameworks",
      "Critical business processes trapped inside difficult-to-maintain legacy systems",
      "Legacy applications that cannot easily support modern APIs, mobile applications, or integrations",
      "Migration risks involving historical records, business rules, and production continuity",
    ],
    solution:
      "We use phased modernization strategies such as modular refactoring, API extraction, controlled data migration, parallel validation, incremental module replacement, and infrastructure modernization. The migration approach is selected according to business criticality, downtime constraints, data complexity, and the target architecture.",
    features: [
      "Legacy Application & Dependency Assessment",
      "Incremental Module Modernization",
      "Database Migration & Data Validation",
      "API-Based Application Decoupling",
      "Framework & Runtime Upgrades",
      "Security and Infrastructure Modernization",
      "Controlled Cutover & Stabilization",
    ],
    benefits: [
      "Extend the useful life of critical business applications",
      "Reduce technical debt and exposure from outdated dependencies",
      "Create a clearer path toward APIs, mobile applications, and integrations",
      "Improve maintainability and future development flexibility",
      "Reduce migration risk through phased validation and controlled releases",
    ],
    technologies: [
      "Modern PHP",
      "Laravel",
      "React",
      "Docker",
      "MySQL / PostgreSQL",
      "Linux",
      "REST APIs",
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
        desc: "Select a suitable migration approach based on downtime constraints, business criticality, data complexity, and the desired architecture.",
      },
      {
        step: "03",
        title: "Incremental Migration",
        desc: "Modernize or extract modules in controlled phases while validating data, integrations, and business behavior against the existing system.",
      },
      {
        step: "04",
        title: "Cutover & Stabilization",
        desc: "Complete final validation, migrate or synchronize approved data, switch production workflows, monitor the new platform, and document the architecture.",
      },
    ],
    useCases: [
      "Legacy PHP application modernization",
      "Older ERP migration to a modern web platform",
      "Legacy database integration and application replacement",
      "Monolithic application decomposition",
      "Outdated framework and runtime upgrades",
    ],
    deliverables: [
      "Modernized application codebase within the agreed scope",
      "Data migration and validation utilities",
      "Migration, rollback, and cutover documentation",
      "Updated architecture and deployment documentation",
      "Testing and stabilization recommendations",
    ],
    faqs: [
      {
        question:
          "Can a legacy application be modernized without replacing the entire system at once?",
        answer:
          "Yes. A phased approach can modernize selected modules, APIs, interfaces, or infrastructure progressively while keeping critical business operations running during the transition.",
      },
      {
        question:
          "How can data integrity be maintained during migration?",
        answer:
          "A migration plan can include data mapping, validation rules, trial migrations, record reconciliation, backups, and controlled cutover procedures. The exact controls depend on the source database, data quality, and downtime requirements.",
      },
      {
        question:
          "Can a legacy application retain its existing business workflows during modernization?",
        answer:
          "Yes. Existing workflows and business rules can be documented and validated before changes are introduced. The target system can preserve approved behavior while improving selected interfaces, modules, integrations, or infrastructure.",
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
      "Digital platforms for municipal corporations, government departments, statutory bodies, and public-sector organizations. Solutions can support citizen services, regulatory workflows, online applications, certificates, document management, departmental coordination, and transparent service delivery.",
    challenges: [
      "Paper-based applications and fragmented citizen-service processes",
      "Multiple departmental approvals, handoffs, and coordination requirements",
      "Difficulty tracking application status, pending requests, and service-level timelines",
      "High requirements for security, auditability, accessibility, and operational governance",
    ],
    opportunities: [
      "Digitizing citizen applications, registrations, licences, certificates, and service requests",
      "Centralizing departmental workflows, records, notifications, and management reports",
      "Providing accessible public portals for information, applications, and status tracking",
      "Reducing repetitive administrative work through configurable workflow automation",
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
      "Citizen submits an online application -> Uploads supporting documents -> Department verifies the submission -> Required officials review and approve the application -> Status updates and the final output are made available through the digital platform.",
    technologyOptions: [
      "Laravel",
      "Modern PHP",
      "MySQL / MariaDB",
      "React / TypeScript",
      "Redis",
      "Docker",
    ],
    securityConsiderations: [
      "Role-based access control for citizens, operators, reviewers, and administrators",
      "Secure administrative authentication and session management",
      "Audit logging for application changes, approvals, and administrative actions",
      "Protected document storage and controlled access to personal information",
      "Backup, recovery, accessibility, and retention requirements defined by the organization",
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
          "Can ADYANTA build municipal citizen-service and e-governance portals?",
        answer:
          "Yes. Municipal platforms can include online applications, document uploads, departmental dashboards, role-based approvals, application tracking, notifications, reporting, and public information features tailored to approved service requirements.",
      },
      {
        question:
          "Can existing departmental workflows be digitized without replacing every system?",
        answer:
          "Yes. A phased approach can digitize selected workflows and integrate with existing systems where suitable APIs, data access, and approved integration methods are available.",
      },
      {
        question:
          "Can municipal portals support multiple departments and approval levels?",
        answer:
          "Yes. Workflows can be configured around departmental responsibilities, application types, approval hierarchies, permissions, and status transitions.",
      },
    ],
  },

  {
    id: "ind-2",
    slug: "manufacturing-engineering",
    name: "Manufacturing, Process Equipment & Engineering",
    category: "Industrial",
    overview:
      "Technology solutions for manufacturers, process equipment companies, engineering organizations, EPC contractors, industrial suppliers, and B2B technical businesses. Applications can support technical product catalogues, RFQs, engineering documentation, sales operations, and connections with enterprise systems.",
    challenges: [
      "Complex product specifications that are difficult to represent in generic catalogues",
      "Manual coordination between sales, engineering, procurement, and production teams",
      "Disconnected technical documents, RFQs, customer enquiries, and operational records",
      "Limited visibility into enquiry ownership, response status, and commercial follow-up",
    ],
    opportunities: [
      "Technical B2B catalogues with structured specifications, categories, and search",
      "Digital RFQ and enquiry workflows for engineering buyers",
      "Centralized technical documents and product information",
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
      "Engineering buyer reviews technical product information -> Selects relevant specifications -> Submits a structured RFQ -> Sales and engineering teams receive the enquiry -> Technical review and commercial follow-up continue through the configured business workflow.",
    technologyOptions: [
      "React / TypeScript",
      "Laravel",
      "PostgreSQL / MySQL",
      "Redis",
      "REST APIs",
    ],
    securityConsiderations: [
      "Protection of proprietary technical documents and product information",
      "Controlled access to customer, supplier, and engineering data",
      "Secure RFQ submissions and enquiry communications",
      "Role-based permissions for sales, engineering, and administrative teams",
    ],
    verifiedCaseStudies: ["shiv-shakkti-process-equipment"],
    faqs: [
      {
        question:
          "Can an industrial website include technical specifications and RFQ functionality?",
        answer:
          "Yes. Industrial platforms can include structured product catalogues, specification filters, downloadable technical documents, configurable enquiry forms, and RFQ workflows aligned with the business process.",
      },
      {
        question:
          "Can product catalogues support complex industrial specifications?",
        answer:
          "Yes. Product information can be organized around technical attributes, product families, application areas, downloadable documents, and enquiry requirements.",
      },
      {
        question:
          "Can an industrial platform integrate with ERP or CRM software?",
        answer:
          "Integration may be possible through supported APIs, data exchange mechanisms, or approved middleware, depending on the existing systems and their capabilities.",
      },
    ],
  },

  {
    id: "ind-3",
    slug: "real-estate-infrastructure",
    name: "Real Estate, Construction & Infrastructure",
    category: "Built Environment",
    overview:
      "Digital platforms for real-estate developers, builders, infrastructure companies, architecture firms, data-center organizations, and construction businesses. Solutions can present projects, organize technical and compliance information, capture enquiries, and support sales and administrative workflows.",
    challenges: [
      "Large volumes of property, project, technical, and compliance information",
      "Difficulty maintaining consistent project information across marketing channels",
      "Lead management and enquiry follow-up across sales teams and locations",
      "Manual coordination of site visits, customer requests, and project updates",
    ],
    opportunities: [
      "Professional property, construction, and infrastructure project websites",
      "Structured project, location, amenity, specification, and compliance information",
      "Integrated enquiry, CRM, site-visit, and sales workflows",
      "Centralized content management for project updates and marketing information",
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
      "Visitor explores a project -> Reviews project details, location, and amenities -> Submits an enquiry or site-visit request -> Sales team receives and qualifies the lead -> Follow-up and progress are managed through the configured CRM workflow.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "Tailwind CSS",
      "CDN Infrastructure",
    ],
    securityConsiderations: [
      "Secure collection and handling of customer leads and enquiries",
      "Protected administrative access and content-management permissions",
      "Controlled publishing of project documents and compliance information",
      "Secure integration with CRM, email, and messaging services",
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
          "Yes. Real-estate platforms can include project pages, galleries, location information, enquiry forms, site-visit workflows, CRM integrations, WhatsApp contact options, and other business-specific features.",
      },
      {
        question:
          "Can a construction or infrastructure website present multiple projects?",
        answer:
          "Yes. Project information can be organized by category, location, status, specifications, galleries, documents, and other relevant attributes through a structured content-management system.",
      },
      {
        question:
          "Can website enquiries be routed to different sales teams?",
        answer:
          "Yes. Enquiries can be routed according to configured project ownership, location, department, or other business rules, subject to the selected CRM or backend capabilities.",
      },
    ],
  },

  {
    id: "ind-4",
    slug: "healthcare-hospitals",
    name: "Healthcare, Clinics & Hospital Technology",
    category: "Healthcare & Life Sciences",
    overview:
      "Digital software for hospitals, clinics, healthcare organizations, patient-service workflows, appointments, administration, internal operations, and healthcare-related applications. Platforms can streamline approved processes while supporting appropriate access controls and secure information handling.",
    challenges: [
      "Sensitive information requiring controlled access and secure handling",
      "Complex appointment, patient, staff, and departmental workflows",
      "Manual coordination across reception, administration, and service departments",
      "Need for simple and accessible digital experiences for patients and staff",
    ],
    opportunities: [
      "Digital appointment, registration, and patient-service workflows",
      "Secure portals for approved healthcare operations",
      "Integration between internal systems, APIs, notifications, and support channels",
      "Operational dashboards and reporting for authorized staff",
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
      "Patient or staff user selects the required service -> Completes the relevant form -> The request is validated and routed to the appropriate department -> Authorized staff process the request -> Status and follow-up are managed digitally.",
    technologyOptions: [
      "React",
      "Laravel",
      "PostgreSQL",
      "REST APIs",
      "Secure Cloud Infrastructure",
    ],
    securityConsiderations: [
      "Role-based access to sensitive patient and operational records",
      "Secure authentication, authorization, and session management",
      "Controlled storage and transmission of sensitive information",
      "Audit trails for access to and modification of protected records",
      "Backup, retention, and data-handling policies aligned with applicable requirements",
    ],
    verifiedCaseStudies: ["umc-disability-welfare-scheme-portal"],
    faqs: [
      {
        question:
          "Can healthcare applications be integrated with existing internal systems?",
        answer:
          "Yes. Where suitable APIs or approved integration methods are available, healthcare applications can exchange controlled data with existing systems, communication services, scheduling tools, and administrative platforms.",
      },
      {
        question:
          "Can a healthcare portal support different user roles?",
        answer:
          "Yes. Permissions can be configured for patients, reception teams, clinicians, administrators, and other authorized users according to their responsibilities.",
      },
      {
        question:
          "Can healthcare workflows be automated?",
        answer:
          "Yes. Suitable workflows can include appointment requests, internal task routing, notifications, document submission, status tracking, and administrative approvals. Clinical and regulatory requirements should be assessed separately for each use case.",
      },
    ],
  },

  {
    id: "ind-5",
    slug: "pharmaceuticals-life-sciences",
    name: "Pharmaceuticals & Life Sciences",
    category: "Healthcare & Life Sciences",
    overview:
      "Enterprise software, product information platforms, documentation workflows, compliance-oriented systems, and business applications for pharmaceutical and life-science organizations. Solutions can support controlled records, operational coordination, approvals, and integration between business systems.",
    challenges: [
      "Structured management of batches, products, records, and operational information",
      "Need for traceable approvals and controlled electronic records",
      "Complex coordination between manufacturing, quality, distribution, and commercial teams",
      "Fragmented documentation and limited visibility into record status",
    ],
    opportunities: [
      "Digital product, quality-documentation, and operational workflows",
      "Traceable approvals, records, and audit trails",
      "ERP, CRM, workflow, and integration platforms for operational teams",
      "Centralized document access and reporting for authorized users",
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
      "Authorized user enters or imports operational information -> System validates required fields -> Relevant department reviews the record -> Authorized approver completes the review -> The record and permitted activity history are retained for traceability.",
    technologyOptions: [
      "Laravel",
      "PostgreSQL",
      "Docker",
      "Redis",
      "Secure APIs",
    ],
    securityConsiderations: [
      "Controlled access to quality, product, and operational records",
      "Audit logging for important changes and approvals",
      "Secure storage of business and compliance information",
      "Document versioning and retention rules where required",
      "Validation against the organization's applicable regulatory and quality requirements",
    ],
    verifiedCaseStudies: ["shiv-shakkti-process-equipment"],
    faqs: [
      {
        question:
          "Can pharmaceutical software include detailed audit trails and role-based approvals?",
        answer:
          "Yes. Enterprise applications can include role-specific permissions, approval steps, activity logging, document history, and traceability features according to the organization's requirements and compliance framework.",
      },
      {
        question:
          "Can existing pharmaceutical systems be integrated with custom applications?",
        answer:
          "Integration may be possible through supported APIs, approved data exchange methods, or middleware, subject to the capabilities and security requirements of the existing systems.",
      },
      {
        question:
          "Does implementing audit trails automatically make software compliant?",
        answer:
          "No. Audit trails are only one part of a compliance-oriented system. Applicable regulations, validation, access policies, electronic-record controls, operating procedures, and organizational responsibilities must also be evaluated.",
      },
    ],
  },

  {
    id: "ind-6",
    slug: "education-elearning",
    name: "Education & E-Learning Platforms",
    category: "Education",
    overview:
      "Web and mobile software for schools, colleges, training organizations, education businesses, admissions, student administration, online learning, fees, and communication. Platforms can centralize student-facing services and automate administrative workflows.",
    challenges: [
      "High-volume admission and enquiry processes",
      "Manual student records and administrative workflows",
      "Fragmented communication between students, parents, faculty, and administrators",
      "Need for accessible digital experiences across devices and user groups",
    ],
    opportunities: [
      "Online admission, application tracking, and document submission",
      "Student and parent self-service portals",
      "Learning, communication, payment, attendance, and reporting workflows",
      "Centralized notifications, academic information, and administrative dashboards",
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
      "Student or parent begins an application -> Submits required details and documents -> Institution reviews the application -> Fees or next steps are communicated -> Application status and relevant updates remain available through the portal.",
    technologyOptions: [
      "React",
      "Laravel",
      "MySQL",
      "Payment APIs",
      "Cloud Infrastructure",
    ],
    securityConsiderations: [
      "Role-based access to student and academic information",
      "Secure authentication for students, parents, faculty, and administrators",
      "Secure payment integration and transaction-status handling",
      "Controlled document access and appropriate data-retention practices",
    ],
    verifiedCaseStudies: [
      "panvel-municipal-corporation-main-portal",
    ],
    faqs: [
      {
        question:
          "Can education portals support online admissions, documents, fees, and student dashboards?",
        answer:
          "Yes. Education platforms can combine admissions, document uploads, fees, application tracking, attendance, notifications, dashboards, and other institution-specific workflows.",
      },
      {
        question:
          "Can an education platform support different roles and permissions?",
        answer:
          "Yes. Separate access permissions can be configured for students, parents, faculty, admissions teams, finance staff, and administrators.",
      },
      {
        question:
          "Can an e-learning platform integrate with payment and communication services?",
        answer:
          "Yes. Supported payment gateways, email services, SMS providers, and other communication tools can be integrated according to the institution's requirements and the provider's available APIs.",
      },
    ],
  },

  {
    id: "ind-7",
    slug: "bfsi-finance",
    name: "Banking, Financial Services & Insurance",
    category: "Finance",
    overview:
      "Secure enterprise software and workflow systems for financial services, insurance, internal operations, customer platforms, document workflows, and API-driven processes. Solutions can help organize information and approvals while accounting for the security and governance needs of financial organizations.",
    challenges: [
      "Strict security, authorization, auditing, and data-protection requirements",
      "Complex customer onboarding and document-processing workflows",
      "Legacy systems that require controlled integration with modern applications",
      "Manual review processes and limited visibility into request status",
    ],
    opportunities: [
      "Digital customer onboarding and internal service workflows",
      "API-based integration with approved financial systems",
      "Workflow automation, document processing, reporting, and secure portals",
      "Role-based dashboards and traceable approval processes",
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
      "Customer or employee submits structured information -> System validates the submitted data -> Authorized team reviews the request -> Required approvals are recorded -> Application status and permitted updates are made available to the relevant users.",
    technologyOptions: [
      "Laravel",
      "React",
      "PostgreSQL",
      "Docker",
      "Secure API Infrastructure",
    ],
    securityConsiderations: [
      "Strong authentication and authorization",
      "Protection of sensitive financial and identity information",
      "Detailed access and activity logging",
      "Secure API communication and secrets management",
      "Risk assessment and compliance review based on the intended use case",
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
      {
        question:
          "Can financial applications support multi-level approvals and audit trails?",
        answer:
          "Yes. Applications can implement configurable approval hierarchies, role-specific permissions, activity histories, and reporting to support internal governance requirements.",
      },
      {
        question:
          "Can a custom financial application be considered compliant by default?",
        answer:
          "No. Compliance depends on the application's purpose, applicable regulations, system design, operational controls, independent assessments where required, and the organization's implementation practices.",
      },
    ],
  },

  {
    id: "ind-8",
    slug: "retail-ecommerce",
    name: "Retail & Consumer Businesses",
    category: "Retail",
    overview:
      "Retail technology solutions for e-commerce, inventory, customer management, store operations, product catalogues, loyalty workflows, and omnichannel business processes. Applications can connect customer interactions with order processing, fulfilment, and business reporting.",
    challenges: [
      "Inventory discrepancies between online and offline sales channels",
      "Manual order, customer, and fulfilment processes",
      "Limited visibility into customer activity and product performance",
      "Disconnected product, payment, delivery, and support information",
    ],
    opportunities: [
      "Integrated e-commerce, inventory, and order-management workflows",
      "Customer accounts and personalized business journeys",
      "Automated notifications, reporting, payments, and fulfilment operations",
      "Centralized product and customer information across supported channels",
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
      "Customer discovers a product -> Places an order or enquiry -> Payment or required approval is completed -> Order information moves into the fulfilment process -> Customer receives configured status updates.",
    technologyOptions: [
      "React",
      "Laravel",
      "Redis",
      "PostgreSQL / MySQL",
      "Payment APIs",
    ],
    securityConsiderations: [
      "Secure customer account handling and authentication",
      "Payment integration security and appropriate handling of transaction data",
      "Controlled access to business, customer, and order information",
      "Protection against common web application vulnerabilities",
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
      {
        question:
          "Can a retail business connect its online store with existing inventory software?",
        answer:
          "Yes. Integration can synchronize relevant product, stock, and order information when the existing inventory system provides suitable APIs or supported data-exchange methods.",
      },
      {
        question:
          "Can a retail platform support mobile-friendly shopping experiences?",
        answer:
          "Yes. Responsive storefronts and, where required, dedicated mobile applications can provide product discovery, customer accounts, order tracking, and other supported shopping features.",
      },
    ],
  },

  {
    id: "ind-9",
    slug: "ecommerce-platforms",
    name: "E-Commerce & Marketplace Platforms",
    category: "Retail",
    overview:
      "B2B and B2C commerce platforms for multi-vendor marketplaces, wholesale businesses, direct-to-consumer brands, and digital product catalogues. Solutions can support vendor onboarding, product management, pricing rules, order routing, payment workflows, and platform administration.",
    challenges: [
      "Multiple vendors, products, pricing models, and fulfilment workflows",
      "Complex order, refund, commission, and payment processes",
      "Need for scalable catalogues and consistent customer experiences",
      "Difficulty coordinating vendor permissions, product approvals, and order ownership",
    ],
    opportunities: [
      "Multi-vendor onboarding, verification workflows, and administration",
      "B2B pricing, bulk ordering, and RFQ workflows",
      "Centralized product, order, payment, vendor, and customer management",
      "Configurable order routing, notifications, reporting, and fulfilment processes",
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
      "Vendor or administrator creates product information -> Product is reviewed and published -> Customer submits an enquiry or places an order -> The relevant seller receives the order -> Payment, fulfilment, and status updates follow the configured workflow.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "Redis",
      "Payment APIs",
    ],
    securityConsiderations: [
      "Vendor-specific permissions and data isolation",
      "Secure customer accounts and payment integrations",
      "Order and transaction auditability",
      "Protection of platform administration and vendor-management functions",
      "Validation of external integrations and webhook requests",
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
      {
        question:
          "Can a marketplace support both B2B and B2C transactions?",
        answer:
          "Yes. Depending on the business model, a platform can support retail checkout, wholesale pricing, minimum order quantities, bulk enquiries, RFQs, and customer-specific commercial rules.",
      },
      {
        question:
          "Can vendors manage their own products and orders?",
        answer:
          "Yes. Vendor dashboards can provide controlled access to product listings, inventory information, assigned orders, fulfilment updates, and other permitted operations.",
      },
    ],
  },

  {
    id: "ind-10",
    slug: "logistics-supply-chain",
    name: "Logistics, Warehousing & Supply Chain",
    category: "Logistics",
    overview:
      "Digital logistics and supply-chain software for warehouse operations, dispatch, inventory movement, field delivery, tracking, documents, and enterprise workflow automation. Platforms can connect operational teams and provide better visibility into shipment progress and delivery records.",
    challenges: [
      "Limited visibility into shipment and warehouse status",
      "Manual warehouse, dispatch, and inventory-movement processes",
      "Disconnected driver, vehicle, order, customer, and proof-of-delivery information",
      "Delays in communicating delivery exceptions and operational changes",
    ],
    opportunities: [
      "Warehouse, stock movement, and dispatch workflow automation",
      "Mobile driver and field-operation applications",
      "Operational dashboards, notifications, and delivery records",
      "Integration with GPS, barcode scanning, order management, and existing enterprise systems",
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
      "Shipment is received -> Warehouse staff scan or record the item -> Dispatch assigns the shipment -> Driver or field operator receives the task -> Delivery status and supporting evidence are recorded -> Relevant teams can review the updated shipment history.",
    technologyOptions: [
      "Laravel",
      "React Native",
      "MySQL / PostgreSQL",
      "Redis",
      "GPS / Barcode APIs",
    ],
    securityConsiderations: [
      "Restricted driver, dispatcher, warehouse, and administrator permissions",
      "Secure proof-of-delivery records, photographs, and signatures",
      "Protection of customer, shipment, and location-related data",
      "Validation and monitoring of external tracking integrations",
      "Reliable synchronization and recovery procedures for mobile workflows",
    ],
    verifiedCaseStudies: [
      "jett4-data-center-construction",
    ],
    faqs: [
      {
        question:
          "Can logistics software support mobile delivery operations and proof of delivery?",
        answer:
          "Yes. Mobile applications can capture delivery status, photographs, signatures, GPS information where permitted, notes, and other required field data and synchronize those records with the backend system.",
      },
      {
        question:
          "Can logistics applications integrate with GPS and barcode systems?",
        answer:
          "Yes. Integrations can be implemented where compatible devices, services, and APIs are available. The exact tracking and scanning capabilities depend on the selected hardware and providers.",
      },
      {
        question:
          "Can a supply-chain platform provide different dashboards for warehouse and dispatch teams?",
        answer:
          "Yes. Role-specific dashboards can show assigned tasks, shipment status, stock movements, delivery exceptions, and operational reports according to each team's responsibilities.",
      },
    ],
  },

  {
    id: "ind-11",
    slug: "transportation-fleet",
    name: "Transportation & Fleet Management",
    category: "Logistics",
    overview:
      "Fleet management software for transportation companies, logistics operators, vehicle owners, and field-service organizations. Digital platforms can centralize vehicle and driver records, maintenance schedules, permits, insurance details, dispatch operations, and location-aware workflows.",
    challenges: [
      "Manual vehicle maintenance and document renewal tracking",
      "Limited visibility into vehicle activity, dispatch status, and field operations",
      "Disconnected fleet records across transport teams, locations, and branches",
      "Difficulty tracking maintenance costs, operational tasks, and vehicle availability",
    ],
    opportunities: [
      "Centralized digital vehicle, driver, and fleet documentation",
      "Maintenance, permit, insurance, and compliance reminders",
      "Dispatch scheduling and vehicle assignment workflows",
      "Mobile applications and API integrations for fleet operations",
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
      "Vehicle or driver reaches a configured maintenance or document milestone -> System generates an alert -> Fleet team reviews and assigns the task -> Required maintenance or renewal is completed -> Vehicle records and task status are updated.",
    technologyOptions: [
      "Laravel",
      "React Native",
      "PostgreSQL / MySQL",
      "GPS APIs",
      "REST APIs",
    ],
    securityConsiderations: [
      "Role-based access to driver and vehicle records",
      "Protection of vehicle location and operational information",
      "Audit logging for fleet assignments and record changes",
      "Secure authentication for drivers, dispatchers, and administrators",
    ],
    verifiedCaseStudies: [
      "pmc-fire-brigade-noc-application",
    ],
    faqs: [
      {
        question:
          "Can fleet software connect with existing GPS tracking systems?",
        answer:
          "Yes. Where the tracking provider exposes a suitable API or supported data protocol, the platform can ingest approved vehicle telemetry and make it available to operational workflows, alerts, and dashboards.",
      },
      {
        question:
          "Can the system track vehicle maintenance and document renewals?",
        answer:
          "Yes. Configurable schedules, expiry dates, reminders, task assignments, and maintenance histories can help fleet teams manage vehicle servicing and required documentation.",
      },
      {
        question:
          "Can fleet managers monitor multiple branches from one platform?",
        answer:
          "Yes. A centralized platform can organize vehicles, drivers, assignments, and reports by branch, location, or operating unit, subject to the organization's workflow requirements.",
      },
    ],
  },

  {
    id: "ind-12",
    slug: "automotive-dealerships",
    name: "Automotive & Dealership Technology",
    category: "Automotive",
    overview:
      "Digital solutions for automotive dealerships, vehicle sales teams, service centers, workshops, and automotive businesses. Applications can streamline customer enquiries, test-drive bookings, service appointments, customer communication, and sales and service operations.",
    challenges: [
      "Delayed responses to customer enquiries and vehicle leads",
      "Manual workshop scheduling and service coordination",
      "Disconnected customer records across sales and service teams",
      "Limited visibility into lead assignments, booking status, and follow-up activities",
    ],
    opportunities: [
      "Lead capture, qualification, assignment, and CRM automation",
      "Online test-drive and vehicle-service booking workflows",
      "Integrated customer communication and sales reporting",
      "Digital service histories and workshop scheduling",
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
      "Customer submits a vehicle or service enquiry -> Lead is assigned to the appropriate team -> Sales or service representative follows up -> Test drive, consultation, or workshop appointment is scheduled -> Booking status and subsequent actions are recorded in the system.",
    technologyOptions: [
      "React",
      "Laravel",
      "Tailwind CSS",
      "WhatsApp Business APIs",
      "CRM Integrations",
    ],
    securityConsiderations: [
      "Secure customer account access and authentication",
      "Controlled sales, service, and administrative permissions",
      "Protection of customer contact and vehicle-service information",
      "Secure integrations with CRM and communication providers",
    ],
    verifiedCaseStudies: [
      "bhairaav-group-builders-developers",
    ],
    faqs: [
      {
        question:
          "Can dealership websites connect enquiries directly with CRM workflows?",
        answer:
          "Yes. Website forms, campaign landing pages, test-drive requests, and service booking forms can feed a centralized CRM for lead assignment, follow-up, reporting, and sales management.",
      },
      {
        question:
          "Can an automotive platform support service appointments and workshop scheduling?",
        answer:
          "Yes. Booking workflows can capture vehicle details, requested services, preferred time slots, and customer information, then route requests to the appropriate service team.",
      },
      {
        question:
          "Can dealerships automate customer follow-ups?",
        answer:
          "Yes. Depending on the configured workflow and connected providers, the platform can trigger reminders, booking confirmations, service updates, and follow-up tasks through supported communication channels.",
      },
    ],
  },

  {
    id: "ind-13",
    slug: "hospitality-tourism",
    name: "Hospitality & Tourism Technology",
    category: "Hospitality",
    overview:
      "Websites and digital systems for hotels, resorts, hospitality businesses, travel operators, event venues, and guest-service teams. Solutions can improve online discovery, booking enquiries, reservation coordination, guest communication, and event-management workflows.",
    challenges: [
      "Dependence on disconnected booking and enquiry channels",
      "Manual coordination between reservations, guest services, and events",
      "Need for visually rich but performant websites across devices",
      "Difficulty managing enquiries for rooms, events, packages, and additional services",
    ],
    opportunities: [
      "Direct booking and enquiry experiences",
      "Guest communication and digital service workflows",
      "Event, banquet, property, and accommodation enquiry management",
      "Search-friendly websites with optimized media and structured content",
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
      "Guest explores accommodation or service details -> Submits a booking request or enquiry -> Reservation or sales team receives the request -> Availability and terms are reviewed -> Confirmation and follow-up are managed through the configured workflow.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "Payment APIs",
      "CDN Infrastructure",
    ],
    securityConsiderations: [
      "Secure collection and handling of guest information",
      "Protected booking and payment flows",
      "Role-based access for reservation and operations teams",
      "Secure third-party booking and communication integrations",
    ],
    verifiedCaseStudies: [
      "damian-corporate",
    ],
    faqs: [
      {
        question:
          "Can hospitality websites combine strong visual design with technical SEO and performance?",
        answer:
          "Yes. Hospitality websites can use optimized images, responsive layouts, structured content, technical SEO, caching, and efficient asset delivery while maintaining a visually engaging presentation.",
      },
      {
        question:
          "Can a hospitality website manage room, banquet, and event enquiries?",
        answer:
          "Yes. Separate enquiry forms and workflows can capture guest requirements, event details, preferred dates, and contact information and route requests to the relevant team.",
      },
      {
        question:
          "Can a hospitality website integrate with an existing booking engine?",
        answer:
          "Integration may be possible where the booking provider supports suitable APIs, widgets, or other approved integration methods. The available capabilities depend on the provider.",
      },
    ],
  },

  {
    id: "ind-14",
    slug: "travel-booking",
    name: "Travel & Booking Platforms",
    category: "Hospitality",
    overview:
      "Custom travel, booking, itinerary, enquiry, corporate travel, and package-management software for travel agencies, tour operators, corporate travel teams, and service providers. Platforms can centralize customer requests, quotations, booking information, travel documents, and follow-up workflows.",
    challenges: [
      "Complex itinerary, package, and pricing workflows",
      "Multiple booking sources and external integration dependencies",
      "Manual coordination of confirmations, documents, and customer communication",
      "Difficulty managing revisions, approvals, and booking status across teams",
    ],
    opportunities: [
      "Digital itinerary builders and quotation systems",
      "Integrated booking, payment, and voucher workflows",
      "Corporate travel approvals and customer self-service",
      "Centralized booking records, notifications, and document management",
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
      "Customer selects a destination and shares travel requirements -> System prepares or requests an itinerary -> Pricing and availability are reviewed -> Required payment or approval is completed -> Booking documents and customer communications are generated through the configured workflow.",
    technologyOptions: [
      "React",
      "Laravel",
      "Redis",
      "PostgreSQL",
      "Third-Party Travel APIs",
    ],
    securityConsiderations: [
      "Secure customer identity, itinerary, and booking information",
      "Controlled access to financial and booking records",
      "Secure external API integrations and credential management",
      "Appropriate access controls for agents, customers, and administrators",
    ],
    verifiedCaseStudies: [
      "damian-corporate",
    ],
    faqs: [
      {
        question:
          "Can a travel platform integrate multiple external booking or service APIs?",
        answer:
          "Yes. Where third-party providers expose suitable APIs, a central platform can aggregate selected information and manage the resulting booking, pricing, confirmation, and customer workflows.",
      },
      {
        question:
          "Can travel businesses generate custom itineraries and quotations?",
        answer:
          "Yes. A platform can organize destinations, travel dates, accommodation, activities, inclusions, exclusions, and pricing into structured itineraries and quotations.",
      },
      {
        question:
          "Can corporate travel platforms include approval workflows?",
        answer:
          "Yes. Configurable workflows can route travel requests to managers or designated approvers, record decisions, and track booking status according to company policy.",
      },
    ],
  },

  {
    id: "ind-15",
    slug: "energy-utilities",
    name: "Energy, Power & Renewable Technology",
    category: "Energy",
    overview:
      "Digital software for renewable energy companies, utility operators, field teams, customer services, project managers, and energy-related businesses. Applications can support field inspections, site surveys, project documentation, customer enquiries, asset information, and approval workflows.",
    challenges: [
      "Field teams managing inspections and documentation manually",
      "Complex project, customer, asset, and approval workflows",
      "Disconnected data across field operations and office teams",
      "Limited visibility into inspection status, project progress, and pending actions",
    ],
    opportunities: [
      "Digital field inspection and site-survey applications",
      "Customer enquiry, assessment, and quotation workflows",
      "Project, asset, documentation, and approval management",
      "Operational dashboards and integration with supported mapping or business systems",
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
      "Customer or field team initiates a project request -> Site and technical information are collected -> Required assessment is completed -> Commercial or technical review takes place -> Project milestones and follow-up tasks are tracked digitally.",
    technologyOptions: [
      "React",
      "Laravel",
      "MySQL / PostgreSQL",
      "GIS / Mapping APIs",
      "Mobile Applications",
    ],
    securityConsiderations: [
      "Controlled access to customer, asset, and project data",
      "Secure field applications and user authentication",
      "Protection of operational and infrastructure information",
      "Audit trails for inspections, approvals, and important record changes",
    ],
    verifiedCaseStudies: [
      "shiv-shakkti-process-equipment",
    ],
    faqs: [
      {
        question:
          "Can energy companies use mobile applications for field inspections and reporting?",
        answer:
          "Yes. Mobile applications can capture forms, photographs, GPS information where permitted, site observations, measurements, documents, and workflow approvals and synchronize those records with the central platform.",
      },
      {
        question:
          "Can renewable energy businesses manage project enquiries and site assessments digitally?",
        answer:
          "Yes. Digital workflows can capture customer requirements, site details, assessment records, quotations, documents, and project status for authorized teams.",
      },
      {
        question:
          "Can energy software integrate with existing business systems?",
        answer:
          "Integration may be possible through supported APIs or approved data-exchange mechanisms, depending on the existing systems, infrastructure, and security requirements.",
      },
    ],
  },

  {
    id: "ind-16",
    slug: "telecommunications-isp",
    name: "Telecommunications & ISP Technology",
    category: "Technology & Telecom",
    overview:
      "Software for internet service providers and telecommunications businesses covering subscriber services, support workflows, customer portals, billing integrations, field operations, and network-related business processes. Platforms can connect customer-facing services with approved operational systems.",
    challenges: [
      "High volumes of customer enquiries and technical support requests",
      "Manual customer onboarding, service requests, and payment workflows",
      "Disconnected customer-facing applications and network or billing systems",
      "Difficulty tracking service requests, technician assignments, and resolution status",
    ],
    opportunities: [
      "Customer self-service portals and account dashboards",
      "Field technician, installation, and support workflows",
      "Billing, payment, notification, and service integrations",
      "Operational reporting and service-request tracking",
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
      "Customer submits a service request -> Support workflow creates and assigns the task -> Field or technical team processes the request -> Resolution and relevant notes are recorded -> Customer receives an updated status through the configured channel.",
    technologyOptions: [
      "Laravel",
      "React",
      "REST APIs",
      "PostgreSQL / MySQL",
      "Network System Integrations",
    ],
    securityConsiderations: [
      "Subscriber data protection and controlled access",
      "Strong administrative authentication and authorization",
      "Secure integration with billing and network systems",
      "Audit logging for account changes and sensitive operations",
    ],
    verifiedCaseStudies: [
      "jett4-data-center-construction",
    ],
    faqs: [
      {
        question:
          "Can an ISP customer portal connect with billing or network systems?",
        answer:
          "Yes. Depending on available vendor APIs and access methods, the portal can connect customer records, service status, billing information, payments, support workflows, and other approved data.",
      },
      {
        question:
          "Can an ISP automate customer support and technician assignments?",
        answer:
          "Yes. Service requests can be categorized, assigned to support teams, routed to field technicians, and tracked through configurable status and escalation workflows.",
      },
      {
        question:
          "Can subscribers access their service information through a self-service portal?",
        answer:
          "Yes. Depending on the connected systems, customer portals can provide account information, service requests, payment details, support history, and status updates.",
      },
    ],
  },

  {
    id: "ind-17",
    slug: "professional-services",
    name: "Professional Services & Consulting",
    category: "Professional Services",
    overview:
      "Digital platforms for consulting firms, legal practices, accounting firms, agencies, architecture companies, and professional service organizations. Applications can streamline client communication, document management, project coordination, deadlines, approvals, enquiries, and internal administration.",
    challenges: [
      "Document-heavy workflows and client information spread across multiple tools",
      "Difficulty tracking deadlines, assignments, approvals, and billable activities",
      "Need for confidentiality and controlled access to client information",
      "Manual coordination of proposals, deliverables, and follow-up activities",
    ],
    opportunities: [
      "Secure client portals and document-management workflows",
      "Task, case, project, deadline, and approval automation",
      "CRM, billing, enquiry, and reporting systems",
      "Centralized project records and controlled client communication",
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
      "Client submits a requirement -> Professional team creates an internal task or matter -> Documents and updates are managed with controlled access -> Assigned team members complete the required work -> Deliverables, deadlines, and follow-ups are tracked digitally.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "PostgreSQL",
      "Secure File Storage",
    ],
    securityConsiderations: [
      "Restricted access to client documents and confidential records",
      "Role-based internal permissions and secure authentication",
      "Private document sharing and controlled download permissions",
      "Audit logging for sensitive access and administrative changes",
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
      {
        question:
          "Can a consulting firm automate project tasks and client approvals?",
        answer:
          "Yes. Configurable workflows can assign tasks, record milestones, route documents for review, track deadlines, and notify relevant stakeholders.",
      },
      {
        question:
          "Can professional service software integrate with existing CRM or accounting tools?",
        answer:
          "Integration may be possible through supported APIs, connectors, or approved data-exchange methods, depending on the capabilities of the existing platforms.",
      },
    ],
  },

  {
    id: "ind-18",
    slug: "media-entertainment",
    name: "Media, Publishing & Digital Content",
    category: "Media",
    overview:
      "Digital publishing websites, editorial platforms, content management systems, media catalogues, membership platforms, and performance-focused content experiences. Solutions can help publishing teams organize content, manage editorial approvals, improve discoverability, and deliver content efficiently across devices.",
    challenges: [
      "Large content volumes and complex publishing workflows",
      "Traffic fluctuations around breaking news or high-interest content",
      "Need for fast, mobile-friendly, crawlable content experiences",
      "Difficulty maintaining consistent metadata, categories, and editorial standards",
    ],
    opportunities: [
      "Headless or API-driven publishing architectures",
      "Structured content, metadata, and technical SEO",
      "Scalable content delivery and editorial approval workflows",
      "Centralized media libraries, search, and content organization",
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
      "Editor creates content -> Content enters the configured review and approval workflow -> Approved article or media item is published -> Optimized content is delivered to visitors -> Analytics and editorial insights inform future content decisions.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel APIs",
      "CDN Infrastructure",
      "Search / Content Systems",
    ],
    securityConsiderations: [
      "Editorial role permissions and publishing approvals",
      "Administrative account protection and secure authentication",
      "Content and media access controls",
      "Protection of private drafts and unpublished materials",
    ],
    verifiedCaseStudies: [
      "panvel-municipal-corporation-main-portal",
    ],
    faqs: [
      {
        question:
          "Can digital publishing websites be optimized for search engines and large content libraries?",
        answer:
          "Yes. Platforms can use structured content, semantic page architecture, internal linking, metadata, XML sitemaps, optimized media, caching, and performance-focused frontend delivery.",
      },
      {
        question:
          "Can a publishing platform support multiple editorial roles?",
        answer:
          "Yes. Permissions can be configured for writers, editors, reviewers, publishers, and administrators, with appropriate controls over drafts, approvals, and publication.",
      },
      {
        question:
          "Can a content platform handle high traffic volumes?",
        answer:
          "The architecture can be designed for expected traffic through caching, optimized database queries, efficient asset delivery, and suitable infrastructure. Actual capacity depends on workload, implementation, and hosting resources.",
      },
    ],
  },

  {
    id: "ind-19",
    slug: "it-ites-services",
    name: "IT & ITES Companies",
    category: "Technology & Telecom",
    overview:
      "Corporate websites, client portals, service platforms, project dashboards, CRM systems, and software solutions for IT and IT-enabled service organizations. Platforms can communicate technical capabilities, present case studies, capture leads, and streamline client and project workflows.",
    challenges: [
      "Generic websites that fail to communicate technical expertise and differentiation",
      "Distributed teams and projects requiring better visibility",
      "Difficulty presenting services, case studies, capabilities, and technical information consistently",
      "Disconnected lead management, project documentation, and client communication",
    ],
    opportunities: [
      "Authority-focused corporate websites and structured service pages",
      "Client portals and project collaboration platforms",
      "CRM, project workflows, lead capture, and internal automation",
      "Technical SEO, performance optimization, and content management",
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
      "Prospective client explores service and case-study pages -> Submits a project enquiry -> Sales or technical team evaluates the requirement -> Discovery and proposal workflows are initiated -> Follow-up and project handover are tracked through the internal platform.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Laravel / Node.js",
    ],
    securityConsiderations: [
      "Confidential client information and project records",
      "Role-based access to internal project data",
      "Secure document sharing and staging environments",
      "Protected administrative accounts and deployment credentials",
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
      {
        question:
          "Can an IT company use a client portal to manage project information?",
        answer:
          "Yes. A client portal can provide controlled access to project updates, documents, deliverables, support requests, and other approved information.",
      },
      {
        question:
          "Can a corporate website connect with an existing CRM?",
        answer:
          "Yes. Website enquiries can be sent to a compatible CRM through supported APIs, webhooks, or approved integration methods to help manage lead assignment and follow-up.",
      },
    ],
  },

  {
    id: "ind-20",
    slug: "startups-incubators",
    name: "Startups & Technology Ventures",
    category: "Innovation",
    overview:
      "MVP development, SaaS engineering, product prototypes, startup websites, investor-facing applications, and technology architecture support for new digital products. Solutions can help teams validate core product assumptions, prioritize features, and establish a foundation for iterative development.",
    challenges: [
      "Limited development resources and tight product-validation timelines",
      "Need to balance MVP scope with future scalability",
      "Unclear technical architecture during early product stages",
      "Changing requirements as customer feedback and business priorities evolve",
    ],
    opportunities: [
      "Rapid development of focused MVP products",
      "Scalable SaaS and business application foundations",
      "Technical documentation and architecture planning",
      "Iterative releases informed by user feedback and product priorities",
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
      "Founder or product team defines the business problem -> Product scope and user journeys are prioritized -> MVP architecture and core features are developed -> Product is released for feedback -> Insights guide subsequent improvements and feature releases.",
    technologyOptions: [
      "React",
      "TypeScript",
      "Laravel",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    securityConsiderations: [
      "Protection of startup intellectual property and confidential business information",
      "Secure authentication and authorization",
      "Tenant and customer data isolation where required",
      "Secure management of API keys, deployment credentials, and environments",
    ],
    verifiedCaseStudies: [
      "jett4-data-center-construction",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA help a startup build an MVP before full product development?",
        answer:
          "Yes. We can help define the initial scope, user journeys, architecture, core modules, integrations, and deployment requirements, then develop the MVP in prioritized milestones.",
      },
      {
        question:
          "Can an MVP be expanded into a larger SaaS product?",
        answer:
          "Yes. A well-planned architecture can support iterative expansion, although the appropriate approach depends on the original implementation, technical constraints, product requirements, and expected usage.",
      },
      {
        question:
          "Can startup products include subscription and account-management workflows?",
        answer:
          "Yes. Where required, SaaS applications can include user accounts, subscription plans, billing integrations, usage limits, administrative controls, and customer-management features.",
      },
    ],
  },

  {
    id: "ind-21",
    slug: "smes-enterprises",
    name: "SMEs & Enterprise Organizations",
    category: "Corporate",
    overview:
      "Custom software, ERP, CRM, workflow automation, dashboards, integrations, internal portals, and modernization services for established businesses and growing enterprises. Platforms can help connect departments, reduce repetitive work, improve operational visibility, and support business-specific processes.",
    challenges: [
      "Disconnected spreadsheets, SaaS tools, legacy applications, and departmental data",
      "Limited visibility into operational performance and pending tasks",
      "Technology systems that require excessive manual processes or customization",
      "Difficulty maintaining consistent workflows across departments and locations",
    ],
    opportunities: [
      "Centralized business software and management dashboards",
      "Custom workflow automation aligned with internal SOPs",
      "Modernization of legacy applications and integration of existing systems",
      "Operational reporting and controlled data sharing across departments",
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
      "Management identifies an operational bottleneck -> Existing processes and systems are assessed -> A digital workflow and implementation plan are designed -> Software modules and integrations are developed -> Teams use centralized workflows and reporting to manage the improved process.",
    technologyOptions: [
      "Laravel",
      "React",
      "PostgreSQL / MySQL",
      "Redis",
      "Docker",
    ],
    securityConsiderations: [
      "Role-based access to business and departmental data",
      "Audit trails for sensitive operational changes",
      "Secure integrations and protected administrative interfaces",
      "Backup, recovery, and business continuity planning",
      "Controlled access to reports, exports, and confidential documents",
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
      {
        question:
          "Can custom enterprise software integrate with existing ERP and CRM systems?",
        answer:
          "Yes. Integration may be possible through supported APIs, connectors, middleware, or approved data-exchange methods, depending on the existing systems and business requirements.",
      },
      {
        question:
          "Can enterprise software be introduced gradually instead of all at once?",
        answer:
          "Yes. A phased approach can prioritize high-value workflows, introduce integrations incrementally, and expand functionality based on operational feedback and implementation priorities.",
      },
    ],
  },
];