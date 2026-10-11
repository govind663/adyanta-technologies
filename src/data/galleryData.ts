import type { GalleryItem } from "@/types/adyanta";

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Cloud Infrastructure & High-Availability Architecture",
    category: "Cloud",
    imageUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Server infrastructure representing cloud hosting, enterprise application deployment, and high-availability architecture",
    caption:
      "Scalable cloud infrastructure and server architecture for enterprise applications, APIs, secure web platforms, deployment automation, monitoring, and resilient digital services.",
    tags: [
      "Cloud Computing",
      "Cloud Infrastructure",
      "DevOps",
      "Server Management",
      "High Availability",
      "Application Hosting",
      "Infrastructure Security",
    ],
    featured: true,
  },
  {
    id: "gal-2",
    title: "Enterprise AI & Machine Learning Solutions",
    category: "AI",
    imageUrl:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    altText:
      "Artificial intelligence visualization representing machine learning, intelligent automation, and enterprise AI applications",
    caption:
      "Practical AI solutions for business workflows, document processing, knowledge retrieval, conversational assistants, data analysis, and intelligent process automation, with appropriate human oversight.",
    tags: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "AI Automation",
      "Natural Language Processing",
      "Enterprise AI",
      "Conversational AI",
    ],
    featured: true,
  },
  {
    id: "gal-3",
    title: "Enterprise ERP & CRM Management Dashboards",
    category: "ERP/CRM",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Business analytics dashboard representing enterprise resource planning, customer relationship management, and operational reporting",
    caption:
      "Integrated ERP and CRM platforms that help businesses manage sales, customers, inventory, procurement, operational workflows, reporting, and business performance from connected systems.",
    tags: [
      "ERP Software",
      "CRM Software",
      "Enterprise Software",
      "Business Process Automation",
      "Business Intelligence",
      "Inventory Management",
      "Operational Analytics",
    ],
    featured: true,
  },
  {
    id: "gal-4",
    title: "Mobile Applications for Enterprise & Field Operations",
    category: "Mobile",
    imageUrl:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Smartphone displaying a mobile application interface, representing enterprise mobility and digital field operations",
    caption:
      "Mobile application engineering for Android and iOS, including field inspections, service management, logistics, customer portals, data collection, API integration, and offline-capable workflows where required.",
    tags: [
      "Mobile App Development",
      "Android Development",
      "iOS Development",
      "React Native",
      "Enterprise Mobility",
      "Field Operations",
      "API Integration",
    ],
    featured: true,
  },
  {
    id: "gal-5",
    title: "Municipal E-Governance & Citizen Service Platforms",
    category: "Government",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Modern administrative buildings representing public sector technology, digital governance, and municipal service delivery",
    caption:
      "Digital governance solutions for citizen applications, online service requests, departmental workflows, public information, document management, application tracking, and streamlined municipal administration.",
    tags: [
      "E-Governance",
      "Municipal Software",
      "Government Technology",
      "Citizen Service Portals",
      "Digital Administration",
      "Public Sector Software",
      "Workflow Automation",
    ],
    featured: true,
  },
  {
    id: "gal-6",
    title: "Industrial Manufacturing & Engineering Automation",
    category: "Manufacturing",
    imageUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Industrial engineering environment representing manufacturing processes, equipment management, and digital engineering solutions",
    caption:
      "Digital solutions for manufacturers and engineering companies, including technical product catalogues, equipment specifications, enquiry management, RFQ workflows, inventory visibility, and operational process automation.",
    tags: [
      "Industrial Software",
      "Manufacturing Technology",
      "Engineering Solutions",
      "Process Equipment",
      "B2B Platforms",
      "RFQ Management",
      "Workflow Automation",
    ],
    featured: true,
  },
  {
    id: "gal-7",
    title: "Healthcare Software & Digital Patient Workflows",
    category: "Healthcare",
    imageUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Healthcare professional using a digital device in a clinical environment, representing healthcare software and patient workflows",
    caption:
      "Healthcare technology for appointment scheduling, patient portals, administrative workflows, secure information access, telehealth integrations, and connected digital services designed around privacy and access controls.",
    tags: [
      "Healthcare Software",
      "Digital Health",
      "Patient Portals",
      "Medical Administration",
      "Appointment Management",
      "Telemedicine",
      "Data Privacy",
    ],
    featured: false,
  },
  {
    id: "gal-8",
    title: "ADYANTA Technologies Engineering & Collaboration",
    category: "Office/Team",
    imageUrl:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Software professionals collaborating in a team environment, representing software engineering, technology planning, and project collaboration",
    caption:
      "A representation of the collaborative engineering approach behind ADYANTA Technologies' software development, web applications, integrations, cloud solutions, and digital transformation services.",
    tags: [
      "ADYANTA Technologies",
      "Software Engineering",
      "Technology Consulting",
      "Application Development",
      "Project Collaboration",
      "Digital Transformation",
    ],
    featured: true,
  },
  {
    id: "gal-9",
    title: "Cybersecurity & Application Security Engineering",
    category: "Technology",
    imageUrl:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Cybersecurity workstation representing application security, access control, security monitoring, and digital risk management",
    caption:
      "Security-focused engineering covering authentication, authorization, input validation, secure configuration, dependency management, vulnerability remediation, logging, and infrastructure hardening.",
    tags: [
      "Cybersecurity",
      "Application Security",
      "Secure Authentication",
      "OWASP",
      "Vulnerability Management",
      "Security Monitoring",
      "Infrastructure Hardening",
    ],
    featured: false,
  },
  {
    id: "gal-10",
    title: "Modern Web Development with React & TypeScript",
    category: "Web",
    imageUrl:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Developer workstation with a computer and code editor representing modern frontend engineering and web application development",
    caption:
      "Modern web application development using React, TypeScript, reusable components, responsive layouts, accessible interfaces, API integrations, maintainable architecture, and performance-conscious implementation.",
    tags: [
      "Web Development",
      "React",
      "TypeScript",
      "Frontend Engineering",
      "Tailwind CSS",
      "Responsive Design",
      "Accessibility",
    ],
    featured: false,
  },
  {
    id: "gal-11",
    title: "Custom Software Architecture & API Engineering",
    category: "Software",
    imageUrl:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Technology team planning software architecture and system workflows, representing custom software design and API engineering",
    caption:
      "Custom software engineering across application architecture, data modeling, database design, API development, third-party integrations, modular systems, and scalable enterprise workflows.",
    tags: [
      "Custom Software",
      "Software Architecture",
      "API Development",
      "System Integration",
      "Database Design",
      "Enterprise Applications",
      "Scalable Systems",
    ],
    featured: false,
  },
  {
    id: "gal-12",
    title: "Digital Transformation & E-Governance Technology",
    category: "Events",
    imageUrl:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
    altText:
      "Technology conference environment representing digital transformation, software innovation, and public sector technology discussions",
    caption:
      "A visual representation of technology demonstrations and knowledge-sharing around enterprise software, digital governance, workflow modernization, system integration, and citizen-focused digital services.",
    tags: [
      "Digital Transformation",
      "E-Governance",
      "Enterprise Technology",
      "Workflow Modernization",
      "Software Innovation",
      "Technology Consulting",
    ],
    featured: false,
  },
];