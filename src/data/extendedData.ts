import { ServiceItem, IndustryItem } from "@/types/adyanta";

/*
 * ADYANTA content principles:
 * - Lead with the customer's business problem and the service outcome.
 * - Keep every service and industry page distinct to reduce search-intent overlap.
 * - Use direct, answer-first FAQs for people and answer engines.
 * - Publish only verified project evidence, company facts, locations, and credentials.
 * - Treat SEO, AEO, and GEO as helpful-content and discoverability practices; never promise rankings.
 */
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
      "Custom software development for businesses that need purpose-built web applications, enterprise portals, internal systems, integrations, and workflows aligned with the way their teams actually operate.",
    overview:
      "ADYANTA Technologies provides custom software development for businesses and institutions that have outgrown spreadsheets, disconnected tools, or rigid off-the-shelf products. We design business-specific web applications, enterprise portals, internal operations systems, workflow platforms, SaaS products, and API-connected solutions. The work starts with understanding your users, departments, approval rules, data, and operational goals; the technology is selected to fit that context. This business-first approach helps organizations gain control over functionality, integrations, information flow, and future product development without adopting unnecessary complexity.",
    businessProblems: [
      "Off-the-shelf software that does not match specific business workflows",
      "Disconnected departments, spreadsheets, legacy applications, and duplicated data",
      "Recurring licensing costs with limited customization and integration flexibility",
    ],
    solution:
      "ADYANTA translates documented business requirements into modular software architecture, role-based access, reliable data models, APIs, integrations, background processing, automated tests, and deployment plans. We assess whether an existing product can be extended before recommending a custom build, then prioritize features into practical milestones with clear acceptance criteria and handover documentation.",
    features: [
      "Custom Enterprise Application Architecture",
      "Modular Monolith and Service-Oriented Architecture",
      "Role-Based Access Control and Audit Logging",
      "REST API Development and Integrations",
      "Automated Testing and CI/CD Workflows",
      "Business-Rule Mapping and Approval Workflow Design",
    ],
    benefits: [
      "Software aligned with actual business processes",
      "Greater control over features, integrations, and future enhancements",
      "Centralized operational data and improved workflow visibility",
      "Less dependence on rigid templates and manual workarounds",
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
      "Department-specific operations platforms that connect approvals, records, dashboards, documents, and management reporting.",
    ],
    deliverables: [
      "Production-ready application source code",
      "Database schema and migration assets",
      "Technical architecture documentation",
      "Deployment and operational documentation",
      "Prioritized implementation roadmap and acceptance criteria",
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
      {
        question: "What is custom software development, and when does a business need it?",
        answer: "Custom software is an application designed around a company's specific processes, users, data, and integrations. It is worth evaluating when standard tools create repeated work, cannot support required approval rules, or leave important systems disconnected. ADYANTA begins with workflow discovery before recommending a build.",
      },
      {
        question: "How does ADYANTA keep a custom software project aligned with business goals?",
        answer: "We map the business problem, users, current process, data, integrations, constraints, and desired outcome before defining scope. Features are prioritized into agreed milestones, validated against practical workflows, and documented so business stakeholders can review progress and make informed decisions.",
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
      "Laravel development for custom business applications, secure backend systems, REST APIs, admin panels, ERP and CRM modules, portals, and workflow-driven enterprise software.",
    overview:
      "ADYANTA Technologies builds and modernizes Laravel applications for organizations that need a dependable PHP backend for real business operations. Our Laravel development work can include enterprise web applications, admin dashboards, customer portals, ERP and CRM modules, REST APIs, queued jobs, integrations, and data-heavy workflows. We focus on clear application boundaries, validation, authorization, maintainable service layers, database performance, automated testing, and deployment readiness. The objective is not simply to deliver screens, but to create a backend that your team can operate, understand, and extend.",
    businessProblems: [
      "Difficult-to-maintain legacy PHP applications and tightly coupled code",
      "Slow database queries and inefficient data operations as usage grows",
      "Unreliable third-party integrations and background processing",
    ],
    solution:
      "We structure Laravel projects around the business domain using maintainable controllers and service layers, Form Requests, policies, events, jobs, queues, API resources, database indexes, caching where appropriate, and automated tests. Existing code is assessed before changes so that modernization, integration, or performance work can be planned without casually disrupting business-critical workflows.",
    features: [
      "Modern Laravel Application Architecture",
      "Eloquent ORM and Database Optimization",
      "Redis Queues, Jobs, and Caching",
      "REST API Development",
      "Feature, Unit, and Integration Testing",
      "Domain-Oriented Service Layers and Policy-Based Authorization",
    ],
    benefits: [
      "Maintainable backend architecture for long-term development",
      "Improved application performance and operational visibility",
      "Flexible foundations for APIs, admin panels, portals, and enterprise systems",
      "Backend changes that are easier to review, test, and extend",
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
      "Laravel-powered management systems with approval hierarchies, PDF/document workflows, role-specific dashboards, and operational reports.",
    ],
    deliverables: [
      "Production-ready Laravel application",
      "Database migrations and seeders",
      "API documentation and collections",
      "Deployment configuration",
      "Critical workflow tests and Laravel deployment notes",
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
      {
        question: "What types of business applications can ADYANTA build with Laravel?",
        answer: "Laravel can power custom admin panels, ERP and CRM modules, employee portals, service-request systems, workflow applications, partner portals, SaaS backends, and REST APIs. The right scope depends on the business rules, integrations, security needs, and expected workload.",
      },
      {
        question: "Can ADYANTA improve an existing Laravel application instead of rebuilding it?",
        answer: "Yes. We can review the current Laravel and PHP versions, dependencies, database queries, authorization, architecture, integrations, and deployment setup. Based on the findings, the work can focus on targeted fixes, refactoring, feature development, or a phased upgrade.",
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
      "Modern PHP development for business websites, backend applications, APIs, integrations, automation workers, and phased modernization of legacy PHP systems.",
    overview:
      "ADYANTA Technologies develops and maintains modern PHP software for organizations that rely on custom backend logic, data processing, integrations, or established PHP applications. We work with object-oriented design, Composer-managed dependencies, secure database access, reusable components, background tasks, testing, and performance profiling. For legacy systems, we first understand how the application supports day-to-day operations, then plan refactoring or upgrades around compatibility, business continuity, and data integrity. This keeps the modernization decision grounded in business value rather than technology fashion.",
    businessProblems: [
      "Legacy PHP applications running on unsupported versions or frameworks",
      "Unstructured backend code with limited automated test coverage",
      "Slow batch jobs, repeated database operations, and difficult maintenance",
    ],
    solution:
      "We assess the runtime, packages, code structure, database interactions, security controls, and operational dependencies before building or modernizing PHP components. Improvements can include service separation, strict typing where suitable, dependency updates, safer queries, automated tests, background processing, and documented release steps.",
    features: [
      "Modern Object-Oriented PHP",
      "Strict Typing and Static Analysis",
      "PSR-Oriented Development",
      "CLI and Background Automation",
      "Database and Application Performance Optimization",
      "Runtime, Dependency, and Compatibility Assessment",
    ],
    benefits: [
      "Improved code maintainability and developer productivity",
      "More predictable backend performance",
      "A stronger foundation for APIs, integrations, and future modernization",
      "A controlled modernization path without an unnecessary full rebuild",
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
      "PHP-based back-office applications and scheduled data-processing tools that support existing business operations.",
    ],
    deliverables: [
      "Production-ready PHP codebase",
      "Automated test suite",
      "Migration and deployment assets",
      "Technical modernization documentation",
      "PHP dependency and runtime upgrade plan",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA migrate an old PHP application to a modern PHP environment?",
        answer:
          "Yes. We can assess the legacy application and plan dependency upgrades, code refactoring, database compatibility work, security remediation, testing, and staged deployment according to the application's complexity.",
      },
      {
        question: "Can ADYANTA modernize a legacy PHP website or application?",
        answer: "Yes. We can assess the current PHP version, framework, dependencies, database, integrations, and business-critical features, then recommend a phased plan. The scope may include security fixes, refactoring, compatibility upgrades, testing, and controlled deployment.",
      },
      {
        question: "When should a business choose modern PHP development?",
        answer: "Modern PHP is suitable when an organization needs server-side business logic, database-driven websites, APIs, portals, or backend automation. Technology selection should consider the existing codebase, team capability, integrations, security requirements, and long-term maintenance needs.",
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
      "React and TypeScript development for responsive business portals, enterprise dashboards, customer applications, SaaS interfaces, and data-driven web products.",
    overview:
      "ADYANTA Technologies develops React and TypeScript user interfaces for businesses that need clear, responsive, and maintainable digital products. Projects can include enterprise dashboards, customer and partner portals, SaaS interfaces, B2B applications, administrative tools, and API-connected web experiences. We organize the interface around user roles and real tasks, with reusable components, typed data contracts, accessible interaction patterns, responsive layouts, and performance-conscious rendering. Frontend architecture is planned to work cleanly with the required backend and business workflows.",
    businessProblems: [
      "Slow or inconsistent user interfaces across devices",
      "Runtime JavaScript issues caused by weak type safety and unstructured frontend code",
      "Repeated UI patterns without a consistent component system",
    ],
    solution:
      "We define page hierarchy, component boundaries, navigation, form states, data contracts, accessibility requirements, and responsive behavior before implementation. React components are integrated with approved APIs and include loading, empty, validation, and error states so that users receive understandable feedback throughout important business journeys.",
    features: [
      "Strict TypeScript Application Structure",
      "Reusable Component Architecture",
      "Responsive Mobile-First UI",
      "Accessible Interaction Patterns",
      "Code Splitting and Frontend Performance Optimization",
      "Accessible Component and Responsive Form Systems",
    ],
    benefits: [
      "Consistent and maintainable user interfaces",
      "Better developer feedback through static typing",
      "Scalable frontend architecture for growing applications",
      "Consistent user journeys across mobile, tablet, and desktop",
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
      "Role-specific operational dashboards for managers, field teams, customers, and internal administrators.",
    ],
    deliverables: [
      "Reusable React component system",
      "TypeScript source and interfaces",
      "Production-optimized frontend build",
      "Frontend architecture documentation",
      "Reusable component and frontend integration documentation",
    ],
    faqs: [
      {
        question: "Why use TypeScript for large React applications?",
        answer:
          "TypeScript can identify many interface, state, and data contract issues during development and improve maintainability as an application grows across multiple modules and developers.",
      },
      {
        question: "What can a React and TypeScript development team build for a business?",
        answer: "React and TypeScript can be used for customer portals, admin dashboards, SaaS products, internal tools, reporting interfaces, and interactive business applications. ADYANTA maps the interface to user tasks and integrates it with the backend APIs and permissions required by the project.",
      },
      {
        question: "Can a React frontend connect to an existing Laravel or PHP backend?",
        answer: "Yes. A React frontend can communicate with an existing backend through suitable REST APIs or other supported interfaces. The integration requires agreed request and response contracts, authentication, authorization, error handling, and compatible data structures.",
      },
    ],
    relatedServices: [
      "web-development",
      "custom-software-development",
      "api-development",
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
      "Enterprise web development for high-quality corporate websites, business portals, custom web applications, CMS platforms, and search-ready digital experiences that generate qualified enquiries.",
    overview:
      "ADYANTA Technologies delivers enterprise web development for companies that need more than a brochure website. We plan and build corporate websites, service and product platforms, customer portals, content-managed websites, and custom web applications around audience needs and business objectives. The project combines information architecture, responsive UX, secure forms, content management, backend workflows, analytics readiness, technical SEO, and clear enquiry paths. Service pages and industry content are organized around distinct user intent so visitors can understand what the business does, who it serves, and how to take the next step.",
    businessProblems: [
      "Generic templates that do not reflect an organization's products or expertise",
      "Poor website performance and mobile usability",
      "Websites that provide information but lack structured enquiry and conversion workflows",
    ],
    solution:
      "We connect business positioning and information architecture with accessible interface design, semantic page structure, responsive development, CMS workflows, secure enquiry forms, API integrations, analytics readiness, and technical SEO checks. Important content is delivered as crawlable text, internal links connect related pages, and structured data is used only when it accurately describes visible page content.",
    features: [
      "Custom Corporate Website Architecture",
      "Technical SEO and Structured Data Support",
      "Responsive and Accessible UI",
      "CMS and Content Management",
      "Lead Forms, WhatsApp, and CRM Integrations",
      "Search-Intent-Led Page and Content Architecture",
    ],
    benefits: [
      "Clearer presentation of products and services",
      "Better user experience across mobile and desktop",
      "A stronger technical foundation for organic search visibility",
      "A clearer route from service discovery to a qualified business enquiry",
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
      "Corporate websites that connect service discovery, project evidence, industry solutions, FAQs, and sales enquiry routing.",
    ],
    deliverables: [
      "Production-ready website or web application",
      "CMS and content management setup",
      "SEO and technical documentation",
      "Deployment-ready source repository",
      "Page hierarchy, redirect mapping, and SEO launch checklist",
    ],
    faqs: [
      {
        question:
          "Can ADYANTA build an SEO-friendly website from scratch?",
        answer:
          "Yes. SEO considerations can be incorporated into information architecture, page hierarchy, semantic markup, internal links, metadata, structured data, performance, indexability, and content organization from the beginning.",
      },
      {
        question: "What should an enterprise website include to support business growth?",
        answer: "An effective enterprise website should explain the company's services, target industries, capabilities, process, relevant project evidence, and contact route. It should also be mobile-friendly, accessible, fast, easy to navigate, and technically structured so people and search engines can understand its pages.",
      },
      {
        question: "Can ADYANTA rebuild a website without losing its existing search visibility?",
        answer: "A redesign can be planned to protect existing URLs and search equity through URL mapping, relevant redirects, content review, canonical checks, sitemap updates, and pre- and post-launch testing. No migration can guarantee unchanged rankings, so Search Console monitoring is important.",
      },
    ],
    relatedServices: [
      "react-development",
      "technical-seo",
      "custom-software-development",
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
      "Android and iOS app development for field operations, logistics, customer self-service, workforce tools, inspections, and business applications connected to enterprise systems.",
    overview:
      "ADYANTA Technologies develops business mobile applications for organizations that need employees, customers, drivers, technicians, or field teams to complete work away from a desktop. Mobile solutions can support Android and iOS experiences, secure sign-in, GPS and camera features, push notifications, API integration, and offline-capable workflows where the use case requires them. We design around the actual field task, device conditions, connectivity, data sensitivity, and synchronization rules so that mobile activity remains connected to the organization's wider operations.",
    businessProblems: [
      "Mobile applications that perform poorly on lower-end devices or unreliable networks",
      "Loss of field data when internet connectivity becomes unavailable",
      "Separate development and maintenance overhead across Android and iOS codebases",
      "Limited integration between mobile workflows and existing enterprise systems",
    ],
    solution:
      "We map mobile user journeys, device permissions, data that must be available offline, synchronization rules, conflict handling, and backend dependencies before choosing the implementation approach. The app is then tested across supported screen sizes and network conditions, with secure authentication, validation, recovery behavior, and release documentation.",
    features: [
      "Offline-Capable Application Workflows",
      "GPS, Camera & Device Integration",
      "API-Based Data Synchronization",
      "Push Notifications",
      "Secure Authentication & Access Control",
      "Responsive Mobile User Interfaces",
      "Android & iOS Deployment Support",
      "Offline State, Sync, and Device Permission Design",
    ],
    benefits: [
      "Improved field productivity and data collection",
      "More reliable workflows in areas with inconsistent connectivity",
      "Centralized synchronization with existing enterprise systems",
      "A consistent mobile experience across supported devices",
      "Reduced manual reporting and duplicate data entry",
      "More dependable field workflows under real connectivity conditions",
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
      "Field inspection, driver operations, service visits, attendance, proof-of-delivery, and on-site data collection applications.",
    ],
    deliverables: [
      "Android and/or iOS application build",
      "Mobile UI and application source code",
      "Backend API integration",
      "Application configuration and environment documentation",
      "Testing and release support",
      "Device testing matrix and mobile release handover notes",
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
      {
        question: "Can a business mobile app work without an internet connection?",
        answer: "Selected workflows can be designed for offline use by storing approved data locally and synchronizing changes when connectivity returns. Offline behavior, conflict resolution, encryption, and the type of information stored must be planned around the business and security requirements.",
      },
      {
        question: "Can one mobile application support both Android and iOS?",
        answer: "Cross-platform development can support Android and iOS from a shared codebase when the requirements fit. Device-specific features, performance needs, store policies, and platform integrations are evaluated before the technology is selected.",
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
      "Custom ERP software development for manufacturing, distribution, and service businesses covering inventory, procurement, production, sales, approvals, finance workflows, and MIS reporting.",
    overview:
      "ADYANTA Technologies develops custom ERP software for organizations that need departments and operational records connected through a common system. ERP modules can cover inventory, warehouse movements, purchasing, vendors, production, sales, finance-related workflows, approvals, documents, and management information systems. Instead of forcing a business to change every procedure to fit a generic package, we map its master data, approval matrix, stock rules, reporting needs, and integration constraints before defining the modules. The result is a phased ERP roadmap aligned with actual business operations.",
    businessProblems: [
      "Multiple spreadsheets and disconnected departmental systems",
      "Limited visibility into inventory, purchasing, production, and daily operations",
      "Standard ERP software that requires extensive customization to fit business processes",
      "Manual approvals, duplicate records, and inconsistent operational reporting",
    ],
    solution:
      "We translate approved SOPs and department workflows into modular ERP features with controlled master data, transactional records, role-based permissions, approval states, audit history, reports, and integration points. High-priority modules are sequenced around business dependencies, data migration needs, and user readiness, with validation before each rollout.",
    features: [
      "Inventory & Warehouse Management",
      "Purchase & Vendor Management",
      "Production & Workflow Modules",
      "Sales & Order Management",
      "Role-Based Approvals",
      "Business MIS & Reporting",
      "Audit Trails & Document Generation",
      "Department-Wise Module and Approval Matrix Design",
    ],
    benefits: [
      "Centralized business data and operational visibility",
      "Better consistency across departments",
      "ERP workflows aligned with actual organizational processes",
      "Improved traceability of transactions and approvals",
      "More structured management reporting and decision-making",
      "Operational records and reporting aligned with approved business rules",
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
      "Integrated purchase-to-pay, order-to-dispatch, inventory reconciliation, production tracking, and branch-level reporting workflows.",
    ],
    deliverables: [
      "Custom ERP web application",
      "Configured modules, roles, and permissions",
      "Data import and migration utilities where required",
      "Business reports and document templates",
      "ERP administration and user documentation",
      "Module rollout plan and master-data mapping",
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
      {
        question: "What is custom ERP software, and how is it different from ready-made ERP?",
        answer: "Custom ERP software is designed or configured around a company's departments, processes, approval rules, and reporting needs. Compared with a fixed package, it can provide more control over workflow fit and integrations, but the cost, scope, and maintenance implications should be assessed before selection.",
      },
      {
        question: "Can ADYANTA implement ERP modules in phases?",
        answer: "Yes. A phased ERP rollout can start with the highest-priority workflows and add connected modules over time. Data ownership, shared master records, integration dependencies, user training, and reporting consistency should be planned before the first release.",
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
      "Custom CRM development for B2B and service businesses that need lead capture, enquiry assignment, sales pipelines, follow-up automation, quotations, and customer activity tracking.",
    overview:
      "ADYANTA Technologies builds CRM software that helps sales and service teams manage enquiries from first contact through follow-up and opportunity closure. A custom CRM can connect website forms, approved messaging channels, referral sources, sales representatives, quotation workflows, customer records, and performance dashboards. We define the organization's lead stages, ownership rules, qualification fields, territories, reminders, and reporting requirements before implementation. This gives management a clearer view of the enquiry pipeline while helping teams work from consistent customer information.",
    businessProblems: [
      "Customer enquiries scattered across email, spreadsheets, phone calls, and messaging platforms",
      "Limited visibility into lead ownership, response time, and follow-up status",
      "Inconsistent sales processes and weak lead-source attribution",
      "Difficulty measuring pipeline movement and team performance",
    ],
    solution:
      "We configure lead capture, deduplication, assignment rules, activity history, pipeline stages, reminders, quotations, permissions, and dashboards around the existing sales process. Supported website forms and external systems can be connected through approved APIs or webhooks, with source attribution and follow-up responsibilities recorded consistently.",
    features: [
      "Lead & Opportunity Pipelines",
      "Lead Source & Campaign Attribution",
      "Follow-Up Reminders & Activity History",
      "Quotation & Proposal Workflows",
      "Lead Assignment & Ownership Rules",
      "Sales Performance Dashboards",
      "API & Communication Integrations",
      "Lead Ownership, Source Attribution, and Follow-Up Rules",
    ],
    benefits: [
      "Centralized visibility into leads and opportunities",
      "More consistent follow-up and enquiry handling",
      "Better understanding of lead sources and sales activity",
      "Improved accountability across sales teams",
      "Reduced manual reporting and duplicate data entry",
      "Clearer accountability from first enquiry to sales handover",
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
      "Industrial RFQ management and real-estate enquiry-to-site-visit tracking with ownership and follow-up history.",
    ],
    deliverables: [
      "Custom CRM application",
      "Lead import and export utilities where required",
      "API and webhook integrations",
      "Configured sales stages and workflows",
      "CRM administration and user documentation",
      "Configured pipeline stages and lead-routing documentation",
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
      {
        question: "What business processes can a custom CRM automate?",
        answer: "A CRM can organize enquiry capture, lead assignment, qualification, follow-up reminders, sales stages, quotations, customer communication, and pipeline reporting. The automation rules should reflect the company's real sales process rather than impose generic stages.",
      },
      {
        question: "Can ADYANTA connect a website enquiry form or WhatsApp Business workflow to a CRM?",
        answer: "Yes, when the relevant platform and account provide supported APIs or approved integration methods. The integration can route enquiry details into the CRM, apply assignment rules, and preserve source and activity information subject to consent and privacy requirements.",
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
      "HRMS and workforce management software for employee records, attendance, leave, shifts, payroll inputs, approvals, documents, and employee self-service.",
    overview:
      "ADYANTA Technologies develops HRMS and workforce software for companies managing employees across offices, branches, plants, service teams, or distributed locations. A tailored platform can bring together employee profiles, attendance, shifts, leave, payroll inputs, documents, approvals, notifications, and self-service requests. We map HR policies, employee categories, attendance sources, approval hierarchies, and reporting requirements before implementing the rules. This helps HR and operations teams work from consistent records while retaining the controls required for sensitive employee information.",
    businessProblems: [
      "Manual attendance tracking and leave management",
      "Time-consuming payroll preparation and employee document administration",
      "Disconnected employee records across departments or branches",
      "Limited visibility into shifts, workforce availability, and approval status",
    ],
    solution:
      "We build configurable employee and workforce modules with policy-based validation, role-specific access, approval histories, attendance integrations where supported, document controls, and reports. Payroll-related features are scoped to the agreed requirement, and statutory calculations are reviewed against applicable local rules rather than assumed from a generic template.",
    features: [
      "Employee Lifecycle Management",
      "Attendance & Shift Management",
      "Leave & Approval Workflows",
      "Payroll Input Management",
      "Employee Self-Service Portal",
      "Employee Document Management",
      "HR Reports & Workforce Dashboards",
      "Policy-Based Attendance, Leave, and Shift Rules",
    ],
    benefits: [
      "Centralized employee and workforce records",
      "Reduced manual administrative work",
      "Improved visibility into attendance, leave, and shifts",
      "More consistent HR approval workflows",
      "Better access to workforce reports and employee information",
      "More consistent handling of employee requests and approvals",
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
      "Multi-location workforce operations with attendance regularization, shift allocation, leave approvals, and employee document tracking.",
    ],
    deliverables: [
      "Custom HRMS application",
      "Employee and workforce management modules",
      "Attendance and device integration layer where required",
      "Role and permission configuration",
      "HR administration and user documentation",
      "HR policy configuration and role-permission matrix",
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
      {
        question: "What features should a business HRMS include?",
        answer: "A business HRMS may include employee records, departments, attendance, leave, shifts, payroll inputs, documents, approvals, notifications, and employee self-service. The required modules depend on the organization's HR policies, workforce structure, and existing systems.",
      },
      {
        question: "Can HRMS software integrate with biometric attendance devices?",
        answer: "Integration may be possible when the device or its management software provides a compatible API, SDK, database interface, or supported export format. The exact device model and data access method must be assessed before confirming integration scope.",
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
      "SaaS application development for subscription products, multi-tenant business platforms, customer dashboards, account administration, usage controls, and API-driven services.",
    overview:
      "ADYANTA Technologies engineers SaaS platforms for founders and businesses turning a repeatable service or workflow into a software product. SaaS development can include product discovery, multi-tenant architecture, customer onboarding, account administration, plan and entitlement logic, subscription integrations, dashboards, APIs, usage visibility, and operational monitoring. We make tenancy and data-isolation decisions early, then prioritize a reliable core product before adding optional modules. This approach connects product goals with the engineering, security, billing, and support requirements of a software business.",
    businessProblems: [
      "Poor tenant isolation in early-stage SaaS architecture",
      "Complex subscription, plan, entitlement, and usage management",
      "Infrastructure architecture that becomes difficult to operate as customer numbers grow",
      "Limited visibility into platform usage, errors, and customer activity",
    ],
    solution:
      "We define tenant boundaries, roles, data access, subscription states, feature entitlements, onboarding, billing integration requirements, and expected workloads before selecting the architecture. Core product journeys are developed in stages with automated tests, monitoring, backup planning, and documentation for ongoing product operations.",
    features: [
      "Multi-Tenant Application Architecture",
      "Subscription & Plan Management",
      "Feature Entitlement & Permission Controls",
      "Customer Self-Service Administration",
      "Usage & Platform Reporting",
      "API Integration & Webhooks",
      "Operational Monitoring & Backup Planning",
      "Tenant Isolation and Subscription Entitlement Controls",
    ],
    benefits: [
      "A maintainable architecture for growing customer volumes",
      "Clear separation of customer data and permissions",
      "Flexible product plans and feature expansion",
      "Improved visibility into platform usage and operations",
      "A foundation for ongoing product development",
      "A product foundation that accounts for customer separation and plan rules",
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
      "Industry-specific SaaS products for workflow management, customer portals, reporting, and recurring business services.",
    ],
    deliverables: [
      "Production-ready SaaS application within the agreed scope",
      "Tenant and administrative management",
      "Subscription integration support where required",
      "API and integration documentation",
      "Technical architecture and deployment documentation",
      "Tenant model and subscription workflow documentation",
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
      {
        question: "What is multi-tenant SaaS application development?",
        answer: "Multi-tenant SaaS is a software model in which one application serves multiple customer organizations while keeping their data and permissions appropriately separated. The design may use tenant-scoped records, isolated schemas, or separate databases depending on risk, scale, and operational needs.",
      },
      {
        question: "Can ADYANTA build an MVP and expand it into a SaaS product?",
        answer: "Yes. A focused MVP can validate the core customer problem and product workflow before additional modules, plans, analytics, and integrations are introduced. The architecture should still account for tenant isolation, data ownership, and the likely direction of product growth.",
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
      "Business AI and machine learning development for document extraction, classification, computer vision, anomaly detection, forecasting, and workflow-integrated automation.",
    overview:
      "ADYANTA Technologies develops applied AI and machine learning solutions for organizations with a clearly defined operational problem and usable data. Potential applications include document OCR and extraction, image analysis, classification, anomaly detection, forecasting, and decision-support workflows. We begin by checking data quality, process suitability, privacy, measurable success criteria, and the cost of incorrect outputs. Models are integrated into business applications through APIs or controlled processing pipelines, with evaluation, exception handling, and human review included where the use case requires them.",
    businessProblems: [
      "Large volumes of manual document processing and data extraction",
      "Difficulty identifying patterns, anomalies, or classification signals at scale",
      "Operational teams spending excessive time on repetitive analysis",
      "Limited ability to turn existing business data into actionable insights",
    ],
    solution:
      "We assess the process and available data, establish a baseline, select an appropriate model or service, and build a testable processing pipeline. Output quality is evaluated against representative examples and business-specific criteria; deployment includes access controls, logging, fallback handling, and human review for decisions where model errors could have material consequences.",
    features: [
      "Document OCR & Data Extraction",
      "Classification & Categorization",
      "Anomaly Detection",
      "Predictive Model Integration",
      "Computer Vision Integration",
      "Private or Controlled AI Inference Options",
      "Model Evaluation & Monitoring",
      "Model Evaluation, Exception Handling, and Human Review",
    ],
    benefits: [
      "Automation of repetitive data-processing tasks",
      "Faster analysis of large document and operational datasets",
      "AI capabilities integrated directly into existing business workflows",
      "More consistent processing of suitable repetitive tasks",
      "Better visibility into model performance and limitations",
      "AI adoption based on measured use-case performance rather than assumptions",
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
      "Invoice and form data extraction, document classification, industrial visual inspection, and exception detection in business records.",
    ],
    deliverables: [
      "AI or ML service implementation",
      "Model training or inference integration where required",
      "Evaluation and testing documentation",
      "Application and API integration layer",
      "Deployment and operational documentation",
      "Evaluation examples, limitations, and monitoring notes",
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
      {
        question: "Which business problems are suitable for AI and machine learning?",
        answer: "AI is most useful when a defined task involves repeatable patterns, sufficient usable data, and a measurable outcome—for example document extraction, image classification, anomaly detection, or forecasting. Suitability should be tested before committing to a production model.",
      },
      {
        question: "Can AI be integrated into an existing ERP, CRM, or business application?",
        answer: "Yes. AI capabilities can be exposed through APIs, background jobs, or controlled data pipelines and connected to existing applications. Data permissions, output validation, monitoring, privacy, and human oversight should be included in the integration design.",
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
      "Business AI chatbot development for websites and portals, using approved company knowledge to answer questions, qualify enquiries, capture leads, and hand conversations to people.",
    overview:
      "ADYANTA Technologies builds AI chatbots and virtual assistants for businesses that want visitors and customers to find relevant information without losing access to human support. A chatbot can use approved service, product, policy, and support content to answer common questions, guide users, qualify enquiries, and route requests to the right team. We design knowledge retrieval, fallback responses, lead capture, multilingual requirements, privacy controls, and escalation rules together so that the assistant does not present unsupported information as company fact.",
    businessProblems: [
      "Website visitors needing answers outside office hours",
      "Support teams repeatedly answering common product or service questions",
      "Uncontrolled chatbot responses that may provide incorrect business information",
      "Missed sales enquiries and inconsistent lead qualification",
    ],
    solution:
      "We organize trusted business content, connect retrieval and conversation services, define the chatbot's permitted scope, and test responses against real customer questions. The implementation can include a website widget, approved CRM or messaging integrations, analytics, fallback handling, and a clear human handoff for unanswered or sensitive requests.",
    features: [
      "Grounded Knowledge Base Retrieval",
      "Response Guardrails & Fallback Handling",
      "Lead Capture Within Conversations",
      "Human Handoff Workflows",
      "Multilingual Conversation Support",
      "Conversation History & Analytics",
      "CRM and Business API Integration",
      "Knowledge-Grounded Responses and Explicit Fallback Paths",
    ],
    benefits: [
      "Faster answers to repetitive customer questions",
      "Better capture of high-intent enquiries",
      "Clearer escalation from automated support to human teams",
      "More consistent responses based on approved business information",
      "Reduced repetitive workload for customer support teams",
      "A clearer distinction between supported answers and questions needing people",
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
      "Product and technical catalogue assistants that collect relevant requirements before routing an RFQ to a sales team.",
    ],
    deliverables: [
      "Embeddable chatbot interface",
      "Knowledge-base integration",
      "Conversation and transcript infrastructure where required",
      "CRM or human-handoff integration",
      "Chatbot configuration and usage documentation",
      "Approved knowledge-source inventory and escalation rules",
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
      {
        question: "How does a business AI chatbot answer from company-approved information?",
        answer: "The chatbot can retrieve relevant passages from a curated knowledge base containing approved services, products, policies, and support material. It should state limitations, ask for clarification when needed, and hand off questions that are outside its supported information.",
      },
      {
        question: "Can an AI chatbot qualify sales enquiries and send them to a CRM?",
        answer: "Yes. A chatbot can ask relevant qualification questions, collect consent-based contact details, summarize the requirement, and submit it to a compatible CRM or enquiry workflow through an approved integration.",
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
      "Business process automation for approvals, task assignment, notifications, document handling, recurring operations, and data movement across connected business systems.",
    overview:
      "ADYANTA Technologies designs business workflow automation for organizations where work is delayed by email chains, spreadsheets, repeated data entry, or unclear approval ownership. Automated workflows can route requests, validate information, assign tasks, generate documents, send notifications, escalate pending actions, and synchronize approved data across systems. We document the existing process and its exceptions before digitizing it, so automation reflects the organization's actual rules instead of simply moving a manual problem into software.",
    businessProblems: [
      "Employees repeating the same data-entry and approval tasks",
      "Business processes dependent on email chains and spreadsheets",
      "Limited visibility into pending approvals and operational bottlenecks",
      "Information being re-entered manually across multiple applications",
    ],
    solution:
      "We model business states, roles, entry conditions, approval logic, deadlines, exceptions, and system dependencies before development. The resulting workflows use controlled transitions, validation, audit history, queues or scheduled jobs where appropriate, retry safeguards, and operational alerts so teams can understand what happened and recover from failures.",
    features: [
      "Approval & State-Based Workflows",
      "Webhook and Event Triggers",
      "Automated Document Generation",
      "Notification & Escalation Rules",
      "Audit Trails & Process Logs",
      "Scheduled and Background Jobs",
      "Cross-System Data Synchronization",
      "State-Based Workflow and Exception Handling",
    ],
    benefits: [
      "Less repetitive administrative work",
      "Better visibility into operational status",
      "More consistent execution of repeatable processes",
      "Improved traceability of approvals and process changes",
      "Reduced manual data transfer between connected systems",
      "More visible ownership of pending, approved, rejected, and failed tasks",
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
      "Purchase approvals, service requests, employee onboarding, document review, and inter-department task escalation.",
    ],
    deliverables: [
      "Workflow automation services",
      "Integration and webhook configuration",
      "Approval and notification rules",
      "Operational monitoring and error handling",
      "Workflow and administration documentation",
      "Workflow state map and operational recovery guidance",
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
      {
        question: "What business processes should be automated first?",
        answer: "Start with a process that is frequent, rules-based, measurable, and currently creates avoidable delay or re-entry. Map its owners, inputs, approvals, exceptions, and downstream systems before deciding whether automation will improve the outcome.",
      },
      {
        question: "Can workflow automation keep human approval in the process?",
        answer: "Yes. Automation can prepare and route a request, then pause for an authorized person to approve, reject, or return it. The decision, timestamp, responsible user, and next workflow state can be recorded for traceability.",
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
      "REST API development and backend integration services for websites, mobile applications, ERP, CRM, SaaS products, partner systems, and third-party platforms.",
    overview:
      "ADYANTA Technologies develops APIs that allow business applications to exchange information through documented and controlled interfaces. API projects can support mobile apps, customer portals, enterprise platforms, partner integrations, payment services, and SaaS products. We define resources, request and response formats, authentication, authorization, validation, versioning, error handling, rate controls, and documentation so internal and external systems can integrate consistently. Microservices are introduced only when independent deployment, scaling, or ownership requirements justify their operational cost.",
    businessProblems: [
      "Undocumented APIs that are difficult for development teams to consume",
      "Inconsistent endpoint behavior across web and mobile applications",
      "Weak authentication, validation, or traffic controls on public-facing APIs",
      "Tightly coupled backend components that are difficult to maintain",
    ],
    solution:
      "We design API contracts around the business resources and consumers, implement secure access and validation, and test expected and failure scenarios. The service layer includes structured error responses, logging, documentation, and integration tests; architecture remains as simple as practical for the workload and team operating it.",
    features: [
      "Versioned REST API Architecture",
      "OAuth / JWT / API Key Authentication",
      "Rate Limiting & Input Validation",
      "OpenAPI / Swagger Documentation",
      "Automated API Testing",
      "Webhook & Third-Party Integrations",
      "Logging & Performance Monitoring",
      "Versioned API Contracts and Consistent Error Responses",
    ],
    benefits: [
      "Consistent integration between digital products",
      "Easier mobile, partner, and third-party integration",
      "Better maintainability of application services",
      "Improved visibility into API errors and performance",
      "Clearer contracts for internal and external developers",
      "More predictable integration behavior for internal and partner teams",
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
      "Secure API layers connecting web applications, mobile apps, partner portals, and existing ERP or CRM records.",
    ],
    deliverables: [
      "Production API services",
      "OpenAPI or Postman documentation",
      "API authentication and integration configuration",
      "Automated tests for critical endpoints",
      "API deployment and maintenance documentation",
      "OpenAPI or Postman specifications for agreed endpoints",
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
      {
        question: "What is the difference between API development and system integration?",
        answer: "API development creates the interfaces through which software exposes or consumes data and functions. System integration connects those interfaces and other supported mechanisms into a working data flow between applications. A project may need one or both.",
      },
      {
        question: "Does every business application need microservices?",
        answer: "No. A modular monolith or well-structured single application is often easier to build and operate. Microservices are useful when independent scaling, deployments, team ownership, or isolation needs justify the added infrastructure and monitoring complexity.",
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
      "Cloud and server infrastructure services for application hosting, Linux administration, Docker, deployment, monitoring, SSL, backups, recovery, and operational security.",
    overview:
      "ADYANTA Technologies plans and configures infrastructure for websites, APIs, databases, and business applications across suitable cloud, dedicated, private, or on-premise environments. The work considers application workload, hosting constraints, security controls, deployment frequency, backup and recovery, monitoring, and operating cost. Rather than choosing infrastructure by trend, we match the environment to the application's requirements and the team's ability to maintain it, then document the operational procedures needed after launch.",
    businessProblems: [
      "Unreliable server environments and avoidable deployment failures",
      "Manual deployments that create inconsistent production states",
      "Insufficient backups, monitoring, or recovery procedures",
      "Infrastructure costs and resource usage that are difficult to track",
    ],
    solution:
      "We assess the application and hosting environment, configure the required Linux services and network controls, prepare SSL and access policies, and establish deployment, monitoring, backup, and recovery procedures. Docker and cloud services are used when they solve a real portability or operations need; backup restoration and release procedures are validated rather than merely configured.",
    features: [
      "Cloud and Dedicated Server Deployment",
      "Docker-Based Application Hosting",
      "Automated CI/CD Deployment",
      "Backup & Recovery Configuration",
      "Infrastructure Monitoring & Alerting",
      "SSL and Server Security Hardening",
      "Capacity and Resource Monitoring",
      "Backup Restoration and Infrastructure Recovery Checks",
    ],
    benefits: [
      "More predictable deployment and server operations",
      "Improved visibility into application and infrastructure health",
      "Better backup and recovery readiness",
      "Infrastructure aligned with application workload",
      "More structured server maintenance and operational procedures",
      "Better operational readiness beyond simply provisioning a server",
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
      "Production hosting and migration for Laravel, React, API, database, and enterprise portal workloads.",
    ],
    deliverables: [
      "Configured application infrastructure",
      "Deployment and CI/CD setup where required",
      "Backup and recovery procedures",
      "Monitoring and alert configuration",
      "Infrastructure documentation and operational runbooks",
      "Infrastructure runbook and backup-recovery checklist",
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
      {
        question: "Can ADYANTA deploy business applications on a client's own server or cloud account?",
        answer: "Yes. Deployment can be prepared for an approved client-owned cloud account, dedicated server, private environment, or on-premise infrastructure when access and platform requirements permit. Ownership, credentials, backup responsibilities, and support boundaries should be agreed before deployment.",
      },
      {
        question: "What should a business check before moving an application to cloud hosting?",
        answer: "Review application compatibility, database size, storage, network access, security, expected traffic, recurring cost, backups, downtime tolerance, and recovery objectives. A migration plan should include testing, data validation, DNS and SSL changes, and a rollback option where feasible.",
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
      "DevOps and CI/CD automation for repeatable software builds, automated tests, secure deployments, release approvals, environment management, and rollback planning.",
    overview:
      "ADYANTA Technologies implements DevOps automation for development teams that want safer, more repeatable releases and clearer deployment history. CI/CD pipelines can connect source control, code checks, automated tests, build artifacts, environment configuration, staging, production deployment, notifications, and release approvals. We design the pipeline around the team's repository, hosting model, testing maturity, and risk tolerance. The aim is controlled delivery—not pushing every change to production without review.",
    businessProblems: [
      "Manual file uploads and error-prone server changes",
      "Production bugs caused by inconsistent testing or deployment procedures",
      "Slow release processes that make software updates difficult to manage",
      "Limited visibility into deployment failures and release history",
    ],
    solution:
      "We define the branch and release strategy, automate the checks that matter to the project, protect secrets, and introduce environment-specific deployment steps. Health checks, backups, migration safeguards, approval gates, and rollback procedures are included according to the application's architecture and the reversibility of its data changes.",
    features: [
      "Automated Build & Test Pipelines",
      "Environment-Based Deployments",
      "Deployment Automation",
      "Rollback & Failure Handling",
      "Release Monitoring & Notifications",
      "Secrets and Environment Configuration",
      "Deployment Approval Controls",
      "Release Approval Gates and Deployment Health Checks",
    ],
    benefits: [
      "More repeatable software releases",
      "Earlier detection of code and deployment issues",
      "Reduced dependence on manual production procedures",
      "Clearer release history and deployment feedback",
      "Better consistency between development and production environments",
      "More repeatable releases with safeguards for production changes",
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
      "Automated test-and-deploy pipelines for Laravel backends, React frontends, APIs, and staging/production environments.",
    ],
    deliverables: [
      "CI/CD workflow configuration",
      "Deployment and build scripts",
      "Release and rollback procedures",
      "Environment and secrets management configuration",
      "Pipeline documentation and maintenance guidance",
      "Pipeline configuration and release rollback procedure",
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
      {
        question: "What is CI/CD automation for software teams?",
        answer: "CI/CD automates repeatable steps such as code validation, testing, building, packaging, and deployment. A suitable pipeline helps a team detect issues earlier and release consistently, while retaining review and approval controls for sensitive environments.",
      },
      {
        question: "Can a CI/CD pipeline deploy to cPanel hosting?",
        answer: "A pipeline can deploy to cPanel-based hosting when the hosting plan provides a secure supported deployment method, such as SSH or an approved file-transfer workflow. Build requirements, environment variables, database migrations, document roots, and rollback procedures must be checked for the specific host.",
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
      "Application security services for web platforms, APIs, portals, and business software, covering secure coding, access controls, vulnerability remediation, and deployment hardening.",
    overview:
      "ADYANTA Technologies helps organizations improve the security of business applications, websites, APIs, and supporting infrastructure. Application security work can include configuration review, authentication and authorization checks, input validation, file-upload controls, security headers, dependency assessment, logging, and remediation planning. We focus on practical risks in the application's real workflows and user roles, then prioritize fixes according to impact and implementation context. A security review is not a certification or a guarantee that a system is vulnerability-free.",
    businessProblems: [
      "Security weaknesses in public-facing web applications and APIs",
      "Excessive permissions, weak authentication, and insufficient access controls",
      "Inadequate input validation, secure file handling, and session protection",
      "Limited security monitoring, patch management, and remediation visibility",
    ],
    solution:
      "We review the application surface, access model, sensitive data flows, dependencies, server configuration, and important business actions. Findings are documented with context and remediation priorities; agreed fixes are implemented and retested, with secure configuration and maintenance guidance provided to support ongoing risk reduction.",
    features: [
      "OWASP-Oriented Application Security Review",
      "Authentication & Authorization Hardening",
      "Secure File Upload & Input Validation",
      "HTTP Security Headers & Rate Limiting",
      "API and Session Security Improvements",
      "Vulnerability Remediation & Retesting",
      "Security Logging & Hardening Recommendations",
      "Risk-Prioritized Findings and Remediation Verification",
    ],
    benefits: [
      "Reduced exposure to common application security weaknesses",
      "Stronger authentication, access control, and auditability",
      "Improved visibility into identified risks and remediation status",
      "Better security readiness for enterprise and institutional deployments",
      "A practical foundation for ongoing security maintenance",
      "A practical view of what was reviewed, what was found, and what was fixed",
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
      "Role and permission reviews for administrative portals, document workflows, APIs, and multi-user business applications.",
    ],
    deliverables: [
      "Security assessment findings and risk summary",
      "Agreed vulnerability remediation implementation",
      "Application security hardening checklist",
      "Verification and retesting documentation",
      "Security recommendations and maintenance guidance",
      "Scoped security findings and remediation record",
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
      {
        question: "What does application security testing cover?",
        answer: "Application security testing can review authentication, authorization, input handling, file uploads, session controls, dependencies, exposed endpoints, security headers, logging, and deployment configuration. The assessment scope and testing method should be agreed before work begins.",
      },
      {
        question: "Can a security assessment guarantee that an application has no vulnerabilities?",
        answer: "No. A security assessment can identify and help remediate issues within its defined scope, but no review can prove that an application is completely vulnerability-free. Security needs ongoing updates, monitoring, access reviews, and testing as the software changes.",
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
      "E-commerce and B2B portal development for product catalogues, technical specifications, customer pricing, RFQs, payments, order management, and ERP-connected commerce.",
    overview:
      "ADYANTA Technologies builds e-commerce websites and B2B commerce portals for retailers, manufacturers, distributors, and businesses with complex product or ordering requirements. A commerce platform can combine searchable product catalogues, variants, technical documents, customer-specific pricing, RFQs, account workflows, checkout, payments, orders, and inventory integrations. We define the buying journey and operational dependencies before selecting the platform architecture, so the storefront, sales team, fulfilment process, and back-office systems work as one practical flow.",
    businessProblems: [
      "Standard storefronts that cannot accommodate complex B2B purchasing workflows",
      "Poor product discovery and technical product information architecture",
      "Disconnected catalogue, enquiry, payment, inventory, and order processes",
      "Limited control over customer-specific pricing and purchasing permissions",
    ],
    solution:
      "We design product and category structures, catalogue search, account roles, quotation and checkout paths, payment states, order management, and required ERP or inventory connections. Administrative workflows and failure cases—such as payment status mismatches, stock changes, and incomplete enquiries—are included in testing and handover planning.",
    features: [
      "Technical Product Catalogues & Specification Filters",
      "B2B RFQ and Enquiry Workflows",
      "Customer Accounts & Pricing Management",
      "Shopping Cart & Checkout Workflows",
      "Payment Gateway Integration",
      "Order & Inventory System Integration",
      "Catalogue Administration & Sales Reporting",
      "Customer-Specific Catalogue, Pricing, and RFQ Workflows",
    ],
    benefits: [
      "Improved digital product discovery and catalogue usability",
      "Centralized catalogue, enquiry, and order management",
      "Commerce workflows aligned with B2B or D2C requirements",
      "Better coordination between customers and internal sales teams",
      "A flexible foundation for future catalogue and integration growth",
      "A buying experience aligned with both customer needs and fulfilment operations",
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
      "Industrial equipment catalogues with downloadable specifications, quote requests, negotiated B2B pricing, and sales-team follow-up.",
    ],
    deliverables: [
      "Production commerce platform within the agreed scope",
      "Product catalogue and administration workflows",
      "Payment gateway integration where required",
      "Order and customer management workflows",
      "Integration and deployment documentation",
      "Commerce workflow and integration handover notes",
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
      {
        question: "Can one commerce website support both online orders and quotation requests?",
        answer: "Yes. Standard items can use a direct checkout journey, while configurable, bulk, or technical products can use an RFQ workflow. Product rules, customer roles, approvals, and sales handover should be designed around the business model.",
      },
      {
        question: "Can an e-commerce portal show different prices to different business customers?",
        answer: "Yes. A B2B portal can support approved customer groups, contract pricing, quantity tiers, or account-specific catalogues when these rules are defined and integrated with the relevant business records.",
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
      "Enterprise system integration for connecting websites, mobile apps, ERP, CRM, databases, payment gateways, messaging tools, and approved third-party software.",
    overview:
      "ADYANTA Technologies connects business applications that need to exchange data reliably instead of forcing employees to re-enter the same information. System integration projects can link websites, mobile apps, ERP and CRM platforms, databases, payment services, communication providers, and partner systems through APIs, webhooks, middleware, or supported data exchange. We map the source of truth, ownership of each data field, synchronization timing, validation rules, and failure scenarios before building the connection. The aim is dependable information flow with clear monitoring and recovery paths.",
    businessProblems: [
      "Business data trapped inside disconnected applications",
      "Manual re-entry of information between departments and software platforms",
      "Unreliable synchronization without clear logging or recovery procedures",
      "Inconsistent data formats and identifiers across connected systems",
    ],
    solution:
      "We design connectors and middleware around data mapping, validation, authentication, transformations, queues, idempotency, retries, reconciliation, and operational logging. Integration scope is confirmed against the actual interfaces and permissions available in the connected systems, and exceptions are surfaced to the teams responsible for resolving them.",
    features: [
      "REST API & Webhook Integrations",
      "Database & Data Synchronization",
      "Message Queues & Background Processing",
      "Data Validation & Transformation",
      "Retry & Failure Handling",
      "Integration Logging & Reconciliation",
      "Monitoring & Operational Alerts",
      "Data Mapping, Idempotency, and Reconciliation Controls",
    ],
    benefits: [
      "Reduced duplicate data entry and manual coordination",
      "More connected and consistent business systems",
      "Better visibility into data movement and integration failures",
      "Improved handling of synchronization errors and retries",
      "A maintainable foundation for future integrations",
      "More consistent information exchange with a path to resolve failed records",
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
      "ERP-to-CRM, website-to-CRM, payment-to-accounting, and mobile-app-to-enterprise data synchronization.",
    ],
    deliverables: [
      "Integration or middleware services",
      "Data mapping and transformation documentation",
      "API and webhook configuration",
      "Retry, logging, and reconciliation workflows",
      "Monitoring and troubleshooting documentation",
      "Field mapping and synchronization exception documentation",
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
      {
        question: "What systems can ADYANTA integrate with each other?",
        answer: "Potential integrations include ERP, CRM, websites, mobile apps, databases, payment gateways, messaging providers, and partner platforms. Feasibility depends on available APIs, authentication, licensing, data formats, access permissions, and the business rules involved.",
      },
      {
        question: "How can a business avoid duplicate or inconsistent records during integration?",
        answer: "The integration design should identify a source of truth, stable record identifiers, validation rules, duplicate handling, idempotent operations, and reconciliation reports. Failed records should be logged and made visible for controlled retry or manual resolution.",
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
      "Technical SEO and website performance improvement covering crawlability, indexation, site architecture, metadata, schema markup, internal links, and Core Web Vitals.",
    overview:
      "ADYANTA Technologies treats technical SEO as an engineering and content-structure discipline that helps search engines discover, interpret, and access important website pages. The work can cover crawl and indexability checks, URL structure, canonicalization, metadata, XML sitemaps, robots directives, semantic HTML, internal linking, structured data, JavaScript rendering, image delivery, and Core Web Vitals. For answer-focused AEO and generative-search readiness (GEO), we also organize service explanations, factual business context, useful FAQs, and credible supporting evidence so people and search systems can understand what a page actually answers. Technical improvements support organic visibility, but they do not replace useful content, reputation, or ongoing market research. Recommendations are prioritized from the actual site audit rather than a generic checklist alone.",
    businessProblems: [
      "Search engines struggling to understand website structure and page relationships",
      "Slow pages, oversized assets, layout instability, or poor mobile usability",
      "Duplicate URLs, weak internal linking, missing metadata, or incomplete structured data",
      "Technical issues that prevent important pages from being discovered or indexed",
    ],
    solution:
      "We audit crawl access, indexation signals, URL variants, page templates, internal links, structured data, rendering, media, and performance. We also review whether key service pages answer real buyer questions clearly and whether business identity, services, and supporting evidence are consistent across the site. Fixes are tested against visible page content and relevant Search Console data; schema is implemented only where eligible and accurate, and changes are monitored after release.",
    features: [
      "Technical Crawl & Indexability Audit",
      "JSON-LD Structured Data Implementation",
      "Canonical URL & Metadata Management",
      "XML Sitemap & Robots Configuration",
      "Core Web Vitals Optimization",
      "Internal Linking & Semantic HTML Improvements",
      "Frontend Asset & Rendering Optimization",
      "Crawl, Indexation, and Structured Data Validation",
    ],
    benefits: [
      "Clearer website structure for users and search engines",
      "A stronger technical foundation for organic search visibility",
      "Faster and more usable web experiences",
      "Improved discovery and indexing of important pages",
      "More consistent technical SEO practices across the website",
      "A prioritized technical backlog tied to actual page and crawl issues",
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
      "Technical SEO audits and implementation for corporate websites, service catalogs, industry pages, and content-rich platforms.",
    ],
    deliverables: [
      "Technical SEO audit and prioritized findings",
      "Implemented SEO improvements within the agreed scope",
      "Structured data and metadata configuration",
      "Performance and crawlability documentation",
      "Post-deployment validation recommendations",
      "Technical SEO findings and post-release validation checklist",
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
      {
        question: "What is included in a technical SEO audit?",
        answer: "A technical SEO audit can examine crawlability, indexability, redirects, canonical URLs, XML sitemaps, robots directives, metadata, internal links, structured data, mobile usability, JavaScript rendering, image optimization, and Core Web Vitals. Priorities depend on the website's actual issues.",
      },
      {
        question: "Does technical SEO guarantee first-page Google rankings?",
        answer: "No. Technical SEO helps search engines access and understand a website, but rankings also depend on relevance, content quality, competition, authority, search intent, and many other systems. No provider can guarantee a specific Google position.",
      },
      {
        question: "What do AEO and GEO mean for a business website?",
        answer: "AEO means answer engine optimization and GEO means generative engine optimization. For Google Search, the same fundamentals remain central: crawlable pages, useful original content, clear site structure, accurate information, and structured data that matches visible content. No special markup or wording guarantees AI citations or search rankings.",
      },
    ],
    relatedServices: [
      "web-development",
      "react-development",
      "cloud-devops-infrastructure",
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
      "Digital transformation consulting for process digitization, software strategy, enterprise architecture, system integration, legacy modernization, and phased technology roadmaps.",
    overview:
      "ADYANTA Technologies helps business leaders turn operational problems into practical technology initiatives. Digital transformation advisory can assess existing applications, spreadsheets, workflows, data, infrastructure, integrations, and security needs before defining a prioritized roadmap. We connect business outcomes with technical dependencies, implementation effort, risks, and organizational readiness. This reduces the chance of purchasing or building software without a clear use case and gives teams a sequence for improving processes, integrating systems, and modernizing legacy applications.",
    businessProblems: [
      "Uncertainty about which technology projects should be prioritized",
      "Business processes dependent on paper, spreadsheets, and disconnected tools",
      "Technology investments that do not clearly map to operational requirements",
      "Legacy architecture and integration constraints affecting future growth",
    ],
    solution:
      "We conduct stakeholder discovery, current-state assessment, process mapping, and architecture review, then organize initiatives by business value, urgency, dependencies, risk, and available capacity. The resulting roadmap can include requirements, target architecture, phased delivery milestones, implementation governance, and support for vendor or engineering decisions.",
    features: [
      "Technology & Architecture Assessment",
      "Business Process Digitization Planning",
      "Legacy Application Modernization Roadmaps",
      "Technical RFP & Requirement Support",
      "Integration and Data Flow Planning",
      "Implementation Governance & Prioritization",
      "Technology Risk Assessment",
      "Business-Value and Dependency-Based Initiative Prioritization",
    ],
    benefits: [
      "Clearer prioritization of technology initiatives",
      "Better alignment between business operations and software",
      "Reduced technical and implementation uncertainty",
      "More informed architecture and technology decisions",
      "A phased roadmap for sustainable digital improvement",
      "Technology decisions connected to operational outcomes and delivery capacity",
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
      "Technology assessments and phased roadmaps for organizations replacing spreadsheet-led or disconnected departmental workflows.",
    ],
    deliverables: [
      "Digital transformation roadmap",
      "Current-state technology assessment",
      "Technology architecture documentation",
      "Requirement and implementation plan",
      "Prioritized technical recommendations",
      "Prioritized roadmap with risks, dependencies, and milestones",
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
      {
        question: "What does digital transformation mean for a growing business?",
        answer: "Digital transformation means improving how the organization operates by using suitable digital processes, software, data, and integrations. It should begin with measurable business problems and user needs, not with buying technology for its own sake.",
      },
      {
        question: "Can ADYANTA prepare a technology roadmap before development starts?",
        answer: "Yes. A roadmap can document current systems, process gaps, business priorities, architecture options, dependencies, risks, and implementation phases. It can be used to guide internal teams, procurement, vendor evaluation, or a later software development project.",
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
      "Legacy application modernization and migration for outdated PHP systems, databases, frameworks, monolithic applications, and business-critical software.",
    overview:
      "ADYANTA Technologies modernizes legacy applications for organizations that need to improve maintainability, security, integration, or user experience without putting critical operations at unnecessary risk. We assess existing code, runtime versions, databases, integrations, undocumented rules, user roles, and operational dependencies before recommending a migration path. Options can include targeted refactoring, framework upgrades, API extraction, database migration, interface modernization, or gradual module replacement. The focus is continuity and validated change—not a disruptive rebuild by default.",
    businessProblems: [
      "Unsupported software versions and outdated application frameworks",
      "Critical business processes trapped inside difficult-to-maintain legacy systems",
      "Legacy applications that cannot easily support modern APIs, mobile applications, or integrations",
      "Migration risks involving historical records, business rules, and production continuity",
    ],
    solution:
      "We document existing workflows and data ownership, identify technical and operational risks, and choose a phased modernization strategy based on downtime tolerance and business criticality. Migration work can include trial runs, data reconciliation, parallel validation, rollback planning, release monitoring, and updated technical documentation.",
    features: [
      "Legacy Application & Dependency Assessment",
      "Incremental Module Modernization",
      "Database Migration & Data Validation",
      "API-Based Application Decoupling",
      "Framework & Runtime Upgrades",
      "Security and Infrastructure Modernization",
      "Controlled Cutover & Stabilization",
      "Phased Cutover, Data Reconciliation, and Rollback Planning",
    ],
    benefits: [
      "Extend the useful life of critical business applications",
      "Reduce technical debt and exposure from outdated dependencies",
      "Create a clearer path toward APIs, mobile applications, and integrations",
      "Improve maintainability and future development flexibility",
      "Reduce migration risk through phased validation and controlled releases",
      "Reduced disruption risk through staged and validated technical change",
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
      "Modernization of legacy PHP and ERP applications that need safer integrations, responsive interfaces, or maintainable modules.",
    ],
    deliverables: [
      "Modernized application codebase within the agreed scope",
      "Data migration and validation utilities",
      "Migration, rollback, and cutover documentation",
      "Updated architecture and deployment documentation",
      "Testing and stabilization recommendations",
      "Migration runbook with data validation and cutover steps",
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
      {
        question: "Can a legacy business application be modernized without replacing it all at once?",
        answer: "Yes. A phased approach can improve selected modules, interfaces, APIs, or infrastructure while retaining other parts of the existing system. The plan should account for dependencies, data consistency, business continuity, and the cost of maintaining old and new components during transition.",
      },
      {
        question: "How does ADYANTA reduce risk during legacy application migration?",
        answer: "We first document critical workflows and data dependencies, then use staged changes, test migrations, validation, reconciliation, backups, and agreed cutover procedures. The exact controls depend on the source system, data quality, downtime limits, and business impact of an interruption.",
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
      "ADYANTA Technologies designs digital platforms for municipal corporations, government departments, statutory bodies, and public-sector institutions. Use cases can include citizen service portals, online applications, certificate and permit workflows, grievance or service requests, document management, departmental dashboards, and public information websites. Public-sector projects need clear service ownership, accessible interfaces, role-based access, auditability, and carefully governed information. We map the department's actual process and applicable requirements before proposing a portal or workflow, and do not present a solution as an official government system unless that status is established.",
    challenges: [
      "Paper-based applications and fragmented citizen-service processes",
      "Multiple departmental approvals, handoffs, and coordination requirements",
      "Difficulty tracking application status, pending requests, and service-level timelines",
      "High requirements for security, auditability, accessibility, and operational governance",
      "Difficulty connecting citizen-facing requests with department-level ownership and status updates",
    ],
    opportunities: [
      "Digitizing citizen applications, registrations, licences, certificates, and service requests",
      "Centralizing departmental workflows, records, notifications, and management reports",
      "Providing accessible public portals for information, applications, and status tracking",
      "Reducing repetitive administrative work through configurable workflow automation",
      "Configurable citizen request, certificate, permit, and grievance workflows with traceable departmental actions",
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
      "Citizen submits a service request -> Portal validates the submission -> Request is assigned to the responsible department -> Authorized staff review documents and update status -> Approved information is communicated through the configured channel.",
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
      {
        question: "Can a municipal portal connect citizen services with departmental workflows?",
        answer: "Yes. A portal can capture a citizen request and route it to the responsible department through configured assignments, document checks, status updates, and authorized approvals. The actual workflow and public-facing claims must follow the institution's approved process.",
      },
    ],
  },

  {
    id: "ind-2",
    slug: "manufacturing-engineering",
    name: "Manufacturing, Process Equipment & Engineering",
    category: "Industrial",
    overview:
      "ADYANTA Technologies develops digital systems for manufacturers, process-equipment companies, engineering firms, EPC contractors, industrial suppliers, and B2B technical businesses. Solutions can bring together product catalogues, technical specifications, RFQs, quotations, vendor records, inventory, production workflows, service requests, and ERP integrations. Industrial software must reflect product variants, approval responsibilities, documentation needs, and the way sales, stores, production, and service teams exchange information. We map those operational dependencies before defining the software modules and rollout sequence.",
    challenges: [
      "Complex product specifications that are difficult to represent in generic catalogues",
      "Manual coordination between sales, engineering, procurement, and production teams",
      "Disconnected technical documents, RFQs, customer enquiries, and operational records",
      "Limited visibility into enquiry ownership, response status, and commercial follow-up",
      "Technical product information, quotations, inventory, and production updates maintained in separate records",
    ],
    opportunities: [
      "Technical B2B catalogues with structured specifications, categories, and search",
      "Digital RFQ and enquiry workflows for engineering buyers",
      "Centralized technical documents and product information",
      "ERP, CRM, workflow automation, and business reporting for industrial operations",
      "Connected product catalogues, RFQ pipelines, procurement, inventory, production, and after-sales service workflows",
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
      "Buyer reviews product specifications -> Submits an RFQ -> Sales validates technical and commercial details -> Procurement and operations review availability -> Quotation and order status are tracked through the agreed business workflow.",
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
      {
        question: "Can manufacturing software connect RFQs, inventory, procurement, and production?",
        answer: "Yes. A custom platform can connect these workflows through shared product and transaction records, role-based approvals, and reports. The scope depends on the manufacturer's operating model and the systems already in use.",
      },
    ],
  },

  {
    id: "ind-3",
    slug: "real-estate-infrastructure",
    name: "Real Estate, Construction & Infrastructure",
    category: "Built Environment",
    overview:
      "ADYANTA Technologies builds digital platforms for real-estate developers, builders, infrastructure companies, construction firms, architecture practices, and data-centre businesses. A platform can combine project and property websites, location and specification content, enquiry capture, CRM pipelines, site-visit coordination, document workflows, and internal dashboards. The information architecture should make project details easy for buyers and partners to understand while connecting qualified enquiries with the relevant sales or project team. Workflow and content requirements are planned around the organization's actual project lifecycle.",
    challenges: [
      "Large volumes of property, project, technical, and compliance information",
      "Difficulty maintaining consistent project information across marketing channels",
      "Lead management and enquiry follow-up across sales teams and locations",
      "Manual coordination of site visits, customer requests, and project updates",
      "Project, property, sales, site-visit, and document information spread across separate tools",
    ],
    opportunities: [
      "Professional property, construction, and infrastructure project websites",
      "Structured project, location, amenity, specification, and compliance information",
      "Integrated enquiry, CRM, site-visit, and sales workflows",
      "Centralized content management for project updates and marketing information",
      "Connected project pages, enquiry pipelines, site-visit scheduling, document access, and management dashboards",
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
      "Visitor explores a project or property -> Submits an enquiry -> CRM assigns a sales owner -> Team schedules a site visit and records follow-ups -> Authorized users review enquiry and project activity.",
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
      {
        question: "Can real-estate software manage website enquiries and site visits in one workflow?",
        answer: "Yes. A connected website and CRM workflow can capture enquiries, assign sales ownership, record follow-ups, coordinate site visits, and retain the interaction history, subject to the agreed process and integrations.",
      },
    ],
  },

  {
    id: "ind-4",
    slug: "healthcare-hospitals",
    name: "Healthcare, Clinics & Hospital Technology",
    category: "Healthcare & Life Sciences",
    overview:
      "ADYANTA Technologies develops healthcare-related websites, portals, and business applications for hospitals, clinics, diagnostic providers, and healthcare organizations. Depending on the approved scope, software can support appointment requests, patient communication, staff administration, document workflows, internal operations, inventory, and management reporting. Healthcare systems require careful treatment of sensitive information, access permissions, data retention, and applicable legal or regulatory obligations. We define data flows and user responsibilities before planning integrations or patient-facing features; software implementation alone does not establish regulatory compliance.",
    challenges: [
      "Sensitive information requiring controlled access and secure handling",
      "Complex appointment, patient, staff, and departmental workflows",
      "Manual coordination across reception, administration, and service departments",
      "Need for simple and accessible digital experiences for patients and staff",
      "Patient-facing requests and internal administration requiring clear permission boundaries",
    ],
    opportunities: [
      "Digital appointment, registration, and patient-service workflows",
      "Secure portals for approved healthcare operations",
      "Integration between internal systems, APIs, notifications, and support channels",
      "Operational dashboards and reporting for authorized staff",
      "Appointment, communication, administration, document, and internal service workflows with controlled access",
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
      "Patient or authorized user submits a request -> System records only the required information -> Responsible staff review the request -> Approved team members update the workflow -> Relevant status is communicated through an authorized channel.",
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
      {
        question: "Can healthcare software be customized to a hospital's internal workflows?",
        answer: "Yes. Applications can be designed around approved appointment, administration, communication, document, and internal service processes. Sensitive data access, applicable law, security reviews, and clinical governance must be considered independently of software features.",
      },
    ],
  },

  {
    id: "ind-5",
    slug: "pharmaceuticals-life-sciences",
    name: "Pharmaceuticals & Life Sciences",
    category: "Healthcare & Life Sciences",
    overview:
      "ADYANTA Technologies develops business applications and controlled workflow platforms for pharmaceutical and life-science organizations. Potential workflows include product and batch documentation, quality records, approvals, supplier information, inventory, audit history, and connections between business systems. These environments often require traceable changes, role separation, document versioning, and validation against internal SOPs and applicable regulations. We scope software controls with the organization's quality and compliance stakeholders rather than assuming that a standard feature set automatically makes a system compliant.",
    challenges: [
      "Structured management of batches, products, records, and operational information",
      "Need for traceable approvals and controlled electronic records",
      "Complex coordination between manufacturing, quality, distribution, and commercial teams",
      "Fragmented documentation and limited visibility into record status",
      "Quality records, controlled documents, approvals, and operational changes requiring traceability",
    ],
    opportunities: [
      "Digital product, quality-documentation, and operational workflows",
      "Traceable approvals, records, and audit trails",
      "ERP, CRM, workflow, and integration platforms for operational teams",
      "Centralized document access and reporting for authorized users",
      "Role-based document workflows, approval history, controlled records, and integration with existing business systems",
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
      "Authorized user creates or imports a controlled record -> Required fields are validated -> Assigned reviewer checks the record -> Approved changes are logged with user and time details -> Records remain available according to retention policy.",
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
      {
        question: "Can custom software automatically make a pharmaceutical process compliant?",
        answer: "No. Software can implement controls such as permissions, approvals, audit history, and document versioning, but compliance also depends on validation, procedures, training, governance, and the regulations applicable to the organization.",
      },
    ],
  },

  {
    id: "ind-6",
    slug: "education-elearning",
    name: "Education & E-Learning Platforms",
    category: "Education",
    overview:
      "ADYANTA Technologies builds web and mobile platforms for schools, colleges, coaching providers, training organizations, and education businesses. Solutions can support admissions, enquiry management, student and parent portals, fee workflows, attendance, learning content, notifications, certificates, and academic administration. The platform is organized around the institution's user groups and academic processes, with responsive access and role-specific permissions for students, parents, faculty, administrators, and management. Integrations and payment workflows are scoped to the systems the institution already uses.",
    challenges: [
      "High-volume admission and enquiry processes",
      "Manual student records and administrative workflows",
      "Fragmented communication between students, parents, faculty, and administrators",
      "Need for accessible digital experiences across devices and user groups",
      "Student, parent, faculty, and administration tasks requiring separate views and consistent records",
    ],
    opportunities: [
      "Online admission, application tracking, and document submission",
      "Student and parent self-service portals",
      "Learning, communication, payment, attendance, and reporting workflows",
      "Centralized notifications, academic information, and administrative dashboards",
      "Admissions, student services, attendance, fee, communication, and learning workflows in role-specific portals",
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
      "Applicant starts an admission request -> Submits details and documents -> Institution reviews the application -> Authorized staff communicate status and next steps -> Student records are made available to permitted users.",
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
      {
        question: "Can one education portal serve students, parents, teachers, and administrators?",
        answer: "Yes. A portal can provide different dashboards and permissions for each user group, with shared records and workflows where appropriate. The roles, data visibility, and communication rules should follow the institution's policies.",
      },
    ],
  },

  {
    id: "ind-7",
    slug: "bfsi-finance",
    name: "Banking, Financial Services & Insurance",
    category: "Finance",
    overview:
      "ADYANTA Technologies develops business software and workflow applications for banking-related service providers, financial organizations, insurance businesses, and fintech teams. Depending on the project, platforms can support customer or partner portals, onboarding workflows, document collection, case management, internal approvals, reporting, and API integrations. Financial information requires strong access controls, secure integration design, traceable activity, and review against applicable regulatory and organizational requirements. We define data sensitivity and authorization boundaries before deciding how an application should store, process, or share information.",
    challenges: [
      "Strict security, authorization, auditing, and data-protection requirements",
      "Complex customer onboarding and document-processing workflows",
      "Legacy systems that require controlled integration with modern applications",
      "Manual review processes and limited visibility into request status",
      "Sensitive customer and financial information moving through multiple approvals and systems",
    ],
    opportunities: [
      "Digital customer onboarding and internal service workflows",
      "API-based integration with approved financial systems",
      "Workflow automation, document processing, reporting, and secure portals",
      "Role-based dashboards and traceable approval processes",
      "Controlled onboarding, document collection, case management, approvals, reporting, and secure API workflows",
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
      "Customer or staff member initiates a request -> Required data and documents are collected securely -> Authorized reviewer checks the case -> Approval or exception is recorded -> Permitted systems receive the validated update.",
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
      {
        question: "Can financial services software be integrated with existing systems?",
        answer: "Integration can be planned through supported APIs, approved connectors, or controlled data exchange. Security reviews, authorization, auditability, data privacy, vendor terms, and applicable regulatory requirements must be assessed for each integration.",
      },
    ],
  },

  {
    id: "ind-8",
    slug: "retail-ecommerce",
    name: "Retail & Consumer Businesses",
    category: "Retail",
    overview:
      "ADYANTA Technologies develops retail software for consumer businesses, distributors, multi-location stores, and brands operating across physical and digital channels. Applications can connect product catalogues, stock visibility, purchase and sales workflows, customer records, loyalty rules, online orders, fulfilment, and management reporting. The design considers how store teams, customers, warehouse staff, and administrators use the same product and order information. Integrations with point-of-sale, accounting, inventory, or commerce systems depend on the interfaces available from those platforms.",
    challenges: [
      "Inventory discrepancies between online and offline sales channels",
      "Manual order, customer, and fulfilment processes",
      "Limited visibility into customer activity and product performance",
      "Disconnected product, payment, delivery, and support information",
      "Store stock, online orders, customer records, and fulfilment status becoming inconsistent across channels",
    ],
    opportunities: [
      "Integrated e-commerce, inventory, and order-management workflows",
      "Customer accounts and personalized business journeys",
      "Automated notifications, reporting, payments, and fulfilment operations",
      "Centralized product and customer information across supported channels",
      "Connected inventory, sales, customer, order, fulfilment, and management reporting workflows",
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
      "Customer places an order or store records a sale -> Stock and order records are updated through supported integrations -> Fulfilment team processes the request -> Customer receives an update -> Management reviews sales and inventory reporting.",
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
      {
        question: "Can retail software connect online orders with store inventory?",
        answer: "Yes. Where the point-of-sale or inventory platform supports a suitable interface, online orders and stock records can be synchronized using defined rules for availability, reservations, cancellations, and reconciliation.",
      },
    ],
  },

  {
    id: "ind-9",
    slug: "ecommerce-platforms",
    name: "E-Commerce & Marketplace Platforms",
    category: "Retail",
    overview:
      "ADYANTA Technologies develops B2B and B2C commerce platforms for marketplaces, wholesalers, manufacturers, distributors, and direct-to-consumer brands. A platform can include vendor onboarding, product and variant management, category search, pricing rules, customer accounts, RFQs, checkout, payments, order routing, returns, and administration. Marketplace software needs clear ownership across buyers, vendors, operators, and fulfilment partners, so permissions, commissions, inventory synchronization, and exception handling are defined before implementation.",
    challenges: [
      "Multiple vendors, products, pricing models, and fulfilment workflows",
      "Complex order, refund, commission, and payment processes",
      "Need for scalable catalogues and consistent customer experiences",
      "Difficulty coordinating vendor permissions, product approvals, and order ownership",
      "Buyer, seller, and platform-operator responsibilities requiring separate permissions and records",
    ],
    opportunities: [
      "Multi-vendor onboarding, verification workflows, and administration",
      "B2B pricing, bulk ordering, and RFQ workflows",
      "Centralized product, order, payment, vendor, and customer management",
      "Configurable order routing, notifications, reporting, and fulfilment processes",
      "Vendor onboarding, product moderation, pricing, commission, order routing, payment status, and returns workflows",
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
      "Vendor applies to join the marketplace -> Platform team reviews the account -> Approved vendor publishes products -> Buyer places an order -> Platform routes fulfilment and tracks payment and order status.",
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
      {
        question: "Can a marketplace support separate buyer, seller, and administrator accounts?",
        answer: "Yes. Multi-role marketplace software can provide separate dashboards, permissions, onboarding steps, order views, and administrative controls for buyers, vendors, and platform operators.",
      },
    ],
  },

  {
    id: "ind-10",
    slug: "logistics-supply-chain",
    name: "Logistics, Warehousing & Supply Chain",
    category: "Logistics",
    overview:
      "ADYANTA Technologies builds logistics and supply-chain applications for transport operators, warehouses, distributors, manufacturers, and field delivery businesses. Digital workflows can support dispatch planning, shipment status, warehouse movements, proof of delivery, driver and vehicle assignments, documents, customer updates, and operational reporting. The system should connect the people handling each stage of a shipment and preserve a usable history of status changes. Integration with GPS, ERP, fleet, or partner systems depends on available devices and APIs.",
    challenges: [
      "Limited visibility into shipment and warehouse status",
      "Manual warehouse, dispatch, and inventory-movement processes",
      "Disconnected driver, vehicle, order, customer, and proof-of-delivery information",
      "Delays in communicating delivery exceptions and operational changes",
      "Shipment milestones, proof of delivery, warehouse movements, and exceptions difficult to reconcile",
    ],
    opportunities: [
      "Warehouse, stock movement, and dispatch workflow automation",
      "Mobile driver and field-operation applications",
      "Operational dashboards, notifications, and delivery records",
      "Integration with GPS, barcode scanning, order management, and existing enterprise systems",
      "Dispatch, warehouse, tracking, document, delivery confirmation, and exception-management workflows",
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
      "Order is ready for dispatch -> Warehouse records picking and handover -> Transport team updates shipment milestones -> Delivery evidence is captured -> Exceptions and final status are available to authorized operations users.",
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
      {
        question: "Can logistics software provide shipment status visibility across teams?",
        answer: "Yes. A system can record shipment milestones, assignments, documents, exceptions, and proof of delivery, then make approved status information available to operations teams and customers through suitable interfaces.",
      },
    ],
  },

  {
    id: "ind-11",
    slug: "transportation-fleet",
    name: "Transportation & Fleet Management",
    category: "Logistics",
    overview:
      "ADYANTA Technologies develops fleet and transportation management software for logistics companies, vehicle operators, employee transport providers, and field-service organizations. A tailored platform can manage vehicle and driver records, duty allocation, trip logs, route and dispatch information, fuel, maintenance, permits, insurance, expenses, and operational reports. We map the full lifecycle—from vehicle assignment to trip completion and record closure—so that dispatch, drivers, operations, and accounts can work from consistent information. GPS and telematics features depend on supported devices and integrations.",
    challenges: [
      "Manual vehicle maintenance and document renewal tracking",
      "Limited visibility into vehicle activity, dispatch status, and field operations",
      "Disconnected fleet records across transport teams, locations, and branches",
      "Difficulty tracking maintenance costs, operational tasks, and vehicle availability",
      "Driver, vehicle, trip, maintenance, and expense records not consistently linked to each duty",
    ],
    opportunities: [
      "Centralized digital vehicle, driver, and fleet documentation",
      "Maintenance, permit, insurance, and compliance reminders",
      "Dispatch scheduling and vehicle assignment workflows",
      "Mobile applications and API integrations for fleet operations",
      "Connected vehicle allocation, driver records, duty logs, trip completion, maintenance, and cost reporting",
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
      "Operations assigns a vehicle and driver -> Duty or trip details are recorded -> Driver and operations update relevant milestones -> Expenses or exceptions are submitted -> Completed records are reviewed and reported.",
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
      {
        question: "Can fleet software manage drivers, vehicles, trips, expenses, and maintenance together?",
        answer: "Yes. A custom fleet platform can connect driver and vehicle records with duty allocation, trip details, maintenance schedules, expenses, and reports. GPS or telematics data requires compatible devices and approved integrations.",
      },
    ],
  },

  {
    id: "ind-12",
    slug: "automotive-dealerships",
    name: "Automotive & Dealership Technology",
    category: "Automotive",
    overview:
      "ADYANTA Technologies builds digital platforms for automotive dealerships, vehicle distributors, workshops, service centres, and automotive service businesses. Solutions can manage vehicle catalogues, customer enquiries, test-drive requests, sales follow-ups, service appointments, job cards, spare-parts records, and customer communication. The system is planned around the dealership's sales and after-sales journey, connecting front-desk, sales, service, inventory, and management teams where required. Manufacturer or DMS integrations depend on supported interfaces and permissions.",
    challenges: [
      "Delayed responses to customer enquiries and vehicle leads",
      "Manual workshop scheduling and service coordination",
      "Disconnected customer records across sales and service teams",
      "Limited visibility into lead assignments, booking status, and follow-up activities",
      "Sales enquiries and workshop service history requiring a connected customer view",
    ],
    opportunities: [
      "Lead capture, qualification, assignment, and CRM automation",
      "Online test-drive and vehicle-service booking workflows",
      "Integrated customer communication and sales reporting",
      "Digital service histories and workshop scheduling",
      "Lead management, test-drive scheduling, sales follow-up, service appointments, job cards, and spare-parts workflows",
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
      "Customer enquires about a vehicle or service -> Team records the request -> Sales or service staff schedules the next action -> Work and communication are tracked -> Customer and management records are updated.",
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
      {
        question: "Can dealership software manage both vehicle sales and after-sales service?",
        answer: "Yes. A platform can connect customer enquiries, vehicle records, test drives, sales follow-ups, service appointments, job cards, and customer communication, provided the dealership's required workflows are defined.",
      },
    ],
  },

  {
    id: "ind-13",
    slug: "hospitality-tourism",
    name: "Hospitality & Tourism Technology",
    category: "Hospitality",
    overview:
      "ADYANTA Technologies develops websites and business applications for hotels, resorts, tour operators, event venues, and hospitality groups. Digital experiences can present rooms, facilities, packages, events, and destination information while supporting booking enquiries, reservation coordination, guest communication, feedback, and internal service workflows. The platform should make essential information easy to find on mobile and route enquiries to the correct team. Live availability, payments, and channel-manager integrations are scoped around the providers and systems used by the business.",
    challenges: [
      "Dependence on disconnected booking and enquiry channels",
      "Manual coordination between reservations, guest services, and events",
      "Need for visually rich but performant websites across devices",
      "Difficulty managing enquiries for rooms, events, packages, and additional services",
      "Room, package, event, enquiry, and guest-service information needing coordinated handling",
    ],
    opportunities: [
      "Direct booking and enquiry experiences",
      "Guest communication and digital service workflows",
      "Event, banquet, property, and accommodation enquiry management",
      "Search-friendly websites with optimized media and structured content",
      "Mobile-friendly property content, booking enquiries, reservation coordination, guest communication, and service requests",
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
      "Visitor reviews property or package information -> Sends a booking enquiry -> Reservation team checks availability in the authoritative system -> Guest receives a confirmed response -> Service requests are routed to the relevant team.",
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
      {
        question: "Can a hotel website connect booking enquiries with reservation operations?",
        answer: "Yes. Enquiries can be routed into a reservation workflow and linked to guest communication or property-management systems when supported integrations are available. Real-time room availability must come from the authoritative booking system.",
      },
    ],
  },

  {
    id: "ind-14",
    slug: "travel-booking",
    name: "Travel & Booking Platforms",
    category: "Hospitality",
    overview:
      "ADYANTA Technologies builds travel and booking platforms for travel agencies, tour operators, corporate travel teams, and experience providers. Software can organize destination and package content, itinerary planning, enquiries, quotations, traveller records, booking details, documents, payment steps, and post-booking communication. We map how a request moves from discovery to quotation, confirmation, fulfilment, and support so that customers and staff can track the same booking information. Supplier inventory and third-party booking integrations depend on access to supported APIs or partner feeds.",
    challenges: [
      "Complex itinerary, package, and pricing workflows",
      "Multiple booking sources and external integration dependencies",
      "Manual coordination of confirmations, documents, and customer communication",
      "Difficulty managing revisions, approvals, and booking status across teams",
      "Traveller details, itinerary versions, quotations, supplier responses, and booking documents managed across separate conversations",
    ],
    opportunities: [
      "Digital itinerary builders and quotation systems",
      "Integrated booking, payment, and voucher workflows",
      "Corporate travel approvals and customer self-service",
      "Centralized booking records, notifications, and document management",
      "Centralized itinerary, quotation, traveller, document, booking status, and post-booking communication workflows",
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
      "Traveller submits a requirement -> Agency prepares an itinerary and quotation -> Supplier availability and terms are checked -> Booking is confirmed in the authoritative system -> Documents and updates are shared with the traveller.",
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
      {
        question: "Can a travel platform manage enquiries, itineraries, quotations, and booking documents?",
        answer: "Yes. A travel platform can centralize the customer request, itinerary versions, quotation status, traveller details, booking records, and document delivery according to the agency's operating process.",
      },
    ],
  },

  {
    id: "ind-15",
    slug: "energy-utilities",
    name: "Energy, Power & Renewable Technology",
    category: "Energy",
    overview:
      "ADYANTA Technologies develops digital tools for energy companies, utilities, renewable-energy providers, EPC teams, and field-service organizations. Applications can support project records, site surveys, inspections, asset information, work orders, customer enquiries, documents, approvals, and operational dashboards. Energy and infrastructure projects often involve field teams, contractors, equipment, and multiple approval stages, so information ownership and offline or mobile requirements are assessed early. Connections to meters, monitoring devices, or operational systems depend on the interfaces available.",
    challenges: [
      "Field teams managing inspections and documentation manually",
      "Complex project, customer, asset, and approval workflows",
      "Disconnected data across field operations and office teams",
      "Limited visibility into inspection status, project progress, and pending actions",
      "Field inspection, site, asset, work-order, and project information captured by distributed teams",
    ],
    opportunities: [
      "Digital field inspection and site-survey applications",
      "Customer enquiry, assessment, and quotation workflows",
      "Project, asset, documentation, and approval management",
      "Operational dashboards and integration with supported mapping or business systems",
      "Mobile field reporting, inspections, asset records, work orders, document approvals, and project dashboards",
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
      "Team receives a site or asset task -> Field staff capture approved observations and documents -> Supervisor reviews the submission -> Required work is assigned or escalated -> Status and records remain available to authorized teams.",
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
      {
        question: "Can field teams use energy and utility applications on mobile devices?",
        answer: "Yes. Mobile workflows can capture inspections, site information, work orders, photographs, and approvals. Offline operation, device access, data synchronization, and integration with operational equipment must be assessed for the project.",
      },
    ],
  },

  {
    id: "ind-16",
    slug: "telecommunications-isp",
    name: "Telecommunications & ISP Technology",
    category: "Technology & Telecom",
    overview:
      "ADYANTA Technologies builds software for internet service providers, telecom businesses, and connectivity operators. A platform can connect subscriber onboarding, customer accounts, service requests, support ticketing, technician assignments, billing integrations, notifications, and operations reporting. We design the customer and field-service journeys around the provider's provisioning and support model, while protecting subscriber information and controlling access to sensitive account actions. Integration with network, billing, or provisioning platforms depends on vendor APIs and authorized access.",
    challenges: [
      "High volumes of customer enquiries and technical support requests",
      "Manual customer onboarding, service requests, and payment workflows",
      "Disconnected customer-facing applications and network or billing systems",
      "Difficulty tracking service requests, technician assignments, and resolution status",
      "Subscriber onboarding, billing, technical support, and field assignments spanning different systems",
    ],
    opportunities: [
      "Customer self-service portals and account dashboards",
      "Field technician, installation, and support workflows",
      "Billing, payment, notification, and service integrations",
      "Operational reporting and service-request tracking",
      "Customer self-service, support ticketing, technician dispatch, billing integration, service status, and operational reporting",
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
      "Subscriber submits a service request -> Support team classifies and assigns it -> Technician or network team updates the work -> Resolution is recorded -> Customer receives a status update from the connected system.",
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
      {
        question: "Can an ISP portal show subscribers their service requests and account information?",
        answer: "Yes. A customer portal can expose approved account details, service status, support history, and payment information when connected to compatible billing and service systems with appropriate access controls.",
      },
    ],
  },

  {
    id: "ind-17",
    slug: "professional-services",
    name: "Professional Services & Consulting",
    category: "Professional Services",
    overview:
      "ADYANTA Technologies develops digital platforms for consulting firms, legal and accounting practices, agencies, architecture firms, and other professional service organizations. Applications can centralize enquiries, client accounts, proposals, project tasks, appointments, documents, approvals, deadlines, and service delivery updates. Because client work often involves confidential records and multiple contributors, we plan permissions, document access, activity history, and communication workflows around each firm's operating model.",
    challenges: [
      "Document-heavy workflows and client information spread across multiple tools",
      "Difficulty tracking deadlines, assignments, approvals, and billable activities",
      "Need for confidentiality and controlled access to client information",
      "Manual coordination of proposals, deliverables, and follow-up activities",
      "Client documents, tasks, approvals, deadlines, and communication requiring confidentiality and ownership",
    ],
    opportunities: [
      "Secure client portals and document-management workflows",
      "Task, case, project, deadline, and approval automation",
      "CRM, billing, enquiry, and reporting systems",
      "Centralized project records and controlled client communication",
      "Permission-controlled client portals, proposal workflows, task management, deadlines, document review, and billing integrations",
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
      "Client submits a requirement -> Firm opens a matter or project -> Authorized staff manage documents and tasks -> Reviewer approves the deliverable -> Client receives the agreed update through a secure channel.",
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
      {
        question: "Can professional service firms provide clients with secure document and project access?",
        answer: "Yes. A client portal can provide permission-controlled access to agreed documents, milestones, requests, and updates. Confidentiality, download permissions, retention, and user access should be defined by the firm.",
      },
    ],
  },

  {
    id: "ind-18",
    slug: "media-entertainment",
    name: "Media, Publishing & Digital Content",
    category: "Media",
    overview:
      "ADYANTA Technologies develops digital publishing and content platforms for media organizations, publishers, content businesses, and entertainment brands. Solutions can include content management, editorial roles, review and approval workflows, media libraries, category structures, membership features, search, and content delivery. Publishing systems should help editors maintain consistent metadata and governance while giving readers fast, accessible experiences across devices. Search visibility depends on useful original content and sound technical implementation, not metadata alone.",
    challenges: [
      "Large content volumes and complex publishing workflows",
      "Traffic fluctuations around breaking news or high-interest content",
      "Need for fast, mobile-friendly, crawlable content experiences",
      "Difficulty maintaining consistent metadata, categories, and editorial standards",
      "Editorial drafts, media assets, metadata, and publishing permissions requiring consistent review",
    ],
    opportunities: [
      "Headless or API-driven publishing architectures",
      "Structured content, metadata, and technical SEO",
      "Scalable content delivery and editorial approval workflows",
      "Centralized media libraries, search, and content organization",
      "Content management, editorial approval, media libraries, structured metadata, search, and fast multi-device delivery",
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
      "Writer submits a draft -> Editor reviews and approves content -> Publisher releases the approved page and media -> Site presents crawlable content and descriptive metadata -> Analytics inform editorial planning.",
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
      {
        question: "What helps a publishing platform make content easier to discover?",
        answer: "Clear information architecture, descriptive titles, useful original content, crawlable links, appropriate metadata, accessible media, and fast mobile experiences can improve discoverability. Search performance still depends on relevance, competition, and overall content quality.",
      },
    ],
  },

  {
    id: "ind-19",
    slug: "it-ites-services",
    name: "IT & ITES Companies",
    category: "Technology & Telecom",
    overview:
      "ADYANTA Technologies supports IT and IT-enabled service businesses with corporate websites, client portals, project dashboards, CRM systems, service platforms, knowledge bases, and internal workflow tools. Software can help technology companies present their capabilities, explain service lines, publish credible project evidence, capture enquiries, and coordinate delivery after a lead becomes a client. We connect the public-facing information journey with internal sales and project processes so that the website supports the business beyond lead capture.",
    challenges: [
      "Generic websites that fail to communicate technical expertise and differentiation",
      "Distributed teams and projects requiring better visibility",
      "Difficulty presenting services, case studies, capabilities, and technical information consistently",
      "Disconnected lead management, project documentation, and client communication",
      "Service information, technical proof, lead ownership, and project delivery details not connected end to end",
    ],
    opportunities: [
      "Authority-focused corporate websites and structured service pages",
      "Client portals and project collaboration platforms",
      "CRM, project workflows, lead capture, and internal automation",
      "Technical SEO, performance optimization, and content management",
      "Service-led corporate content, approved case studies, enquiry qualification, CRM routing, client portals, and project dashboards",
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
      "Prospect reviews a service and relevant project evidence -> Sends a requirement -> Sales or technical team qualifies the enquiry -> Discovery and proposal are prepared -> Client and project workflows begin after approval.",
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
      {
        question: "Can an IT services website connect service pages, case studies, and sales enquiries?",
        answer: "Yes. A company website can connect clearly structured service and industry pages with relevant project evidence, enquiry forms, CRM routing, and follow-up workflows. Published case studies should describe real work and be approved for public use.",
      },
    ],
  },

  {
    id: "ind-20",
    slug: "startups-incubators",
    name: "Startups & Technology Ventures",
    category: "Innovation",
    overview:
      "ADYANTA Technologies helps startups and technology ventures plan and build digital products, MVPs, SaaS applications, customer portals, and internal platforms. Early-stage product work requires clear problem definition, a realistic first release, suitable architecture, and a way to learn from actual users. We help translate the product idea into prioritized journeys, modules, data structures, integrations, and release milestones, while avoiding premature complexity that can make an MVP expensive to maintain.",
    challenges: [
      "Limited development resources and tight product-validation timelines",
      "Need to balance MVP scope with future scalability",
      "Unclear technical architecture during early product stages",
      "Changing requirements as customer feedback and business priorities evolve",
      "Product scope expanding before core user needs and technical dependencies are validated",
    ],
    opportunities: [
      "Rapid development of focused MVP products",
      "Scalable SaaS and business application foundations",
      "Technical documentation and architecture planning",
      "Iterative releases informed by user feedback and product priorities",
      "Focused MVP releases, user feedback loops, product analytics, SaaS foundations, and prioritized feature roadmaps",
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
      "Team defines the primary user problem -> Core user journey and MVP scope are prioritized -> Product is built and tested -> Initial users provide feedback -> The roadmap is refined using validated needs and technical dependencies.",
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
      {
        question: "How should a startup decide what belongs in its first software release?",
        answer: "Prioritize the smallest set of features that lets the intended users complete the core task and gives the team meaningful feedback. Dependencies, security, data ownership, and the next likely product stages should still be considered.",
      },
    ],
  },

  {
    id: "ind-21",
    slug: "smes-enterprises",
    name: "SMEs & Enterprise Organizations",
    category: "Corporate",
    overview:
      "ADYANTA Technologies develops custom business software for SMEs and established enterprises that need better coordination across departments, locations, customers, and suppliers. Solutions can include ERP and CRM modules, workflow automation, dashboards, portals, integrations, reporting, and modernization of legacy applications. We start by mapping how the organization currently works, where records are duplicated, and which decisions need better information. The implementation roadmap is then prioritized around operational value, dependencies, user adoption, and the systems the business intends to retain.",
    challenges: [
      "Disconnected spreadsheets, SaaS tools, legacy applications, and departmental data",
      "Limited visibility into operational performance and pending tasks",
      "Technology systems that require excessive manual processes or customization",
      "Difficulty maintaining consistent workflows across departments and locations",
      "Departmental records, spreadsheets, approvals, and legacy applications creating duplicate work",
    ],
    opportunities: [
      "Centralized business software and management dashboards",
      "Custom workflow automation aligned with internal SOPs",
      "Modernization of legacy applications and integration of existing systems",
      "Operational reporting and controlled data sharing across departments",
      "Phased ERP and CRM modules, workflow automation, dashboards, integrations, and modernization around existing SOPs",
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
      "Management selects a high-impact process -> Existing records and approvals are mapped -> Priority module or integration is implemented -> Teams validate the workflow -> Additional departments and reports are introduced in planned phases.",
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
      {
        question: "Can enterprise software be introduced without replacing every existing system?",
        answer: "Yes. A phased approach can connect or modernize selected workflows while the organization continues using systems that remain fit for purpose. Data ownership, integration reliability, and operational support should guide the sequence.",
      },
    ],
  },
];
