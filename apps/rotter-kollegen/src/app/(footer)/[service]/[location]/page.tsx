import React from "react";
import { notFound } from "next/navigation";

import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";

import { services, getLocationSpecificSections } from "@/config/services";
import { locationsData, getLocationById } from "@/config/location";
import { processServiceData } from "@/lib/content-processor";
import { contentSections } from "@/config/nav";
import { seoConfig } from "@/config/seo";

type ServiceLocationPageProps = {
  params: {
    service: string;
    location: string;
  };
  searchParams?: { [key: string]: string | string[] | undefined };
};

// Helper function to get H1 title from nav links
function getPageTitle(service: string, location: string): string {
  const serviceMap: Record<string, string> = {
    beratung: "Beratung",
    psychologe: "Psychologe",
    coach: "Coach",
    "psychotherapie-privat": "Psychotherapie",
  };

  const locationMap: Record<string, string> = {
    ulm: "Ulm",
    stuttgart: "Stuttgart",
    karlsruhe: "Karlsruhe",
  };

  const serviceName = serviceMap[service] || service;
  const locationName = locationMap[location] || location;

  for (const section of contentSections) {
    const matchingLink = section.links.find(
      (link) => link.name.includes(serviceName) && link.name.includes(locationName)
    );
    if (matchingLink) {
      return matchingLink.name;
    }
  }

  return `${serviceName} ${locationName}`;
}

// Helper function to generate service-location meta (titles/descriptions you requested)
function getServiceLocationMeta(
  service: string,
  location: string,
  locationName: string
): { title: string; description: string } | null {
  const loc = location.toLowerCase();

  if (service === "psychotherapie-privat") {
    if (loc === "ulm") {
      return {
        title: `Psychotherapie ${locationName}: Freie Plätze bei Rotter und Kollegen`,
        description: `Psychotherapie ${locationName}: Jetzt Termin bei Rotter und Kolleg:innen ohne Wartezeit vereinbaren, um eine psychotherapeutische Behandlung in ${locationName} zu beginnen.`,
      };
    }
    if (loc === "karlsruhe" || loc === "stuttgart") {
      return {
        title: `Psychotherapie ${locationName}: Freie Plätze in unserer Praxis`,
        description: `Psychotherapie ${locationName}: Jetzt Termin bei Rotter und Kollegen ohne Wartezeit vereinbaren, um eine Psychotherapie in ${locationName} zu beginnen.`,
      };
    }
  }

  if (service === "psychologe") {
    if (loc === "ulm") {
      return {
        title: `Psychologe ${locationName}: Freie Plätze bei Rotter und Kolleg:innen`,
        description: `Psychologe ${locationName}: Jetzt Termin bei Rotter und Kollegen ohne Wartezeit vereinbaren, um eine psychologische Beratung oder ein Coaching in ${locationName} zu beginnen.`,
      };
    }
    if (loc === "karlsruhe" || loc === "stuttgart") {
      return {
        title: `Psychologe ${locationName}: Freie Plätze bei Rotter und Kollegen`,
        description: `Psychologe ${locationName}: Jetzt Termin bei Rotter und Kollegen ohne Wartezeit vereinbaren, um eine Beratung oder ein Coaching in ${locationName} zu beginnen.`,
      };
    }
  }

  if (service === "coach") {
    return {
      title: `Coach ${locationName}: Freie Plätze bei Rotter und Kolleg:innen`,
      description: `Coach ${locationName}: Jetzt Termin bei Rotter und Kolleg:innen ohne Wartezeit vereinbaren, um zeitnah ein psychologisches Coaching in ${locationName} zu beginnen.`,
    };
  }

  if (service === "beratung") {
    if (loc === "ulm") {
      return {
        title: `Beratung ${locationName}: Freie Plätze bei Rotter und Kolleg:innen`,
        description: `Beratung ${locationName}: Jetzt Termin bei Rotter und Kollegen ohne Wartezeit vereinbaren, um zeitnah ein psychologisches Beratung in ${locationName} zu beginnen.`,
      };
    }
    if (loc === "karlsruhe" || loc === "stuttgart") {
      return {
        title: `Beratung ${locationName}: Freie Plätze bei Rotter und Kollegen`,
        description: `Beratung ${locationName}: Jetzt Termin bei Rotter und Kollegen ohne Wartezeit vereinbaren, um zeitnah ein psychologisches Beratung in ${locationName} zu beginnen.`,
      };
    }
  }

  return null;
}

