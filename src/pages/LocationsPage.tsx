import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";

import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Filter,
  Globe2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageMeta from "@/components/common/PageMeta";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { LOCATIONS_DATA, COMPANY_INFO } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

const DEFAULT_PHONE = "+91 90047 63926";
const DEFAULT_EMAIL = "adyantatechnologiespvtltd@gmail.com";
const DEFAULT_ADDRESS =
  "Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1920&auto=format&fit=crop";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const eyebrowClass =
  "text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400";

const primaryButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60";

const secondaryButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-amber-500/70 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500 hover:text-[#071A3D]";

type LocationRecord = (typeof LOCATIONS_DATA)[number];

type LocationParams = {
  country?: string;
  state?: string;
  city?: string;
};

const normalize = (value: string) => value.trim().toLowerCase();

const getLocationState = (location: LocationRecord) =>
  location.state || location.stateOrRegion || "";

const getLocationPath = (location: LocationRecord) => {
  const locationState = getLocationState(location);

  return `/locations/${location.country.toLowerCase()}/${locationState.toLowerCase()}/${location.city.toLowerCase()}`;
};

const getPhoneHref = (phone: string) =>
  `tel:${phone.replace(/[^\d+]/g, "")}`;

const LocationPinMark: React.FC<{ className?: string }> = ({
  className = "h-6 w-6",
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 42s14-13.2 14-25A14 14 0 1 0 10 17c0 11.8 14 25 14 25Z"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="17" r="5" stroke="currentColor" strokeWidth="2.6" />
    <path
      d="M17.5 34.5h13"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      opacity=".55"
    />
  </svg>
);

const RegionalNetworkMark: React.FC<{ className?: string }> = ({
  className = "h-10 w-10",
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="7" stroke="currentColor" strokeWidth="2.8" />
    <circle cx="12" cy="15" r="5" stroke="currentColor" strokeWidth="2.8" />
    <circle cx="52" cy="15" r="5" stroke="currentColor" strokeWidth="2.8" />
    <circle cx="12" cy="49" r="5" stroke="currentColor" strokeWidth="2.8" />
    <circle cx="52" cy="49" r="5" stroke="currentColor" strokeWidth="2.8" />
    <path
      d="m17 19 10 9m10 0 10-9M17 45l10-9m10 0 10 9"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

const ContactDetail: React.FC<{
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}> = ({ icon: Icon, label, children }) => (
  <div className="flex min-w-0 items-start gap-3 rounded-xl border border-border/70 bg-muted/30 p-4">
    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
      <Icon className="h-4 w-4" aria-hidden="true" />
    </span>
    <div className="min-w-0">
      <p className="text-xs font-semibold text-foreground">{label}</p>
      <div className="mt-1 break-words text-xs leading-5 text-muted-foreground">
        {children}
      </div>
    </div>
  </div>
);

export const LocationsPage: React.FC = () => {
  const { country, state, city } = useParams<LocationParams>();
  const [searchParams, setSearchParams] = useSearchParams();

  const companyPhone = COMPANY_INFO.phone || DEFAULT_PHONE;
  const companyEmail = COMPANY_INFO.email || DEFAULT_EMAIL;
  const companyAddress = COMPANY_INFO.location || DEFAULT_ADDRESS;

  const matchedLocation = useMemo(() => {
    if (!city) return null;

    return (
      LOCATIONS_DATA.find((location) => {
        const cityMatches =
          normalize(location.city) === normalize(city);
        const countryMatches = country
          ? normalize(location.country) === normalize(country)
          : true;
        const locationState = getLocationState(location);
        const stateMatches = state
          ? normalize(locationState) === normalize(state)
          : true;

        return cityMatches && countryMatches && stateMatches;
      }) || null
    );
  }, [city, country, state]);

  const countries = useMemo(
    () => [
      "all",
      ...Array.from(
        new Set(LOCATIONS_DATA.map((location) => location.country)),
      ).sort((a, b) => a.localeCompare(b)),
    ],
    [],
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("all");

  const rawPage = Number(searchParams.get("page") || "1");
  const requestedPage =
    Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const normalizedSearch = normalize(searchQuery);

  const filteredLocations = useMemo(() => {
    return LOCATIONS_DATA.filter((location) => {
      const locationState = getLocationState(location);
      const matchesCountry =
        selectedCountry === "all" || location.country === selectedCountry;

      if (!matchesCountry) return false;
      if (!normalizedSearch) return true;

      const searchableContent = [
        location.city,
        location.country,
        locationState,
        location.address,
        location.description,
        location.phone,
        location.email,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(normalizedSearch);
    });
  }, [normalizedSearch, selectedCountry]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLocations.length / ITEMS_PER_PAGE),
  );
  const currentPage = Math.min(requestedPage, totalPages);

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    const page = next.get("page");
    let changed = false;

    if (page !== null) {
      if (currentPage <= 1) {
        next.delete("page");
      } else if (page !== String(currentPage)) {
        next.set("page", String(currentPage));
      } else {
        return;
      }
      changed = true;
    }

    if (changed) {
      setSearchParams(next, { replace: true });
    }
  }, [currentPage, searchParams, setSearchParams]);

  const paginatedLocations = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredLocations.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, filteredLocations]);

  const updatePage = (page: number, replace = false) => {
    const safePage = Math.max(1, Math.min(page, totalPages));
    const next = new URLSearchParams(searchParams);

    if (safePage <= 1) next.delete("page");
    else next.set("page", String(safePage));

    setSearchParams(next, { replace });

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSearchQuery(event.target.value);
    updatePage(1, true);
  };

  const handleCountryChange = (countryName: string) => {
    setSelectedCountry(countryName);
    updatePage(1, true);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCountry("all");
    updatePage(1, true);
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || selectedCountry !== "all";

  const locationsSchema = useMemo(() => {
    if (matchedLocation) {
      const locationState = getLocationState(matchedLocation);
      const locationUrl = `${SITE_URL}${getLocationPath(matchedLocation)}`;
      const locationPhone = matchedLocation.phone || companyPhone;
      const locationEmail = matchedLocation.email || companyEmail;

      return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${locationUrl}#location`,
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: locationUrl,
        description: matchedLocation.description,
        telephone: locationPhone,
        email: locationEmail,
        address: {
          "@type": "PostalAddress",
          streetAddress: matchedLocation.address,
          addressLocality: matchedLocation.city,
          addressRegion: locationState,
          addressCountry: matchedLocation.country,
        },
        parentOrganization: {
          "@type": "Organization",
          name: "ADYANTA Technologies Pvt. Ltd.",
          url: SITE_URL,
        },
        areaServed: {
          "@type": "City",
          name: matchedLocation.city,
        },
      };
    }

    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/locations#webpage`,
      url: `${SITE_URL}/locations`,
      name: "Locations & Service Footprint | Pan-India & Global",
      description:
        "Explore ADYANTA Technologies' regional service footprint, corporate presence and delivery locations across Navi Mumbai, Maharashtra, Pan-India and international markets.",
      about: {
        "@type": "Organization",
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: SITE_URL,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: LOCATIONS_DATA.length,
        itemListElement: LOCATIONS_DATA.map((location, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${location.city}, ${getLocationState(location)}`,
          url: `${SITE_URL}${getLocationPath(location)}`,
        })),
      },
    };
  }, [matchedLocation, companyPhone, companyEmail]);

  const isInvalidCity = Boolean(city && !matchedLocation);
  const locationTitle = matchedLocation
    ? `Software Development in ${matchedLocation.city}, ${getLocationState(matchedLocation)}`
    : isInvalidCity
      ? "Location Not Found"
      : "Locations & Service Footprint | Pan-India & Global";
  const locationDescription = matchedLocation?.description ||
    (isInvalidCity
      ? "The requested ADYANTA Technologies location could not be found. Explore the complete regional locations and service footprint."
      : "Explore ADYANTA Technologies' corporate presence and software engineering delivery footprint across Navi Mumbai, Maharashtra, Pan-India and global markets.");
  const canonicalPath = matchedLocation
    ? getLocationPath(matchedLocation)
    : "/locations";

  const pageSchema = useMemo(() => {
    if (isInvalidCity) return undefined;
    return locationsSchema;
  }, [isInvalidCity, locationsSchema]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageMeta
        title={locationTitle}
        description={locationDescription}
        canonicalPath={canonicalPath}
        type={matchedLocation ? "service" : "website"}
        ogImageAlt={
          matchedLocation
            ? `ADYANTA Technologies software engineering services in ${matchedLocation.city}`
            : "ADYANTA Technologies regional locations and service footprint"
        }
        noindex={isInvalidCity}
      />

      {pageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(pageSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {isInvalidCity ? (
        <>
          <BreadcrumbHero
            title="Location Not Found"
            subtitle="The requested regional location is not available in the current ADYANTA Technologies directory."
            badge="Locations"
            breadcrumbs={[
              { label: "Locations", path: "/locations" },
              { label: "Not Found" },
            ]}
            bgImage={HERO_IMAGE}
          />

          <main id="main-content" className="flex-1 bg-background py-16">
            <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
              <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <LocationPinMark className="h-9 w-9" />
                </span>

                <p className={`mt-5 ${eyebrowClass}`}>Regional Directory</p>
                <h1 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  Regional Location Not Found
                </h1>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                  Please return to the locations directory to explore available
                  ADYANTA Technologies service and delivery locations.
                </p>

                <Link to="/locations" className={`${primaryButtonClass} mt-6 ${focusRing}`}>
                  Explore All Locations
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </main>
        </>
      ) : (
        <>
          <BreadcrumbHero
            title={
              matchedLocation
                ? `Technology Engineering in ${matchedLocation.city}`
                : "Corporate Footprint & Delivery Centers"
            }
            subtitle={
              matchedLocation
                ? matchedLocation.description
                : "Anchored by our corporate headquarters in Kamothe, Navi Mumbai, we engineer and deliver mission-critical software solutions across Maharashtra, Pan-India, and international corridors."
            }
            badge={
              matchedLocation
                ? matchedLocation.isHQ
                  ? "Corporate Headquarters"
                  : "Regional Delivery Location"
                : "Physical & Regional Delivery Nodes"
            }
            breadcrumbs={
              matchedLocation
                ? [
                    { label: "Locations", path: "/locations" },
                    {
                      label: `${matchedLocation.city}, ${matchedLocation.country}`,
                    },
                  ]
                : [{ label: "Locations" }]
            }
            bgImage={HERO_IMAGE}
          />

          <main id="main-content" className="flex-1">
            {matchedLocation ? (
              <>
                {/* City detail */}
                <section
                  aria-labelledby="location-overview-heading"
                  className="bg-background py-12 sm:py-16 lg:py-20"
                >
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                      <div className="min-w-0 space-y-10 lg:col-span-8">
                        <header className="space-y-5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                              <LocationPinMark className="h-4 w-4" />
                              {matchedLocation.city}
                            </span>

                            {matchedLocation.isHQ && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground">
                                <ShieldCheck
                                  className="h-3.5 w-3.5 text-emerald-600"
                                  aria-hidden="true"
                                />
                                Corporate HQ
                              </span>
                            )}
                          </div>

                          <div>
                            <p className={eyebrowClass}>
                              Regional Technology Presence
                            </p>
                            <h1
                              id="location-overview-heading"
                              className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                            >
                              {matchedLocation.city}, {getLocationState(matchedLocation)}
                            </h1>
                            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                              {matchedLocation.description}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                              <Building2
                                className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                                aria-hidden="true"
                              />
                              <div>
                                <p className="text-xs font-semibold text-foreground">
                                  Regional Coverage
                                </p>
                                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                  {matchedLocation.city}, {getLocationState(matchedLocation)}, {matchedLocation.country}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                              <Globe2
                                className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                                aria-hidden="true"
                              />
                              <div>
                                <p className="text-xs font-semibold text-foreground">
                                  Delivery Capability
                                </p>
                                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                  Regional coordination with broader Pan-India and international delivery.
                                </p>
                              </div>
                            </div>
                          </div>
                        </header>

                        {/* Regional contact */}
                        <section
                          aria-labelledby="location-contact-heading"
                          className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                              <p className={eyebrowClass}>Regional Contact</p>
                              <h2
                                id="location-contact-heading"
                                className="mt-2 font-display text-2xl font-bold text-foreground"
                              >
                                {matchedLocation.city} Office & Contact
                              </h2>
                            </div>
                            {matchedLocation.isHQ && (
                              <span className="w-fit rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                Primary Corporate Location
                              </span>
                            )}
                          </div>

                          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <ContactDetail icon={Building2} label="Office Address">
                              {matchedLocation.address || companyAddress}
                            </ContactDetail>
                            <ContactDetail icon={MapPin} label="Service Region">
                              {matchedLocation.city}, {getLocationState(matchedLocation)}, {matchedLocation.country}
                            </ContactDetail>
                            <ContactDetail icon={Phone} label="Phone Contact">
                              <a
                                href={getPhoneHref(matchedLocation.phone || companyPhone)}
                                className={`font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 ${focusRing}`}
                              >
                                {matchedLocation.phone || companyPhone}
                              </a>
                            </ContactDetail>
                            <ContactDetail icon={Mail} label="Corporate Email">
                              <a
                                href={`mailto:${matchedLocation.email || companyEmail}`}
                                className={`break-all font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 ${focusRing}`}
                              >
                                {matchedLocation.email || companyEmail}
                              </a>
                            </ContactDetail>
                          </div>

                          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <Link to="/contact" className={`${primaryButtonClass} ${focusRing}`}>
                              Schedule a Discussion
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Link to="/portfolio" className={`${secondaryButtonClass} ${focusRing}`}>
                              Explore Portfolio
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </section>

                        {/* Regional capabilities */}
                        <section
                          aria-labelledby="regional-capabilities-heading"
                          className="space-y-5"
                        >
                          <div>
                            <p className={eyebrowClass}>Engineering Coverage</p>
                            <h2
                              id="regional-capabilities-heading"
                              className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl"
                            >
                              Software Engineering Services in {matchedLocation.city}
                            </h2>
                            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                              ADYANTA Technologies supports organizations in {matchedLocation.city} with custom software engineering, enterprise applications, workflow automation, web platforms, AI integration, cloud infrastructure, cybersecurity and digital transformation services.
                            </p>
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {[
                              "Custom Software Development",
                              "Enterprise Web Applications",
                              "AI & Business Automation",
                              "ERP, CRM & Workflow Systems",
                              "Cloud & DevOps Engineering",
                              "Cybersecurity & API Integration",
                            ].map((capability) => (
                              <div
                                key={capability}
                                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                              >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                                  <CheckCircle2
                                    className="h-4 w-4 text-amber-600 dark:text-amber-400"
                                    aria-hidden="true"
                                  />
                                </span>
                                <span className="pt-1 text-sm font-medium leading-6 text-foreground">
                                  {capability}
                                </span>
                              </div>
                            ))}
                          </div>
                        </section>
                      </div>

                      {/* City sidebar */}
                      <aside
                        aria-label="Location summary and company contact"
                        className="min-w-0 lg:col-span-4"
                      >
                        <div className="space-y-5 lg:sticky lg:top-28">
                          <section
                            aria-labelledby="regional-summary-heading"
                            className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
                          >
                            <div className="flex items-center gap-3">
                              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                <RegionalNetworkMark className="h-7 w-7" />
                              </span>
                              <div>
                                <p className={eyebrowClass}>Location Summary</p>
                                <h2
                                  id="regional-summary-heading"
                                  className="mt-1 font-display text-lg font-bold text-foreground"
                                >
                                  {matchedLocation.city} Delivery Node
                                </h2>
                              </div>
                            </div>

                            <div className="mt-5 space-y-4 border-t border-border pt-5">
                              <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                                <div>
                                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                    Location
                                  </p>
                                  <p className="mt-1 text-xs leading-5 text-foreground">
                                    {matchedLocation.city}, {getLocationState(matchedLocation)}, {matchedLocation.country}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-start gap-3">
                                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                                <div>
                                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                    Address
                                  </p>
                                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                    {matchedLocation.address || companyAddress}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="mt-6 grid gap-2">
                              <Link to="/get-a-quote" className={`${primaryButtonClass} ${focusRing}`}>
                                Get a Project Quote
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </Link>
                              <Link to="/services" className={`${secondaryButtonClass} ${focusRing}`}>
                                Explore Services
                              </Link>
                            </div>
                          </section>

                          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                            <p className={eyebrowClass}>Company Contact</p>
                            <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                              ADYANTA Technologies
                            </h2>
                            <div className="mt-5 space-y-4">
                              <a
                                href={getPhoneHref(companyPhone)}
                                className={`flex items-center gap-3 text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${focusRing}`}
                              >
                                <Phone className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                                {companyPhone}
                              </a>
                              <a
                                href={`mailto:${companyEmail}`}
                                className={`flex items-start gap-3 break-all text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${focusRing}`}
                              >
                                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                                {companyEmail}
                              </a>
                            </div>
                          </section>
                        </div>
                      </aside>
                    </div>
                  </div>
                </section>

                {/* City navigation */}
                <section className="border-t border-border/60 bg-card py-12 sm:py-14">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
                      <p className={eyebrowClass}>Explore More</p>
                      <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                        Explore ADYANTA Technologies
                      </h2>
                      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                        Explore software services, technology capabilities, industries and verified production deployments supported by ADYANTA Technologies.
                      </p>

                      <nav
                        aria-label="Location related navigation"
                        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
                      >
                        {[
                          { title: "All Locations", path: "/locations" },
                          { title: "Software Services", path: "/services" },
                          { title: "Technology Ecosystem", path: "/technology" },
                          { title: "Verified Portfolio", path: "/portfolio" },
                        ].map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            className={`flex min-h-12 items-center justify-between gap-3 rounded-lg border border-amber-500/70 bg-amber-500/10 px-4 py-3 text-xs font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500 hover:text-[#071A3D] ${focusRing}`}
                          >
                            {item.title}
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </Link>
                        ))}
                      </nav>
                    </div>
                  </div>
                </section>
              </>
            ) : (
              <>
                {/* Directory introduction */}
                <section className="bg-background py-12 sm:py-16">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      <div className="lg:col-span-7">
                        <p className={eyebrowClass}>Where We Work</p>
                        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                          Regional Presence. Wider Delivery Reach.
                        </h1>
                        <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                          Explore the cities and regions where ADYANTA Technologies maintains a corporate or delivery presence and supports software engineering engagements. Use the directory to find a location and its contact details.
                        </p>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                          <Link to="/get-a-quote" className={`${primaryButtonClass} ${focusRing}`}>
                            Discuss Your Project
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          <Link to="/services" className={`${secondaryButtonClass} ${focusRing}`}>
                            Explore Services
                          </Link>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
                        <article className="rounded-2xl border border-border bg-card p-5">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                            <LocationPinMark className="h-7 w-7" />
                          </span>
                          <h2 className="mt-4 text-sm font-bold text-foreground">
                            Regional Presence
                          </h2>
                          <p className="mt-2 text-xs leading-6 text-muted-foreground">
                            Find listed cities and regional delivery locations.
                          </p>
                        </article>
                        <article className="rounded-2xl border border-border bg-card p-5">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                            <RegionalNetworkMark className="h-8 w-8" />
                          </span>
                          <h2 className="mt-4 text-sm font-bold text-foreground">
                            Wider Delivery Reach
                          </h2>
                          <p className="mt-2 text-xs leading-6 text-muted-foreground">
                            Regional coordination with Pan-India and international delivery capabilities.
                          </p>
                        </article>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Directory filters */}
                <section
                  aria-labelledby="locations-filter-heading"
                  className="border-y border-border/70 bg-muted/20 py-8 sm:py-10"
                >
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="mb-3 flex items-center gap-2">
                            <Filter className="h-4 w-4 text-amber-500" aria-hidden="true" />
                            <h2 id="locations-filter-heading" className="text-sm font-bold text-foreground">
                              Find a Location
                            </h2>
                          </div>
                          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter locations by country">
                            {countries.map((countryName) => {
                              const active = selectedCountry === countryName;
                              return (
                                <button
                                  key={countryName}
                                  type="button"
                                  onClick={() => handleCountryChange(countryName)}
                                  aria-pressed={active}
                                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${focusRing} ${
                                    active
                                      ? "bg-amber-500 text-[#071A3D]"
                                      : "border border-border bg-background text-muted-foreground hover:border-amber-500/60 hover:text-foreground"
                                  }`}
                                >
                                  {countryName === "all" ? "All Locations" : countryName}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="w-full lg:max-w-sm">
                          <label htmlFor="locations-search" className="mb-2 block text-xs font-semibold text-foreground">
                            Search by city, state or region
                          </label>
                          <div className="relative">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                            <Input
                              id="locations-search"
                              name="locations-search"
                              type="search"
                              placeholder="e.g. Navi Mumbai, Maharashtra..."
                              value={searchQuery}
                              onChange={handleSearchChange}
                              aria-label="Search locations"
                              className="h-11 pl-10 pr-10"
                            />
                            {searchQuery && (
                              <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear location search"
                                className={`absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground ${focusRing}`}
                              >
                                <X className="h-4 w-4" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                        <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
                          Showing <strong className="text-foreground">{filteredLocations.length}</strong> {filteredLocations.length === 1 ? "location" : "locations"}
                          {selectedCountry !== "all" && (
                            <> in <strong className="text-foreground">{selectedCountry}</strong></>
                          )}
                        </p>
                        {hasActiveFilters && (
                          <button
                            type="button"
                            onClick={clearFilters}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 transition-colors hover:text-amber-800 dark:text-amber-400 ${focusRing}`}
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            Reset filters
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Locations directory */}
                <section
                  aria-labelledby="locations-directory-heading"
                  className="bg-background py-12 sm:py-16"
                >
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="max-w-3xl">
                        <p className={eyebrowClass}>Regional Presence</p>
                        <h2
                          id="locations-directory-heading"
                          className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl"
                        >
                          ADYANTA Technologies Locations & Service Footprint
                        </h2>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                          Explore the cities and regions where ADYANTA Technologies maintains a corporate or delivery presence and supports software engineering engagements.
                        </p>
                      </div>
                      <span className="w-fit rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground">
                        {filteredLocations.length} matching {filteredLocations.length === 1 ? "location" : "locations"}
                      </span>
                    </div>

                    {paginatedLocations.length > 0 ? (
                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {paginatedLocations.map((location) => {
                          const locationState = getLocationState(location);
                          const locationPath = getLocationPath(location);

                          return (
                            <article
                              key={location.id}
                              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg"
                            >
                              <div className="flex flex-1 flex-col p-5 sm:p-6">
                                <div className="flex items-start justify-between gap-3">
                                  <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-foreground">
                                    <LocationPinMark className="h-4 w-4 text-amber-500" />
                                    {location.country}
                                  </span>
                                  {location.isHQ && (
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1.5 text-[10px] font-bold text-amber-700 dark:text-amber-400">
                                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                      Corporate HQ
                                    </span>
                                  )}
                                </div>

                                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400">
                                  <Link to={locationPath} className={`rounded-sm ${focusRing}`}>
                                    {location.city}, {locationState}
                                  </Link>
                                </h3>

                                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-muted-foreground">
                                  {location.description}
                                </p>

                                <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-4">
                                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                                  <p className="text-xs leading-5 text-muted-foreground">
                                    {location.address || `${location.city}, ${locationState}, ${location.country}`}
                                  </p>
                                </div>
                              </div>

                              <div className="border-t border-border bg-muted/20 p-4 sm:px-6">
                                <Link
                                  to={locationPath}
                                  className={`inline-flex min-h-10 w-full items-center justify-between gap-3 rounded-lg border border-amber-500/70 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-200 hover:border-amber-500 hover:bg-amber-500 hover:text-[#071A3D] ${focusRing}`}
                                >
                                  <span>View Location Details</span>
                                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </Link>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-border bg-card px-5 py-14 text-center sm:py-16" role="status" aria-live="polite">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                          <Search className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                          No locations found
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                          No regional location matches your current search or country filter. Try another keyword or reset the filters.
                        </p>
                        <button type="button" onClick={clearFilters} className={`${primaryButtonClass} mt-6 ${focusRing}`}>
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          Reset Filters
                        </button>
                      </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <nav
                        aria-label="Locations pagination"
                        className="mt-10 border-t border-border pt-7"
                      >
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => updatePage(currentPage - 1)}
                            disabled={currentPage === 1}
                            aria-label="Go to previous locations page"
                            className={secondaryButtonClass}
                          >
                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            Previous
                          </Button>

                          <div className="flex flex-wrap items-center justify-center gap-1.5">
                            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => {
                              const active = currentPage === page;
                              return (
                                <Button
                                  key={page}
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => updatePage(page)}
                                  aria-current={active ? "page" : undefined}
                                  aria-label={`Go to locations page ${page}`}
                                  className={active ? "border-amber-500 bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600" : secondaryButtonClass}
                                >
                                  {page}
                                </Button>
                              );
                            })}
                          </div>

                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => updatePage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            aria-label="Go to next locations page"
                            className={secondaryButtonClass}
                          >
                            Next
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </Button>
                        </div>
                        <p className="mt-3 text-center text-xs text-muted-foreground">
                          Page {currentPage} of {totalPages}
                        </p>
                      </nav>
                    )}
                  </div>
                </section>

                {/* SEO supporting content */}
                <section
                  aria-labelledby="locations-seo-heading"
                  className="border-t border-border/60 bg-card py-12 sm:py-16"
                >
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                      <div className="lg:col-span-8">
                        <p className={eyebrowClass}>Technology Delivery Across Regions</p>
                        <h2
                          id="locations-seo-heading"
                          className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl"
                        >
                          Software Development & Digital Transformation Services Across India
                        </h2>
                        <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
                          <p>
                            ADYANTA Technologies supports organizations through regional software engineering and digital transformation engagements, with corporate operations anchored in Navi Mumbai, Maharashtra.
                          </p>
                          <p>
                            Our delivery capabilities include custom web platforms, enterprise applications, Laravel and React development, mobile applications, ERP, CRM, HRMS, AI automation, cloud engineering, DevOps, cybersecurity and API integrations.
                          </p>
                          <p>
                            Regional presence helps organizations connect with an engineering team while maintaining access to broader Pan-India and international delivery capabilities.
                          </p>
                        </div>
                      </div>

                      <aside className="lg:col-span-4">
                        <div className="rounded-2xl border border-border bg-background p-5 sm:p-6">
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                              <RegionalNetworkMark className="h-7 w-7" />
                            </span>
                            <h3 className="font-display text-lg font-bold text-foreground">
                              Explore Capabilities
                            </h3>
                          </div>
                          <nav aria-label="Location SEO navigation" className="mt-5 grid gap-2">
                            <Link to="/services" className={`${secondaryButtonClass} justify-between text-xs ${focusRing}`}>
                              Software Services
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Link to="/technology" className={`${secondaryButtonClass} justify-between text-xs ${focusRing}`}>
                              Technology Ecosystem
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Link to="/industries" className={`${secondaryButtonClass} justify-between text-xs ${focusRing}`}>
                              Industries We Serve
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Link to="/get-a-quote" className={`${primaryButtonClass} justify-between text-xs ${focusRing}`}>
                              Get a Project Quote
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </nav>
                        </div>
                      </aside>
                    </div>
                  </div>
                </section>

                {/* Final CTA */}
                <section className="border-t border-border/60 bg-background py-14 sm:py-16">
                  <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                    <p className={eyebrowClass}>From Origin to Infinity</p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                      Start Your Regional Technology Engagement
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                      Discuss your software development, enterprise application, AI, cloud, cybersecurity or digital transformation requirements with ADYANTA Technologies.
                    </p>
                    <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <Link to="/get-a-quote" className={`${primaryButtonClass} ${focusRing}`}>
                        Start Your Project
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link to="/contact" className={`${secondaryButtonClass} ${focusRing}`}>
                        Contact ADYANTA
                      </Link>
                    </div>
                  </div>
                </section>
              </>
            )}
          </main>
        </>
      )}
    </div>
  );
};

export default LocationsPage;
