import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import PageImage from "@/components/ui/page-image";

import { services, getLocationSpecificSections } from "@/config/services";
import { locationsData, getLocationById } from "@/config/location";
import { processServiceData } from "@/lib/content-processor";
import { contentSections } from "@/config/nav";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";

interface ServiceLocationPageProps {
    params: Promise<{
        service: string;
        location: string;
    }>;
}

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
            return `Psychotherapie ${locationName} Privat: Ausstattung der Praxis für Psychotherapie ${locationName} Privat.`;
        case "psychologe":
            return `Psychologe ${locationName}: Ausstattung der psychologischen Praxis ${locationName}.`;
        case "coach":
            return `Coach ${locationName}: Ausstattung der Praxis für Coaching ${locationName}.`;
        case "beratung":
            return `Beratung ${locationName}: Ausstattung der Praxis für psychologische Beratung ${locationName}.`;
        default:
            return `${service} ${locationName}: Ausstattung der Praxis für ${service} ${locationName}.`;
    }
}

// Helper function to get image name based on service and location with fallback
function getImageName(service: string, location: string): string {
    // Define all available image combinations
    const availableImages = [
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
    ];

    // Map service names to image naming convention
    const serviceImageMap: Record<string, string> = {
        beratung: "beratung",
        psychologe: "psychologe",
        coach: "coach",
        "psychotherapie-privat": "psychotherapie",
    };

    const servicePrefix = serviceImageMap[service] || service;

    // Try to get the exact match first
    let imageName: string;
    if (service === "psychotherapie-privat") {
        imageName = `${servicePrefix}-${location}-privat`;
    } else {
        imageName = `${servicePrefix}-${location}`;
    }

    // If exact match exists, return it
    if (availableImages.includes(imageName)) {
        return imageName;
    }

    // Otherwise, return a random image from available ones
    const randomIndex = Math.floor(Math.random() * availableImages.length);
    return availableImages[randomIndex];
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
            return { lat: 48.7758, lng: 9.1829 }; // Default to Stuttgart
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

// Generate metadata dynamically with comprehensive SEO
export const generateMetadata = generateMetadataFactory(async (props) => {
    // Await params before accessing properties
    const resolvedParams = (await props.params) as { service: string; location: string };
    const { service, location } = resolvedParams;

    const serviceData = services[service];
    const locationData = getLocationById(location);

    if (!serviceData || !locationData) {
        return {
            title: "Not Found",
        };
    }

    const pageTitle = getPageTitle(service, location);
    const processedData = processServiceData(serviceData, locationData);

    const title = `${pageTitle} | Schnelle Termine ohne Wartezeit | Rotter & Kollegen`;
    const description =
        processedData.description || serviceData.description.replace("{locationName}", locationData.name);
    const canonical = `${seoConfig.siteUrl}/${service}/${location}`;
    const imageName = getImageName(service, location);
    const coordinates = getCityCoordinates(location);

    return {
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
                    width: 800,
                    height: 600,
                    alt: getServiceLocationAltText(service, locationData.name),
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medicalbusiness`,
                name: `${pageTitle} | Rotter & Kollegen`,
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
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: `${getServiceType(service)} Services in ${locationData.name}`,
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type":
                                    service.includes("psychotherapie") || service.includes("psychologe")
                                        ? "MedicalTherapy"
                                        : "Service",
                                name: pageTitle,
                                description: description,
                            },
                            availableAtOrFrom: {
                                "@type": "Place",
                                name: `${locationData.name} Office`,
                                address: {
                                    "@type": "PostalAddress",
                                    addressLocality: locationData.name,
                                    addressCountry: "DE",
                                },
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                description:
                                    service.includes("psychotherapie") || service.includes("psychologe")
                                        ? "Pricing according to GOP (Gebührenordnung für Psychotherapeuten)"
                                        : "Individual pricing for coaching and counseling services",
                            },
                        },
                    ],
                },
                isAccreditedBy: {
                    "@type": "Organization",
                    name: "Landespsychotherapeutenkammer Baden-Württemberg",
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#localbusiness`,
                name: `${pageTitle} | Rotter & Kollegen`,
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
                    alternateName: "Rotter & Kollegen",
                },
            },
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
                    audienceType:
                        service.includes("psychotherapie") || service.includes("psychologe")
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
                        description:
                            service.includes("psychotherapie") || service.includes("psychologe")
                                ? "According to GOP pricing structure"
                                : "Individual consultation pricing",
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
                about: {
                    "@type": "Thing",
                    name: `${getServiceType(service)} in ${locationData.name}`,
                    description: `Professional ${getServiceType(service).toLowerCase()} services in ${locationData.name}`,
                },
                mainEntity: {
                    "@type": "FAQPage",
                    mainEntity: [
                        {
                            "@type": "Question",
                            name: `Wie bekomme ich einen Termin für ${service === "psychotherapie-privat" ? "Psychotherapie" : service === "psychologe" ? "psychologische Behandlung" : service} in ${locationData.name}?`,
                            acceptedAnswer: {
                                "@type": "Answer",
                                text: `Sie können uns telefonisch unter ${seoConfig.businessInfo.telephone} kontaktieren oder unser Kontaktformular nutzen. Wir bieten schnelle Termine ohne lange Wartezeiten in ${locationData.name}.`,
                            },
                        },
                        {
                            "@type": "Question",
                            name: `Was kostet ${service === "psychotherapie-privat" ? "private Psychotherapie" : service === "psychologe" ? "psychologische Behandlung" : service} in ${locationData.name}?`,
                            acceptedAnswer: {
                                "@type": "Answer",
                                text:
                                    service.includes("psychotherapie") || service.includes("psychologe")
                                        ? `Die Kosten richten sich nach der GOP (Gebührenordnung für Psychotherapeuten). Private Krankenversicherungen übernehmen in der Regel die Kosten vollständig.`
                                        : `Die Kosten werden individuell vereinbart. Gerne beraten wir Sie persönlich über die Preisgestaltung.`,
                            },
                        },
                        {
                            "@type": "Question",
                            name: `Brauche ich eine Überweisung für ${service === "psychotherapie-privat" ? "Psychotherapie" : service === "psychologe" ? "psychologische Behandlung" : service} in ${locationData.name}?`,
                            acceptedAnswer: {
                                "@type": "Answer",
                                text: `Nein, Sie benötigen keine ärztliche Überweisung. Sie können sich direkt bei uns anmelden und einen Termin vereinbaren.`,
                            },
                        },
                    ],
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
            },
        ],
    };
});