// Helper function to get image name based on service and location with fallback
function getImageName(service: string, location: string): string {
  const availableImages = new Set([
    "beratung-stuttgart",
    "beratung-ulm",
    "coach-stuttgart",
    "haufige-fragen",
    "kosten-page",
    "coach-ulm",
    "private-psychotherapie",
    "psychologe-karlsruhe",
    "psychologe-stuttgart",
    "psychologe-ulm",
    "psychotherapie-karlsruhe-privat",
  ]);

  const serviceImageMap: Record<string, string> = {
    beratung: "beratung",
    psychologe: "psychologe",
    coach: "coach",
    "psychotherapie-privat": "psychotherapie",
  };

  const servicePrefix = serviceImageMap[service] || service;

  let imageName: string;
  if (service === "psychotherapie-privat") {
    imageName = `${servicePrefix}-${location}-privat`;
  } else {
    imageName = `${servicePrefix}-${location}`;
  }

  if (availableImages.has(imageName)) {
    return imageName;
  }

  const serviceFallback =
    service === "psychotherapie-privat"
      ? "private-psychotherapie"
      : service === "psychologe"
      ? "psychologe-stuttgart"
      : service === "beratung"
      ? "beratung-stuttgart"
      : service === "coach"
      ? "coach-stuttgart"
      : "private-psychotherapie";

  return availableImages.has(serviceFallback) ? serviceFallback : "private-psychotherapie";
}

// Helper function to get service type for schema
function getServiceType(service: string): string {
  switch (service) {
    case "psychotherapie-privat":
    case "psychologe":
      return "Psychotherapy";
    case "beratung":
      return "Psychological Counseling";
    case "coach":
      return "Life Coaching";
    default:
      return "Mental Health Services";
  }
}

// Helper function to get medical specialty
function getMedicalSpecialty(service: string): string[] {
  switch (service) {
    case "psychotherapie-privat":
    case "psychologe":
      return ["Psychotherapy", "Clinical Psychology"];
    case "beratung":
      return ["Counseling Psychology", "Clinical Psychology"];
    case "coach":
      return ["Life Coaching", "Personal Development"];
    default:
      return ["Mental Health Services"];
  }
}

// Helper function to get coordinates for different cities
function getCityCoordinates(location: string): { lat: number; lng: number } {
  switch (location.toLowerCase()) {
    case "stuttgart":
      return { lat: 48.7758, lng: 9.1829 };
    case "karlsruhe":
      return { lat: 49.0069, lng: 8.4037 };
    case "ulm":
      return { lat: 48.3984, lng: 9.9915 };
    default:
      return { lat: 48.7758, lng: 9.1829 };
  }
}

