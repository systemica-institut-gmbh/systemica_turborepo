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
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
type ServiceLocationPageProps = {
    params: Promise<{
        service: string;
        location: string;
    }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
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

    // Search through all content sections to find matching link
    for (const section of contentSections) {
        const matchingLink = section.links.find(
            (link) => link.name.includes(serviceName) && link.name.includes(locationName)
        );
        if (matchingLink) {
            return matchingLink.name;
        }
    }

    // Fallback
    return `${serviceName} ${locationName}`;
}

// Helper function to generate service location alt text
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

// Helper function to generate SEO data
function generateSEOData(service: string, location: string) {
    const serviceData = services[service];
    const locationData = getLocationById(location);

    if (!serviceData || !locationData) {
        return null;
    }

    const pageTitle = getPageTitle(service, location);
    const processedData = processServiceData(serviceData, locationData);

    const title = `${pageTitle} | Schnelle Termine ohne Wartezeit`;
    const description =
        processedData.description || serviceData.description.replace("{locationName}", locationData.name);
    const canonical = `${seoConfig.siteUrl}/${service}/${location}`;
    const imageName = getImageName(service, location);
    const coordinates = getCityCoordinates(location);
    const isMedical = service === "psychotherapie-privat" || service === "psychologe";

    const sd: any[] = [];

    if (isMedical) {
        sd.push({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "@id": `${canonical}#medicalbusiness`,
            name: `${pageTitle} | Rotter & Kolleg:innen`,
            description: description,
            url: canonical,
            telephone: seoConfig.businessInfo.telephone,
            email: "kontakt@rotter-kollegen.de",
            image: `${seoConfig.siteUrl}/pages/${imageName}.webp`,
            address: {
                "@type": "PostalAddress",
                addressLocality: locationData.name,
                addressCountry: "DE",
                addressRegion: "Baden-Württemberg",
            },
            geo: {
                "@type": "GeoCoordinates",
                latitude: coordinates.lat,
                longitude: coordinates.lng,
            },
            areaServed: {
                "@type": "City",
                name: locationData.name,
            },
            medicalSpecialty: getMedicalSpecialty(service),
            serviceType: getServiceType(service),
            paymentAccepted: ["private insurance", "self-pay"],
            currenciesAccepted: "EUR",
            priceRange: "€€€",
            openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-13:00"],
        });
    } else {
        sd.push({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": `${canonical}#localbusiness`,
            name: `${pageTitle} | Rotter & Kolleg:innen`,
            description: description,
            url: canonical,
            telephone: seoConfig.businessInfo.telephone,
            address: {
                "@type": "PostalAddress",
                addressLocality: locationData.name,
                addressCountry: "DE",
                addressRegion: "Baden-Württemberg",
            },
            geo: {
                "@type": "GeoCoordinates",
                latitude: coordinates.lat,
                longitude: coordinates.lng,
            },
            openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-13:00"],
            serviceArea: {
                "@type": "City",
                name: locationData.name,
            },
            parentOrganization: {
                "@type": "Organization",
                name: "Systemica Institut GmbH",
                alternateName: "Rotter & Kolleg:innen",
            },
        });
    }

    sd.push(
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${canonical}#service`,
            name: pageTitle,
            description: description,
            serviceType: getServiceType(service),
            category: "Mental Health Services",
            provider: {
                "@type": "Organization",
                name: seoConfig.businessInfo.name,
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                address: {
                    "@type": "PostalAddress",
                    addressLocality: locationData.name,
                    addressCountry: "DE",
                },
            },
            areaServed: {
                "@type": "City",
                name: locationData.name,
            },
            audience: {
                "@type": "PeopleAudience",
                audienceType: isMedical
                    ? "Private patients seeking psychotherapy"
                    : "Individuals seeking personal development",
            },
            offers: {
                "@type": "Offer",
                availability: "https://schema.org/InStock",
                validFrom: new Date().toISOString(),
                priceSpecification: {
                    "@type": "PriceSpecification",
                    priceCurrency: "EUR",
                    description: isMedical ? "According to GOP pricing structure" : "Individual consultation pricing",
                },
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${canonical}#webpage`,
            url: canonical,
            name: title,
            description: description,
            isPartOf: {
                "@type": "WebSite",
                url: seoConfig.siteUrl,
                name: seoConfig.businessInfo.name,
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: seoConfig.siteUrl,
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: serviceData.title,
                    item: `${seoConfig.siteUrl}/${service}`,
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: locationData.name,
                    item: canonical,
                },
            ],
        }
    );

    return createSEO({
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
            images: [
                {
                    url: `${seoConfig.siteUrl}/pages/${imageName}.webp`,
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
        structuredData: sd,
    });
}

// Generate metadata dynamically
export async function generateMetadata({ params }: ServiceLocationPageProps) {
    const { service, location } = await params;
    const seoData = generateSEOData(service, location);

    if (!seoData) {
        return {
            title: "Not Found",
        };
    }

    return seoData.metadata;
}

export default async function ServiceLocationPage({ params }: ServiceLocationPageProps) {
    const { service, location } = await params;

    const serviceData = services[service];
    const locationData = getLocationById(location);

    if (!serviceData || !locationData) {
        notFound();
    }

    const seoData = generateSEOData(service, location);
    const processedData = processServiceData(serviceData, locationData);

    const locationSpecificSections = getLocationSpecificSections(location);

    const pageTitle = getPageTitle(service, location);

    const allSections = [...locationSpecificSections, ...processedData.sections];

    const midpoint = Math.ceil(allSections.length / 2);
    const firstHalf = allSections.slice(0, midpoint);
    const secondHalf = allSections.slice(midpoint);

    const imageName = getImageName(service, location);

    return (
        <>
            {seoData?.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="relative">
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
                                    <source
                                        type="image/avif"
                                        srcSet={`/pages/${imageName}-w640.avif 640w,
                                                /pages/${imageName}-w768.avif 768w,
                                                /pages/${imageName}-w960.avif 960w,
                                                /pages/${imageName}-w1200.avif 1200w`}
                                        sizes="(max-width: 1024px) 0vw, 33vw"
                                    />
                                    <source
                                        type="image/webp"
                                        srcSet={`/pages/${imageName}-w640.webp 640w,
                                                /pages/${imageName}-w768.webp 768w,
                                                /pages/${imageName}-w960.webp 960w,
                                                /pages/${imageName}-w1200.webp 1200w`}
                                        sizes="(max-width: 1024px) 0vw, 33vw"
                                    />
                                    <img
                                        src={`/pages/${imageName}-w768.webp`}
                                        alt={getServiceLocationAltText(service, locationData.name)}
                                        className="absolute inset-0 h-full w-full object-cover"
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
                            isGermany={false}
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
        </>
    );
}
