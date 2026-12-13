/**
 * ADYANTA Technologies
 * Centralized SEO + AEO + GEO Keyword Engine
 *
 * File: src/data/seo/keywords.ts
 *
 * Purpose:
 * - Central keyword dictionary.
 * - Primary and secondary keyword organization.
 * - Semantic keyword organization.
 * - AEO question-based keyword library.
 * - GEO company and entity keyword library.
 * - Search intent classification.
 *
 * IMPORTANT:
 * 1. No page-specific keyword assignment in this file.
 * 2. Search volumes and keyword difficulty are not assumed.
 * 3. Location keywords require business verification.
 * 4. Keywords are content planning signals.
 * 5. Do not generate a meta keywords tag.
 */

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export type KeywordIntent =
  | "informational"
  | "commercial"
  | "transactional"
  | "navigational"
  | "local";

export type KeywordVerification =
  | "candidate"
  | "verified";

export type KeywordCluster = {
  label: string;

  primary: readonly string[];

  secondary: readonly string[];

  semantic: readonly string[];

  intent: readonly KeywordIntent[];

  verification: KeywordVerification;
};

export type AEOQuestion = {
  question: string;

  topic: string;

  intent: "informational" | "commercial";
};

/* -------------------------------------------------------------------------- */
/* GLOBAL KEYWORD DICTIONARY                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Initial keyword candidates based on the ADYANTA project requirements.
 *
 * These are not confirmed search-volume or ranking opportunities.
 *
 * Individual page mapping will be implemented later.
 */