// Build a single JSON-LD @graph for consistency
function buildStructuredData(opts: {
  canonical: string;
  title: string;
  description: string;
  imageUrl: string;
  service: string;
  locationName: string;
  isMedical: boolean;
  telephone: string;
  siteUrl: string;
  orgName: string;
  coordinates: { lat: number; lng: number };
}) {
  const {
    canonical,
    title,
    description,
    imageUrl,
    service,
    locationName,
    isMedical,
    telephone,
    siteUrl,
    orgName,
    coordinates,
  } = opts;

  const ids = {
    website: `${siteUrl}#website`,
    org: `${siteUrl}#organization`,
    page: `${canonical}#webpage`,
    business: `${canonical}#business`,
    service: `${canonical}#service`,
    crumbs: `${canonical}#breadcrumbs`,
    image: `${canonical}#primaryimage`,
  };

  const businessBase = {
    "@type": isMedical ? "MedicalBusiness" : "LocalBusiness",
    "@id": ids.business,
    name: `${title} | Rotter & Kolleg:innen`,
    description,
    url: canonical,
    telephone,
    image: { "@type": "ImageObject", "@id": ids.image, url: imageUrl },
    address: {
      "@type": "PostalAddress",
      addressLocality: locationName,
      addressCountry: "DE",
      addressRegion: "Baden-Württemberg",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: coordinates.lat,
      longitude: coordinates.lng,
    },
    areaServed: { "@type": "City", name: locationName },
    openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-13:00"],
  } as const;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: siteUrl,
        name: orgName,
        inLanguage: "de-DE",
      },
      {
        "@type": "Organization",
        "@id": ids.org,
        name: "Systemica Institut GmbH",
        alternateName: "Rotter & Kolleg:innen",
        url: siteUrl,
        telephone,
      },
      {
        "@type": "WebPage",
        "@id": ids.page,
        url: canonical,
        name: title,
        description,
        isPartOf: { "@id": ids.website },
        about: { "@id": ids.business },
        inLanguage: "de-DE",
      },
      {
        ...businessBase,
        ...(isMedical
          ? { medicalSpecialty: ["Psychotherapy", "Clinical Psychology"] }
          : { specialty: ["Psychologische Beratung", "Coaching"] }),
        parentOrganization: { "@id": ids.org },
      },
      {
        "@type": "Service",
        "@id": ids.service,
        name: title,
        description,
        serviceType:
          service === "psychotherapie-privat" || service === "psychologe"
            ? "Psychotherapy"
            : service === "beratung"
            ? "Psychological Counseling"
            : "Life Coaching",
        provider: { "@id": ids.org },
        areaServed: { "@type": "City", name: locationName },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          validFrom: new Date().toISOString(),
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "EUR",
            description:
              service === "psychotherapie-privat" || service === "psychologe"
                ? "According to GOP pricing structure"
                : "Individual consultation pricing",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": ids.crumbs,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Leistungen", // or use serviceData.title if you prefer
            item: `${siteUrl}/${service}`,
          },
          { "@type": "ListItem", position: 3, name: locationName, item: canonical },
        ],
      },
    ],
  };
}

// Generate static params for all valid service/location combinations
export async function generateStaticParams() {
  const serviceKeys = Object.keys(services);
  const locationKeys = locationsData.map((loc) => loc.id);

  return serviceKeys.flatMap((service) =>
    locationKeys.map((location) => ({
      service,
      location,
    }))
  );
}

// Generate metadata dynamically with comprehensive SEO
export async function generateMetadata({ params }: ServiceLocationPageProps) {
  const { service, location } = params;

  const serviceData = services[service];
  const locationData = getLocationById(location);

  if (!serviceData || !locationData) {
    return { title: "Not Found", robots: { index: false, follow: false } };
  }

  const pageTitle = getPageTitle(service, location);
  const processedData = processServiceData(serviceData, locationData);

  // Use your requested titles/descriptions
  const override = getServiceLocationMeta(service, location, locationData.name);

  const title = override?.title ?? `${pageTitle} | Schnelle Termine ohne Wartezeit`;

  const descFromService =
    typeof serviceData.description === "string"
      ? serviceData.description.replace("{locationName}", locationData.name)
      : undefined;

  const description =
    override?.description ??
    processedData.description ??
    descFromService ??
    `${serviceData.title} in ${locationData.name}`;

  const canonical = `${seoConfig.siteUrl}/${service}/${location}`;
  const imageName = getImageName(service, location);
  const imageUrl = `${seoConfig.siteUrl}/pages/${imageName}.webp`;
  const isMedical = service === "psychotherapie-privat" || service === "psychologe";
  const coordinates = getCityCoordinates(location);

  // Build JSON-LD graph
  const structuredData = buildStructuredData({
    canonical,
    title,
    description,
    imageUrl,
    service,
    locationName: locationData.name,
    isMedical,
    telephone: seoConfig.businessInfo.telephone,
    siteUrl: seoConfig.siteUrl,
    orgName: seoConfig.businessInfo.name,
    coordinates,
  });

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      siteName: seoConfig.businessInfo.name,
      locale: "de_DE",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: getServiceLocationAltText(service, locationData.name),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: seoConfig.twitter.site,
    },
    // keep this if some custom SEO layer reads it; otherwise the page injects a <script> for JSON-LD
    structuredData,
  } as any;
}