export default async function ServiceLocationPage({ params }: ServiceLocationPageProps) {
    const { service, location } = await params;

    // Get service and location data
    const serviceData = services[service];
    const locationData = getLocationById(location);

    // Return 404 if service or location doesn't exist
    if (!serviceData || !locationData) {
        notFound();
    }

    // Process content with location-specific variables
    const processedData = processServiceData(serviceData, locationData);

    // GET LOCATION-SPECIFIC SECTIONS
    const locationSpecificSections = getLocationSpecificSections(location);

    // Get H1 title from nav links
    const pageTitle = getPageTitle(service, location);

    // COMBINE: location-specific first, then service sections
    const allSections = [...locationSpecificSections, ...processedData.sections];

    // Calculate sections for banner placement using allSections
    const midpoint = Math.ceil(allSections.length / 2);
    const firstHalf = allSections.slice(0, midpoint);
    const secondHalf = allSections.slice(midpoint);

    // Get image name (always returns an image, either exact match or random fallback)
    const imageName = getImageName(service, location);

    return (
        <div className="relative">
            {/* Main content with container */}
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        {/* Main H1 Title - Now using nav link name */}
                        <Heading level="h1" className="mb-4 text-left">
                            {pageTitle}
                        </Heading>

                        {/* First half of content */}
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

                {/* Banner section (if exists) */}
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

                {/* Second half of content */}
                {secondHalf.length > 0 && (
                    <div className={"space-y-10"}>
                        {secondHalf.map((section, idx) => (
                            <Content key={idx + firstHalf.length} title={section.title} content={section.content} />
                        ))}
                    </div>
                )}
            </div>

            {/* Footer banner - positioned to connect directly with footer */}
            <div className="-mb-32 mt-32 md:-mb-40 md:mt-56">
                <FooterBanner
                    title="Für einen Termin nutzen Sie unsere digitale Terminvereinbarung oder rufen Sie uns an."
                    boosterKeywords={["Terminvereinbarung", "rufen"]}
                />
            </div>
        </div>
    );
}
