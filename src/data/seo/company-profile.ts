/**
 * ADYANTA Technologies Pvt. Ltd.
 *
 * Central Company Identity
 * SEO + AEO + GEO Foundation
 *
 * This file is the single source of truth for company identity.
 *
 * Important:
 * - Unverified business details must not be published in schema.
 * - Organization schema is allowed.
 * - LocalBusiness schema remains disabled.
 * - No unverified service-area claims are generated.
 */

export type VerificationStatus = "verified" | "pending";

/* -------------------------------------------------------------------------- */
/* Company Identity                                                           */
/* -------------------------------------------------------------------------- */

export const COMPANY_PROFILE = {
  /**
   * Legal and public-facing identity
   */
  identity: {
    legalName: "ADYANTA Technologies Pvt. Ltd.",

    brandName: "ADYANTA Technologies",

    alternateName: ["ADYANTA"],

    slogan: "From Origin to Infinity",

    website: "https://adyanta.shivshaktiequipments.com/",

    description:
      "ADYANTA Technologies delivers innovative software development, enterprise applications, AI automation and digital transformation solutions.",

    language: "en",

    locale: "en_IN",
  },

  /* ------------------------------------------------------------------------ */
  /* Company Contact Information                                              */
  /* ------------------------------------------------------------------------ */

  contact: {
    /**
     * Existing project information.
     *
     * These values are centralized but marked pending verification.
     * They must not automatically enter structured data.
     */

    email: "adyantatechnologiespvtltd@gmail.com",

    phone: "+91 90047 63926",

    verificationStatus: "pending" as VerificationStatus,
  },

  /* ------------------------------------------------------------------------ */
  /* Company Address                                                          */
  /* ------------------------------------------------------------------------ */

  address: {
    /**
     * Existing address from project information.
     *
     * Do not treat this as a verified registered office address.
     */

    officeAddress:
      "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India",

    addressCountry: "IN",

    verificationStatus: "pending" as VerificationStatus,
  },

  /* ------------------------------------------------------------------------ */
  /* Service Areas                                                            */
  /* ------------------------------------------------------------------------ */

  serviceAreas: {
    /**
     * Add only confirmed service locations.
     *
     * Do not publish assumed international coverage.
     */

    locations: [] as string[],

    verificationStatus: "pending" as VerificationStatus,
  },

  /* ------------------------------------------------------------------------ */
  /* Social Media Profiles                                                    */
  /* ------------------------------------------------------------------------ */

  socialProfiles: {
    /**
     * Add official company profile URLs after verification.
     */

    linkedin: "https://www.linkedin.com/company/adyantatechnologies",

    facebook: "https://www.facebook.com/profile.php?id=61592650373384",

    instagram: "https://www.instagram.com/adyantatechnologies",

    youtube: "https://www.youtube.com/@adyantatechnologies",

    x: "https://twitter.com/adyantatechnologies",

    other: [] as string[],
  },

  /* ------------------------------------------------------------------------ */
  /* Company Expertise                                                        */
  /* ------------------------------------------------------------------------ */

  expertise: {
    /**
     * Broad company categories.
     *
     * These are organizational categories, not verified claims
     * about individual certifications or achievements.
     */

    categories: [
      "Software Development",
      "Web Application Development",
      "Enterprise Applications",
      "AI Automation",
      "Digital Transformation",
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* Structured Data Publishing Policy                                       */
  /* ------------------------------------------------------------------------ */

  schemaPolicy: {
    /**
     * Organization schema can be generated using verified identity fields.
     */
    organization: {
      enabled: true,

      includeLegalName: true,

      includeDescription: true,

      includeWebsite: true,

      includeSlogan: true,

      /**
       * These fields remain excluded until verified.
       */
      includeEmail: false,

      includeTelephone: false,

      includeAddress: false,

      includeAreaServed: false,

      includeSocialProfiles: false,
    },

    /**
     * LocalBusiness schema remains disabled.
     */
    localBusiness: {
      enabled: false,
    },

    /**
     * Website entity can be connected to the Organization entity.
     */
    website: {
      enabled: true,
    },
  },

} as const;

/* -------------------------------------------------------------------------- */
/* Export Individual Company Constants                                        */
/* -------------------------------------------------------------------------- */

export const COMPANY_LEGAL_NAME =
  COMPANY_PROFILE.identity.legalName;

export const COMPANY_BRAND_NAME =
  COMPANY_PROFILE.identity.brandName;

export const COMPANY_WEBSITE =
  COMPANY_PROFILE.identity.website;

export const COMPANY_DESCRIPTION =
  COMPANY_PROFILE.identity.description;

export const COMPANY_SLOGAN =
  COMPANY_PROFILE.identity.slogan;

/* -------------------------------------------------------------------------- */
/* Verification Helpers                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Returns true only when the company contact information is verified.
 */
export function isCompanyContactVerified(): boolean {
  return (
    COMPANY_PROFILE.contact.verificationStatus === "verified"
  );
}

/**
 * Returns true only when the office address is verified.
 */
export function isCompanyAddressVerified(): boolean {
  return (
    COMPANY_PROFILE.address.verificationStatus === "verified"
  );
}

/**
 * Returns true only when service areas are verified.
 */
export function areServiceAreasVerified(): boolean {
  return (
    COMPANY_PROFILE.serviceAreas.verificationStatus === "verified" &&
    COMPANY_PROFILE.serviceAreas.locations.length > 0
  );
}

/**
 * Returns verified social profile URLs.
 */
export function getVerifiedSocialProfiles(): string[] {
  return Object.values(COMPANY_PROFILE.socialProfiles)
    .flat()
    .filter(
      (value): value is string =>
        typeof value === "string" &&
        value.trim().length > 0,
    );
}