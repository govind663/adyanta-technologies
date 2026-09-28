import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Building2,
  CheckCircle2,
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { SeoHead } from "@/components/common/SeoHead";
import { BreadcrumbHero } from "@/components/common/BreadcrumbHero";

import { LOCATIONS_DATA, COMPANY_INFO } from "@/data/mockData";

const SITE_URL = "https://adyanta.shivshaktiequipments.com";
const ITEMS_PER_PAGE = 6;

export const LocationsPage: React.FC = () => {
  const { country, state, city } = useParams<{
    country?: string;
    state?: string;
    city?: string;
  }>();

  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get("page") || "1");

  const initialPage =
    Number.isFinite(pageParam) && pageParam > 0
      ? Math.floor(pageParam)
      : 1;

  const [currentPage, setCurrentPage] = useState(initialPage);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("all");

  const matchedLocation = useMemo(() => {
    if (!city) return null;

    return (
      LOCATIONS_DATA.find((location) => {
        const cityMatches =
          location.city.toLowerCase() === city.toLowerCase();

        const countryMatches = country
          ? location.country.toLowerCase() ===
            country.toLowerCase()
          : true;

        const locationState =
          location.state || location.stateOrRegion;

        const stateMatches = state
          ? locationState.toLowerCase() === state.toLowerCase()
          : true;

        return cityMatches && countryMatches && stateMatches;
      }) || null
    );
  }, [city, country, state]);

  const countries = useMemo(() => {
    const uniqueCountries = Array.from(
      new Set(
        LOCATIONS_DATA.map((location) => location.country),
      ),
    );

    return ["all", ...uniqueCountries];
  }, []);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredLocations = useMemo(() => {
    return LOCATIONS_DATA.filter((location) => {
      const locationState =
        location.state || location.stateOrRegion;

      const matchesCountry =
        selectedCountry === "all" ||
        location.country === selectedCountry;

      if (!normalizedSearch) {
        return matchesCountry;
      }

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

      return (
        matchesCountry &&
        searchableContent.includes(normalizedSearch)
      );
    });
  }, [normalizedSearch, selectedCountry]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLocations.length / ITEMS_PER_PAGE),
  );

  useEffect(() => {
    const safePage = Math.min(currentPage, totalPages);

    if (safePage !== currentPage) {
      setCurrentPage(safePage);

      setSearchParams(
        safePage === 1 ? {} : { page: String(safePage) },
        { replace: true },
      );
    }
  }, [currentPage, totalPages, setSearchParams]);

  const paginatedLocations = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredLocations.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
  }, [currentPage, filteredLocations]);

  const goToPage = (page: number) => {
    const safePage = Math.max(1, Math.min(page, totalPages));

    setCurrentPage(safePage);

    setSearchParams(
      safePage === 1 ? {} : { page: String(safePage) },
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSearchQuery(event.target.value);
    setCurrentPage(1);

    if (searchParams.get("page")) {
      setSearchParams({}, { replace: true });
    }
  };

  const handleCountryChange = (countryName: string) => {
    setSelectedCountry(countryName);
    setCurrentPage(1);

    if (searchParams.get("page")) {
      setSearchParams({}, { replace: true });
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCountry("all");
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || selectedCountry !== "all";

  const locationsSchema = useMemo(() => {
    if (matchedLocation) {
      const locationState =
        matchedLocation.state ||
        matchedLocation.stateOrRegion;

      const locationUrl = `${SITE_URL}/locations/${matchedLocation.country.toLowerCase()}/${locationState.toLowerCase()}/${matchedLocation.city.toLowerCase()}`;

      return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${locationUrl}#location`,
        name: "ADYANTA Technologies Pvt. Ltd.",
        url: locationUrl,
        description: matchedLocation.description,
        telephone:
          matchedLocation.phone || COMPANY_INFO.phone,
        email: matchedLocation.email || COMPANY_INFO.email,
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
        itemListElement: LOCATIONS_DATA.map(
          (location, index) => {
            const locationState =
              location.state || location.stateOrRegion;

            return {
              "@type": "ListItem",
              position: index + 1,
              name: `${location.city}, ${locationState}`,
              url: `${SITE_URL}/locations/${location.country.toLowerCase()}/${locationState.toLowerCase()}/${location.city.toLowerCase()}`,
            };
          },
        ),
      },
    };
  }, [matchedLocation]);

  if (city && !matchedLocation) {
    return (
      <div className="flex min-h-screen flex-col">
        <SeoHead
          title="Location Not Found | ADYANTA Technologies"
          description="The requested ADYANTA Technologies location could not be found. Explore the complete regional locations and service footprint."
          canonicalPath="/locations"
        />

        <BreadcrumbHero
          title="Location Not Found"
          subtitle="The requested regional location is not available in the current ADYANTA Technologies directory."
          badge="Locations"
          breadcrumbs={[
            {
              label: "Locations",
              path: "/locations",
            },
            {
              label: "Not Found",
            },
          ]}
          bgImage="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1920&auto=format&fit=crop"
        />

        <main className="flex-1 bg-background py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <div className="rounded-xl border border-border bg-card p-8">
              <MapPin
                className="mx-auto h-10 w-10 text-amber-500"
                aria-hidden="true"
              />

              <h1 className="mt-4 font-display text-2xl font-bold text-foreground">
                Regional Location Not Found
              </h1>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                Please return to the locations directory to explore
                available ADYANTA Technologies service and delivery
                locations.
              </p>

              <Link
                to="/locations"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
              >
                Explore All Locations
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead
        title={
          matchedLocation
            ? `Software Development in ${matchedLocation.city}, ${
                matchedLocation.state ||
                matchedLocation.stateOrRegion
              }`
            : "Locations & Service Footprint | Pan-India & Global"
        }
        description={
          matchedLocation?.description ||
          "Explore ADYANTA Technologies' corporate presence and software engineering delivery footprint across Navi Mumbai, Maharashtra, Pan-India and global markets."
        }
        canonicalPath={
          matchedLocation
            ? `/locations/${matchedLocation.country.toLowerCase()}/${
                (
                  matchedLocation.state ||
                  matchedLocation.stateOrRegion
                ).toLowerCase()
              }/${matchedLocation.city.toLowerCase()}`
            : "/locations"
        }
        schemaData={locationsSchema}
      />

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
                {
                  label: "Locations",
                  path: "/locations",
                },
                {
                  label: `${matchedLocation.city}, ${matchedLocation.country}`,
                },
              ]
            : [
                {
                  label: "Locations",
                },
              ]
        }
        bgImage="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1920&auto=format&fit=crop"
      />

      <main>
        {matchedLocation ? (
          <>
            {/* City Detail */}
            <section
              aria-labelledby="location-overview-heading"
              className="bg-background py-16"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                  <div className="space-y-8 lg:col-span-8">
                    <section className="space-y-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                          <MapPin
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {matchedLocation.city}
                        </span>

                        {matchedLocation.isHQ && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-foreground">
                            <ShieldCheck
                              className="h-3.5 w-3.5 text-emerald-700"
                              aria-hidden="true"
                            />
                            Corporate HQ
                          </span>
                        )}
                      </div>

                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                          Regional Technology Presence
                        </p>

                        <h1
                          id="location-overview-heading"
                          className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                        >
                          {matchedLocation.city},{" "}
                          {matchedLocation.state ||
                            matchedLocation.stateOrRegion}
                        </h1>

                        <p className="mt-4 text-sm leading-7 text-muted-foreground">
                          {matchedLocation.description}
                        </p>
                      </div>
                    </section>

                    <section
                      aria-labelledby="location-contact-heading"
                      className="rounded-xl border border-border bg-card p-6"
                    >
                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                          Regional Contact
                        </p>

                        <h2
                          id="location-contact-heading"
                          className="font-display text-2xl font-bold text-foreground"
                        >
                          {matchedLocation.city} Office & Contact
                        </h2>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
                          <div className="flex items-start gap-3">
                            <Building2
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <div>
                              <span className="block text-xs font-semibold text-foreground">
                                Office Address
                              </span>

                              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                {matchedLocation.address}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
                          <div className="flex items-start gap-3">
                            <MapPin
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <div>
                              <span className="block text-xs font-semibold text-foreground">
                                Service Region
                              </span>

                              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                {matchedLocation.city},{" "}
                                {matchedLocation.state ||
                                  matchedLocation.stateOrRegion},{" "}
                                {matchedLocation.country}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
                          <div className="flex items-start gap-3">
                            <Phone
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <div>
                              <span className="block text-xs font-semibold text-foreground">
                                Phone Contact
                              </span>

                              <a
                                href={`tel:${matchedLocation.phone.replace(
                                  /\s+/g,
                                  "",
                                )}`}
                                className="mt-1 inline-flex text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                              >
                                {matchedLocation.phone}
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
                          <div className="flex items-start gap-3">
                            <Mail
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <div>
                              <span className="block text-xs font-semibold text-foreground">
                                Corporate Email
                              </span>

                              <a
                                href={`mailto:${matchedLocation.email}`}
                                className="mt-1 inline-block break-all text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                              >
                                {matchedLocation.email}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <Link
                          to="/contact"
                          className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                        >
                          Schedule Regional Briefing
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>

                        <Link
                          to="/portfolio"
                          className="inline-flex items-center justify-center gap-2 rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                        >
                          Explore Verified Deployments
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </section>

                    {/* Regional Capabilities */}
                    <section
                      aria-labelledby="regional-capabilities-heading"
                      className="space-y-5"
                    >
                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                          Engineering Coverage
                        </p>

                        <h2
                          id="regional-capabilities-heading"
                          className="font-display text-2xl font-bold text-foreground"
                        >
                          Software Engineering Services in{" "}
                          {matchedLocation.city}
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                          ADYANTA Technologies supports organizations in
                          {` ${matchedLocation.city}`} with custom software
                          engineering, enterprise applications,
                          workflow automation, web platforms, AI
                          integration, cloud infrastructure,
                          cybersecurity and digital transformation
                          services.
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
                            className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3.5"
                          >
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <span className="text-xs font-medium text-foreground">
                              {capability}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  {/* City Sidebar */}
                  <aside className="lg:col-span-4">
                    <div className="sticky top-28 space-y-6">
                      <section
                        aria-labelledby="regional-summary-heading"
                        className="rounded-xl border border-border bg-card p-6 shadow-md"
                      >
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            Location Summary
                          </span>

                          <h2
                            id="regional-summary-heading"
                            className="font-display text-lg font-bold text-foreground"
                          >
                            {matchedLocation.city} Delivery Node
                          </h2>
                        </div>

                        <div className="mt-5 space-y-4">
                          <div className="flex items-start gap-3">
                            <MapPin
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <div>
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                Location
                              </span>

                              <p className="mt-1 text-xs leading-5 text-foreground">
                                {matchedLocation.city},{" "}
                                {matchedLocation.state ||
                                  matchedLocation.stateOrRegion}
                                , {matchedLocation.country}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Building2
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                              aria-hidden="true"
                            />

                            <div>
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                Address
                              </span>

                              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                {matchedLocation.address}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-col gap-2">
                          <Link
                            to="/get-a-quote"
                            className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                          >
                            Get a Project Quote
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>

                          <Link
                            to="/services"
                            className="inline-flex items-center justify-center rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                          >
                            Explore Services
                          </Link>
                        </div>
                      </section>

                      <section className="rounded-xl border border-border bg-card p-6">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                          Company Contact
                        </span>

                        <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                          ADYANTA Technologies
                        </h2>

                        <div className="mt-5 space-y-3">
                          <a
                            href={`tel:${COMPANY_INFO.phone?.replace(
                              /\s+/g,
                              "",
                            )}`}
                            className="flex items-center gap-3 text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
                          >
                            <Phone
                              className="h-4 w-4 text-amber-500"
                              aria-hidden="true"
                            />
                            {COMPANY_INFO.phone}
                          </a>

                          <a
                            href={`mailto:${COMPANY_INFO.email}`}
                            className="flex items-start gap-3 break-all text-xs font-semibold text-muted-foreground transition-colors hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:hover:text-amber-400"
                          >
                            <Mail
                              className="mt-0.5 h-4 w-4 text-amber-500"
                              aria-hidden="true"
                            />
                            {COMPANY_INFO.email}
                          </a>
                        </div>
                      </section>
                    </div>
                  </aside>
                </div>
              </div>
            </section>

            {/* City Navigation */}
            <section className="border-t border-border/60 bg-card py-14">
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Explore More
                  </p>

                  <h2 className="font-display text-2xl font-bold text-foreground">
                    Explore ADYANTA Technologies
                  </h2>

                  <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                    Explore software services, technology capabilities,
                    industries and verified production deployments
                    supported by ADYANTA Technologies.
                  </p>

                  <nav
                    aria-label="Location related navigation"
                    className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
                  >
                    <Link
                      to="/locations"
                      className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      All Locations
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      to="/services"
                      className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      Software Services
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      to="/technology"
                      className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      Technology Ecosystem
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      to="/portfolio"
                      className="inline-flex items-center justify-between rounded-lg border border-amber-500 bg-card px-4 py-3 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                    >
                      Verified Portfolio
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </nav>
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Directory Filters */}
            <section
              aria-labelledby="locations-filter-heading"
              className="border-b border-border/60 bg-card py-8"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                      <div className="mr-1 flex items-center gap-2 text-xs font-semibold text-foreground">
                        <Filter
                          className="h-4 w-4 text-amber-500"
                          aria-hidden="true"
                        />

                        <span id="locations-filter-heading">
                          Filter Locations
                        </span>
                      </div>

                      <div
                        className="flex flex-wrap gap-2"
                        role="group"
                        aria-label="Location country filters"
                      >
                        {countries.map((countryName) => {
                          const isActive =
                            selectedCountry === countryName;

                          return (
                            <button
                              key={countryName}
                              type="button"
                              onClick={() =>
                                handleCountryChange(countryName)
                              }
                              aria-pressed={isActive}
                              className={`rounded-full px-3 py-1.5 text-xs transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                                isActive
                                  ? "bg-amber-500 font-bold text-[#071A3D] shadow-md shadow-amber-500/20"
                                  : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                              }`}
                            >
                              {countryName === "all"
                                ? "All Locations"
                                : countryName}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="relative w-full md:w-80">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />

                      <Input
                        id="locations-search"
                        name="locations-search"
                        type="search"
                        placeholder="Search city, state or region..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                        aria-label="Search locations"
                        className="h-10 pl-9 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p
                      className="text-xs text-muted-foreground"
                      role="status"
                      aria-live="polite"
                    >
                      Showing{" "}
                      <span className="font-semibold text-foreground">
                        {filteredLocations.length}
                      </span>{" "}
                      {filteredLocations.length === 1
                        ? "location"
                        : "locations"}
                      {selectedCountry !== "all" && (
                        <>
                          {" "}
                          in{" "}
                          <span className="font-semibold text-foreground">
                            {selectedCountry}
                          </span>
                        </>
                      )}
                    </p>

                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400 dark:hover:text-amber-300"
                      >
                        <X
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Clear Filters
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Locations Directory */}
            <section
              aria-labelledby="locations-directory-heading"
              className="bg-background py-14"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="mb-8">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                    Regional Presence
                  </p>

                  <h2
                    id="locations-directory-heading"
                    className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    ADYANTA Technologies Locations & Service Footprint
                  </h2>

                  <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                    Explore the cities and regions where ADYANTA
                    Technologies maintains a corporate or delivery
                    presence and supports software engineering
                    engagements.
                  </p>
                </div>

                {paginatedLocations.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {paginatedLocations.map((location) => {
                      const locationState =
                        location.state ||
                        location.stateOrRegion;

                      const locationPath = `/locations/${location.country.toLowerCase()}/${locationState.toLowerCase()}/${location.city.toLowerCase()}`;

                      return (
                        <article
                          key={location.id}
                          className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg"
                        >
                          <div className="space-y-4">
                            <div className="flex items-center justify-between gap-3 text-xs">
                              <span className="inline-flex items-center gap-1.5 rounded bg-muted px-2.5 py-1 font-medium text-foreground/80">
                                <MapPin
                                  className="h-3.5 w-3.5 text-amber-500"
                                  aria-hidden="true"
                                />
                                {location.country}
                              </span>

                              {location.isHQ && (
                                <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                                  <ShieldCheck
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  Corporate HQ
                                </span>
                              )}
                            </div>

                            <div>
                              <h3 className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                                <Link
                                  to={locationPath}
                                  className="focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                                >
                                  {location.city},{" "}
                                  {locationState}
                                </Link>
                              </h3>

                              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                                {location.description}
                              </p>
                            </div>

                            <div className="flex items-start gap-2">
                              <Building2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                                aria-hidden="true"
                              />

                              <p className="text-xs leading-5 text-foreground/80">
                                {location.address}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 border-t border-border/50 pt-5">
                            <Link
                              to={locationPath}
                              className="inline-flex w-full items-center justify-between rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                            >
                              <span>Regional Details</span>

                              <ArrowRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div
                    className="rounded-xl border border-dashed border-border bg-card p-10 text-center"
                    role="status"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
                      <Search
                        className="h-5 w-5 text-amber-500"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                      No locations found
                    </h3>

                    <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-muted-foreground">
                      No regional location matches the current search
                      or country filter. Try another keyword or reset
                      the filters.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-5 inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                    >
                      <X
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Reset Filters
                    </button>
                  </div>
                )}

                {/* Pagination */}
                {filteredLocations.length > ITEMS_PER_PAGE && (
                  <nav
                    aria-label="Locations pagination"
                    className="mt-10 flex flex-wrap items-center justify-center gap-2"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        goToPage(currentPage - 1)
                      }
                      disabled={currentPage === 1}
                      aria-label="Go to previous locations page"
                      className="text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                    >
                      <ChevronLeft
                        className="mr-1 h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Previous
                    </Button>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                      {Array.from(
                        { length: totalPages },
                        (_, index) => index + 1,
                      ).map((page) => {
                        const isActive =
                          currentPage === page;

                        return (
                          <Button
                            key={page}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => goToPage(page)}
                            aria-current={
                              isActive ? "page" : undefined
                            }
                            aria-label={`Go to locations page ${page}`}
                            className={
                              isActive
                                ? "bg-amber-500 font-bold text-[#071A3D] hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                                : "text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                            }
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
                      onClick={() =>
                        goToPage(currentPage + 1)
                      }
                      disabled={currentPage === totalPages}
                      aria-label="Go to next locations page"
                      className="text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                    >
                      Next
                      <ChevronRight
                        className="ml-1 h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Button>
                  </nav>
                )}
              </div>
            </section>

            {/* SEO Supporting Content */}
            <section
              aria-labelledby="locations-seo-heading"
              className="border-t border-border/60 bg-card py-14"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                      Technology Delivery Across Regions
                    </p>

                    <h2
                      id="locations-seo-heading"
                      className="font-display text-2xl font-bold text-foreground sm:text-3xl"
                    >
                      Software Development & Digital Transformation
                      Services Across India
                    </h2>

                    <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
                      <p>
                        ADYANTA Technologies supports organizations
                        through regional software engineering and
                        digital transformation engagements, with
                        corporate operations anchored in Navi Mumbai,
                        Maharashtra.
                      </p>

                      <p>
                        Our delivery capabilities include custom web
                        platforms, enterprise applications, Laravel and
                        React development, mobile applications, ERP,
                        CRM, HRMS, AI automation, cloud engineering,
                        DevOps, cybersecurity and API integrations.
                      </p>

                      <p>
                        Regional presence helps organizations connect
                        with an engineering team while maintaining
                        access to broader Pan-India and international
                        delivery capabilities.
                      </p>
                    </div>
                  </div>

                  <aside className="lg:col-span-4">
                    <div className="rounded-xl border border-border bg-background p-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          className="h-5 w-5 text-amber-500"
                          aria-hidden="true"
                        />

                        <h3 className="font-display text-lg font-bold text-foreground">
                          Explore Capabilities
                        </h3>
                      </div>

                      <nav
                        aria-label="Location SEO navigation"
                        className="mt-5 space-y-2"
                      >
                        <Link
                          to="/services"
                          className="inline-flex w-full items-center justify-between rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                        >
                          Software Services
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>

                        <Link
                          to="/technology"
                          className="inline-flex w-full items-center justify-between rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                        >
                          Technology Ecosystem
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>

                        <Link
                          to="/industries"
                          className="inline-flex w-full items-center justify-between rounded-md border border-amber-500 px-4 py-2.5 text-xs font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                        >
                          Industries We Serve
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>

                        <Link
                          to="/get-a-quote"
                          className="inline-flex w-full items-center justify-between rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                        >
                          Get a Project Quote
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </nav>
                    </div>
                  </aside>
                </div>
              </div>
            </section>

            {/* Final CTA */}
            <section className="border-t border-border/60 bg-background py-14">
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                  From Origin to Infinity
                </p>

                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Start Your Regional Technology Engagement
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                  Discuss your software development, enterprise
                  application, AI, cloud, cybersecurity or digital
                  transformation requirements with ADYANTA Technologies.
                </p>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    to="/get-a-quote"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                  >
                    Start Your Project
                    <ArrowRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-md border border-amber-500 bg-card px-5 py-3 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-[#071A3D] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:text-amber-400"
                  >
                    Contact ADYANTA
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};