export const KEYWORD_DICTIONARY = {

  /* ------------------------------------------------------------------------ */
  /* 1. BRAND KEYWORDS                                                        */
  /* ------------------------------------------------------------------------ */

  brand: {
    label: "Brand Keywords",

    primary: [
      "ADYANTA Technologies",
    ],

    secondary: [
      "ADYANTA Technologies Pvt Ltd",
      "ADYANTA IT Company",
      "ADYANTA Technologies Software Development",
      "ADYANTA Software Solutions",
    ],

    semantic: [
      "ADYANTA Technologies company",
      "ADYANTA digital solutions",
      "ADYANTA technology services",
      "ADYANTA Technologies India",
    ],

    intent: [
      "navigational",
      "commercial",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 2. SOFTWARE DEVELOPMENT                                                  */
  /* ------------------------------------------------------------------------ */

  softwareDevelopment: {
    label: "Software Development",

    primary: [
      "Software Development Company India",
    ],

    secondary: [
      "Custom Software Development",
      "Software Development Services",
      "Enterprise Software Development",
      "Business Software Solutions",
    ],

    semantic: [
      "Custom business applications",
      "Enterprise application development",
      "Business software development",
      "Software product development",
      "Business process digitization",
      "Scalable software solutions",
      "Custom application development",
      "Digital business solutions",
    ],

    intent: [
      "commercial",
      "transactional",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 3. WEBSITE DEVELOPMENT                                                   */
  /* ------------------------------------------------------------------------ */

  websiteDevelopment: {
    label: "Website Development",

    primary: [
      "Website Development Company",
    ],

    secondary: [
      "Business Website Development",
      "Website Development Services",
      "Custom Website Development",
      "Professional Website Design",
    ],

    semantic: [
      "Responsive website development",
      "Custom business websites",
      "Corporate website development",
      "Website redesign services",
      "Website development solutions",
      "Frontend development",
      "Backend website development",
      "Full stack web development",
    ],

    intent: [
      "commercial",
      "transactional",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 4. LARAVEL AND PHP DEVELOPMENT                                           */
  /* ------------------------------------------------------------------------ */

  laravelDevelopment: {
    label: "Laravel and PHP Development",

    primary: [
      "Laravel Development Company India",
    ],

    secondary: [
      "PHP Development Services",
      "Laravel Web Development",
      "Custom Laravel Development",
      "PHP Application Development",
    ],

    semantic: [
      "Laravel application development",
      "Custom PHP applications",
      "Laravel backend development",
      "Laravel API development",
      "PHP business applications",
      "Database-driven web applications",
      "Laravel enterprise solutions",
    ],

    intent: [
      "commercial",
      "transactional",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 5. CRM DEVELOPMENT                                                       */
  /* ------------------------------------------------------------------------ */

  crm: {
    label: "Customer Relationship Management",

    primary: [
      "Custom CRM Development",
    ],

    secondary: [
      "CRM Software Development",
      "Custom CRM Software",
      "CRM Application Development",
    ],

    semantic: [
      "Customer management software",
      "Lead management system",
      "Sales management software",
      "Customer relationship management system",
      "Sales pipeline automation",
      "Customer data management",
      "Business CRM solutions",
      "CRM workflow automation",
    ],

    intent: [
      "commercial",
      "transactional",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 6. ERP DEVELOPMENT                                                       */
  /* ------------------------------------------------------------------------ */

  erp: {
    label: "Enterprise Resource Planning",

    primary: [
      "ERP Software Development",
    ],

    secondary: [
      "Custom ERP Solutions",
      "ERP Application Development",
      "ERP Software Company",
    ],

    semantic: [
      "Business management software",
      "Enterprise resource planning system",
      "Business process management",
      "Inventory management software",
      "Integrated business applications",
      "Enterprise workflow automation",
      "Centralized business management",
      "Custom ERP applications",
    ],

    intent: [
      "commercial",
      "transactional",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 7. HRMS DEVELOPMENT                                                      */
  /* ------------------------------------------------------------------------ */

  hrms: {
    label: "Human Resource Management System",

    primary: [
      "HRMS Software Development",
    ],

    secondary: [
      "HR Management Software",
      "Custom HRMS Development",
      "HR Software Solutions",
    ],

    semantic: [
      "Human resource management system",
      "Employee management software",
      "Payroll management software",
      "Attendance management system",
      "Employee database management",
      "HR workflow automation",
      "Human resource software",
      "Workforce management system",
    ],

    intent: [
      "commercial",
      "transactional",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 8. AI AND AUTOMATION                                                     */
  /* ------------------------------------------------------------------------ */

  aiAutomation: {
    label: "Artificial Intelligence and Automation",

    primary: [
      "AI Automation Services",
    ],

    secondary: [
      "Business Process Automation",
      "AI Solutions for Businesses",
      "Business Automation Services",
      "AI Application Development",
    ],

    semantic: [
      "Artificial intelligence solutions",
      "AI-powered business applications",
      "Intelligent workflow automation",
      "Business process digitization",
      "Automated business workflows",
      "AI integration services",
      "Intelligent business systems",
      "Operational process automation",
    ],

    intent: [
      "commercial",
      "informational",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 9. E-COMMERCE DEVELOPMENT                                                */
  /* ------------------------------------------------------------------------ */

  ecommerce: {
    label: "E-commerce Development",

    primary: [
      "eCommerce Website Development",
    ],

    secondary: [
      "Online Store Development",
      "Custom eCommerce Development",
      "eCommerce Application Development",
    ],

    semantic: [
      "Online shopping website",
      "E-commerce business solutions",
      "Custom online store",
      "Shopping cart development",
      "Product management system",
      "E-commerce administration",
      "Online business platform",
      "E-commerce website solutions",
    ],

    intent: [
      "commercial",
      "transactional",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 10. MOBILE APPLICATION DEVELOPMENT                                       */
  /* ------------------------------------------------------------------------ */

  mobileDevelopment: {
    label: "Mobile Application Development",

    primary: [
      "Mobile App Development Company",
    ],

    secondary: [
      "Android App Development",
      "Custom Mobile App Development",
      "Mobile Application Development Services",
    ],

    semantic: [
      "Business mobile applications",
      "Android application development",
      "Custom mobile software",
      "Mobile business solutions",
      "Cross-platform application development",
      "Mobile application integration",
      "Mobile software development",
    ],

    intent: [
      "commercial",
      "transactional",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 11. CLOUD DEVELOPMENT                                                    */
  /* ------------------------------------------------------------------------ */

  cloud: {
    label: "Cloud Application Development",

    primary: [
      "Cloud Application Development",
    ],

    secondary: [
      "Cloud Migration Services",
      "Cloud Software Development",
      "Cloud Application Solutions",
    ],

    semantic: [
      "Cloud-based business applications",
      "Cloud infrastructure solutions",
      "Cloud application architecture",
      "Application cloud migration",
      "Cloud integration services",
      "Scalable cloud applications",
      "Cloud computing solutions",
    ],

    intent: [
      "commercial",
      "informational",
    ],

    verification: "candidate",
  },

  /* ------------------------------------------------------------------------ */
  /* 12. LOCATION KEYWORDS                                                    */
  /* ------------------------------------------------------------------------ */

  location: {
    label: "Location-Based Keywords",

    primary: [
      "Software Company Navi Mumbai",
    ],

    secondary: [
      "IT Company Maharashtra",
      "Software Development Company Navi Mumbai",
      "Software Development Company Maharashtra",
    ],

    semantic: [
      "Technology company Navi Mumbai",
      "Software development services Maharashtra",
      "IT solutions India",
      "Software development services India",
    ],

    intent: [
      "local",
      "commercial",
    ],

    verification: "candidate",
  },

} as const satisfies Record<string, KeywordCluster>;

/* -------------------------------------------------------------------------- */
/* AEO — ANSWER ENGINE OPTIMIZATION QUESTIONS                                 */
/* -------------------------------------------------------------------------- */

/**
 * These are question-based content opportunities.
 *
 * Answers will be written later using verified company
 * capabilities and actual service information.
 *
 * Questions alone do not create FAQ structured data.
 */

export const AEO_QUESTION_KEYWORDS = [

  /* ------------------------------------------------------------------------ */
  /* General Software Development                                             */
  /* ------------------------------------------------------------------------ */

  {
    question: "What is custom software development?",
    topic: "softwareDevelopment",
    intent: "informational",
  },

  {
    question: "How does custom software development work?",
    topic: "softwareDevelopment",
    intent: "informational",
  },

  {
    question: "Why do businesses need custom software?",
    topic: "softwareDevelopment",
    intent: "informational",
  },

  {
    question: "How to choose a software development company in India?",
    topic: "softwareDevelopment",
    intent: "commercial",
  },

  /* ------------------------------------------------------------------------ */
  /* Website Development                                                      */
  /* ------------------------------------------------------------------------ */

  {
    question: "How much does website development cost in India?",
    topic: "websiteDevelopment",
    intent: "commercial",
  },

  {
    question: "How long does it take to develop a business website?",
    topic: "websiteDevelopment",
    intent: "informational",
  },

  {
    question: "What makes a business website effective?",
    topic: "websiteDevelopment",
    intent: "informational",
  },

  /* ------------------------------------------------------------------------ */
  /* Laravel and PHP                                                          */
  /* ------------------------------------------------------------------------ */

  {
    question: "What is Laravel used for?",
    topic: "laravelDevelopment",
    intent: "informational",
  },

  {
    question: "Why use Laravel for web application development?",
    topic: "laravelDevelopment",
    intent: "informational",
  },

  /* ------------------------------------------------------------------------ */
  /* CRM                                                                      */
  /* ------------------------------------------------------------------------ */

  {
    question: "What is CRM software?",
    topic: "crm",
    intent: "informational",
  },

  {
    question: "What are the benefits of custom CRM software?",
    topic: "crm",
    intent: "informational",
  },

  {
    question: "Custom CRM vs ready-made CRM: What is the difference?",
    topic: "crm",
    intent: "commercial",
  },

  /* ------------------------------------------------------------------------ */
  /* ERP                                                                      */
  /* ------------------------------------------------------------------------ */

  {
    question: "What is ERP software?",
    topic: "erp",
    intent: "informational",
  },

  {
    question: "How does ERP software help businesses?",
    topic: "erp",
    intent: "informational",
  },

  {
    question: "When does a business need custom ERP software?",
    topic: "erp",
    intent: "commercial",
  },

  /* ------------------------------------------------------------------------ */
  /* HRMS                                                                     */
  /* ------------------------------------------------------------------------ */

  {
    question: "What is HRMS software?",
    topic: "hrms",
    intent: "informational",
  },

  {
    question: "How can HRMS software improve employee management?",
    topic: "hrms",
    intent: "informational",
  },

  /* ------------------------------------------------------------------------ */
  /* AI and Automation                                                        */
  /* ------------------------------------------------------------------------ */

  {
    question: "How to automate business operations?",
    topic: "aiAutomation",
    intent: "informational",
  },

  {
    question: "What business processes can be automated using AI?",
    topic: "aiAutomation",
    intent: "informational",
  },

  {
    question: "How can AI improve business productivity?",
    topic: "aiAutomation",
    intent: "informational",
  },

  /* ------------------------------------------------------------------------ */
  /* E-commerce                                                               */
  /* ------------------------------------------------------------------------ */

  {
    question: "What features does an eCommerce website need?",
    topic: "ecommerce",
    intent: "informational",
  },

  {
    question: "How much does eCommerce website development cost?",
    topic: "ecommerce",
    intent: "commercial",
  },

  /* ------------------------------------------------------------------------ */
  /* Mobile Application Development                                           */
  /* ------------------------------------------------------------------------ */

  {
    question: "How much does mobile app development cost?",
    topic: "mobileDevelopment",
    intent: "commercial",
  },

  {
    question: "What is the difference between native and cross-platform apps?",
    topic: "mobileDevelopment",
    intent: "informational",
  },

  /* ------------------------------------------------------------------------ */
  /* Cloud                                                                    */
  /* ------------------------------------------------------------------------ */

  {
    question: "What is cloud application development?",
    topic: "cloud",
    intent: "informational",
  },

  {
    question: "When should a business migrate applications to the cloud?",
    topic: "cloud",
    intent: "commercial",
  },

] as const satisfies readonly AEOQuestion[];

/* -------------------------------------------------------------------------- */
/* GEO — GENERATIVE ENGINE OPTIMIZATION ENTITY KEYWORDS                       */
/* -------------------------------------------------------------------------- */

/**
 * Centralized entity vocabulary for consistent company references.
 *
 * These phrases help organize company identity and subject relationships.
 * They are not evidence of certifications, market leadership,
 * international offices or geographical coverage.
 */

export const GEO_ENTITY_KEYWORDS = {

  /* ------------------------------------------------------------------------ */
  /* Company Identity                                                         */
  /* ------------------------------------------------------------------------ */

  company: [
    "ADYANTA Technologies",
    "ADYANTA Technologies Pvt. Ltd.",
    "ADYANTA",
  ],

  /* ------------------------------------------------------------------------ */
  /* Company Category                                                         */
  /* ------------------------------------------------------------------------ */

  businessCategory: [
    "Software Development Company",
    "Technology Solutions Company",
    "IT Services Company",
  ],

  /* ------------------------------------------------------------------------ */
  /* Technology Entities                                                      */
  /* ------------------------------------------------------------------------ */

  technologies: [
    "Software Development",
    "Web Development",
    "Laravel",
    "PHP",
    "CRM",
    "ERP",
    "HRMS",
    "Artificial Intelligence",
    "Business Automation",
    "Mobile Application Development",
    "Cloud Application Development",
    "eCommerce Development",
  ],

  /* ------------------------------------------------------------------------ */
  /* Business Problem Entities                                                */
  /* ------------------------------------------------------------------------ */

  businessProblems: [
    "Business Process Automation",
    "Manual Workflow Management",
    "Customer Relationship Management",
    "Enterprise Resource Planning",
    "Employee Management",
    "Digital Business Operations",
    "Business Application Integration",
  ],

  /* ------------------------------------------------------------------------ */
  /* Business Solution Entities                                               */
  /* ------------------------------------------------------------------------ */

  businessSolutions: [
    "Custom Software Solutions",
    "Enterprise Applications",
    "Business Management Systems",
    "CRM Applications",
    "ERP Applications",
    "HRMS Applications",
    "AI-Powered Automation",
    "Digital Transformation Solutions",
  ],

} as const;

/* -------------------------------------------------------------------------- */
/* KEYWORD USAGE POLICY                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Keyword implementation rules.
 */

export const SEO_KEYWORD_POLICY = {

  /**
   * Do not generate the obsolete meta keywords tag.
   */
  useMetaKeywordsTag: false,

  /**
   * Keywords should be used naturally in visible page content.
   */
  naturalLanguageUsage: true,

  /**
   * Do not force multiple primary keywords onto a single page.
   */
  avoidKeywordStuffing: true,

  /**
   * Each page will receive its own keyword mapping later.
   */
  pageWiseMappingEnabled: false,

  /**
   * No search-volume or competition metrics are assumed.
   */
  searchMetricsVerified: false,

  /**
   * Location keywords need actual business verification.
   */
  locationKeywordsRequireVerification: true,

  /**
   * GEO entity terms must match actual company information.
   */
  entityConsistencyRequired: true,

  /**
   * AEO questions require genuine, useful answers before
   * any relevant answer schema can be generated.
   */
  requireActualAnswers: true,

} as const;

/* -------------------------------------------------------------------------- */
/* KEYWORD TYPES                                                              */
/* -------------------------------------------------------------------------- */

export type KeywordCategory = keyof typeof KEYWORD_DICTIONARY;

export type AEOQuestionTopic =
  (typeof AEO_QUESTION_KEYWORDS)[number]["topic"];

/* -------------------------------------------------------------------------- */
/* HELPER — REMOVE DUPLICATE KEYWORDS                                         */
/* -------------------------------------------------------------------------- */

/**
 * Normalize keyword text for duplicate detection.
 *
 * Original capitalization is preserved in returned values.
 */

function uniqueKeywords(
  keywords: readonly string[],
): string[] {
  const seen = new Set<string>();

  return keywords.filter((keyword) => {
    const normalized = keyword
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");

    if (!normalized || seen.has(normalized)) {
      return false;
    }

    seen.add(normalized);

    return true;
  });
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET A KEYWORD CLUSTER                                             */
/* -------------------------------------------------------------------------- */

/**
 * Returns all keywords associated with one category.
 *
 * Example:
 * getKeywordCluster("crm")
 */

export function getKeywordCluster(
  category: KeywordCategory,
): string[] {
  const cluster = KEYWORD_DICTIONARY[category];

  return uniqueKeywords([
    ...cluster.primary,
    ...cluster.secondary,
    ...cluster.semantic,
  ]);
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET PRIMARY KEYWORDS                                              */
/* -------------------------------------------------------------------------- */

/**
 * Returns only primary keywords for a category.
 */

export function getPrimaryKeywords(
  category: KeywordCategory,
): readonly string[] {
  return KEYWORD_DICTIONARY[category].primary;
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET SECONDARY KEYWORDS                                            */
/* -------------------------------------------------------------------------- */

/**
 * Returns only secondary keywords for a category.
 */

export function getSecondaryKeywords(
  category: KeywordCategory,
): readonly string[] {
  return KEYWORD_DICTIONARY[category].secondary;
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET SEMANTIC KEYWORDS                                             */
/* -------------------------------------------------------------------------- */

/**
 * Returns semantic keyword variations for a category.
 */

export function getSemanticKeywords(
  category: KeywordCategory,
): readonly string[] {
  return KEYWORD_DICTIONARY[category].semantic;
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET ALL KEYWORDS                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Returns all unique SEO keywords across all categories.
 *
 * This is a dictionary output, not a page keyword assignment.
 */

export function getAllSeoKeywords(): string[] {
  const allKeywords = Object.values(KEYWORD_DICTIONARY).flatMap(
    (cluster) => [
      ...cluster.primary,
      ...cluster.secondary,
      ...cluster.semantic,
    ],
  );

  return uniqueKeywords(allKeywords);
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET ALL AEO QUESTIONS                                             */
/* -------------------------------------------------------------------------- */

/**
 * Returns the complete AEO question library.
 */

export function getAEOQuestions(): readonly AEOQuestion[] {
  return AEO_QUESTION_KEYWORDS;
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET AEO QUESTIONS BY TOPIC                                        */
/* -------------------------------------------------------------------------- */

/**
 * Example:
 * getAEOQuestionsByTopic("crm")
 */

export function getAEOQuestionsByTopic(
  topic: AEOQuestionTopic,
): AEOQuestion[] {
  return AEO_QUESTION_KEYWORDS.filter(
    (item) => item.topic === topic,
  );
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET GEO ENTITY KEYWORDS                                           */
/* -------------------------------------------------------------------------- */

/**
 * Returns all unique GEO entity vocabulary.
 */

export function getAllGeoEntities(): string[] {
  return uniqueKeywords([
    ...GEO_ENTITY_KEYWORDS.company,
    ...GEO_ENTITY_KEYWORDS.businessCategory,
    ...GEO_ENTITY_KEYWORDS.technologies,
    ...GEO_ENTITY_KEYWORDS.businessProblems,
    ...GEO_ENTITY_KEYWORDS.businessSolutions,
  ]);
}

/* -------------------------------------------------------------------------- */
/* HELPER — GET KEYWORD CATEGORIES                                            */
/* -------------------------------------------------------------------------- */

/**
 * Returns available keyword category identifiers.
 */

export function getKeywordCategories(): KeywordCategory[] {
  return Object.keys(KEYWORD_DICTIONARY) as KeywordCategory[];
}