// Helper function to get service location alt text
function getServiceLocationAltText(service: string, locationName: string): string {
  switch (service) {
    case "psychotherapie-privat":
      return `Private Psychotherapie in ${locationName}: Ausstattung der Praxis.`;
    case "psychologe":
      return `Psychologe in ${locationName}: Ausstattung der Praxis.`;
    case "coach":
      return `Coaching in ${locationName}: Ausstattung der Praxis.`;
    case "beratung":
      return `Psychologische Beratung in ${locationName}: Ausstattung der Praxis.`;
    default:
      return `${service} in ${locationName}: Ausstattung der Praxis.`;
  }
}

export default async function ServiceLocationPage({ params }: ServiceLocationPageProps) {
  const { service, location } = params;

  const serviceData = services[service];
  const locationData = getLocationById(location);

  if (!serviceData || !locationData) {
    notFound();
  }

  const processedData = processServiceData(serviceData, locationData);
  const locationSpecificSections = getLocationSpecificSections(location);
  const pageTitle = getPageTitle(service, location);
  const allSections = [...locationSpecificSections, ...processedData.sections];

  const midpoint = Math.ceil(allSections.length / 2);
  const firstHalf = allSections.slice(0, midpoint);
  const secondHalf = allSections.slice(midpoint);

  const imageName = getImageName(service, location);

  // Build JSON-LD for injection (safe even in Server Components)
  const canonical = `${seoConfig.siteUrl}/${service}/${location}`;
  const isMedical = service === "psychotherapie-privat" || service === "psychologe";
  const override = getServiceLocationMeta(service, location, locationData.name);
  const description =
    override?.description ??
    processedData.description ??
    (typeof serviceData.description === "string"
      ? serviceData.description.replace("{locationName}", locationData.name)
      : `${serviceData.title} in ${locationData.name}`);

  const jsonLd = buildStructuredData({
    canonical,
    title: override?.title ?? `${pageTitle} | Schnelle Termine ohne Wartezeit`,
    description,
    imageUrl: `${seoConfig.siteUrl}/pages/${imageName}.webp`,
    service,
    locationName: locationData.name,
    isMedical,
    telephone: seoConfig.businessInfo.telephone,
    siteUrl: seoConfig.siteUrl,
    orgName: seoConfig.businessInfo.name,
    coordinates: getCityCoordinates(location),
  });

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        // If a global SEO layer already renders JSON-LD from metadata, remove this tag to avoid duplicates.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
        <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
          <div className="space-y-8 lg:col-span-2 lg:pr-8">
            <Heading level="h1" className="mb-4 text-left">
              {pageTitle}
            </Heading>

            <div className={"space-y-10"}>
              {firstHalf.map((section, idx) => (
                <Content key={idx} title={section.title} content={section.content} />
              ))}
            </div>
          </div>
          <div className="lg:col-span-1 lg:mt-0">
            <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
              <picture>
                <source srcSet={`/pages/${imageName}.avif`} type="image/avif" />
                <source srcSet={`/pages/${imageName}.webp`} type="image/webp" />
                <img
                  src={`/pages/${imageName}.webp`}
                  alt={getServiceLocationAltText(service, locationData.name)}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </picture>
            </div>
          </div>
        </div>

        {processedData.banner && (
          <Banner
            title={processedData.banner.title}
            subtitle={processedData.banner.subtitle}
            description={processedData.banner.description}
            buttonText={processedData.banner.buttonText}
            buttonUrl={processedData.banner.buttonUrl}
            isGermany={true}
          />
        )}

        {secondHalf.length > 0 && (
          <div className={"space-y-10"}>
            {secondHalf.map((section, idx) => (
              <Content key={idx + firstHalf.length} title={section.title} content={section.content} />
            ))}
          </div>
        )}
      </div>

      <div className="-mb-32 mt-32 md:-mb-40 md:mt-56">
        <FooterBanner
          title="Für einen Termin nutzen Sie unsere digitale Terminvereinbarung oder rufen Sie uns an."
          boosterKeywords={["Terminvereinbarung", "rufen"]}
        />
      </div>
    </div>
  );
}
