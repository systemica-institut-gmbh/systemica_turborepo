import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import PageImage from "@/components/ui/page-image";

import { services } from "@/config/services";
import { locationsData, getLocationById } from "@/config/location";
import { processServiceData } from "@/lib/content-processor";
import { contentSections } from "@/config/nav";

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

// Generate metadata dynamically
export async function generateMetadata({ params }: ServiceLocationPageProps): Promise<Metadata> {
    const { service, location } = await params;

    const serviceData = services[service];
    const locationData = getLocationById(location);

    if (!serviceData || !locationData) {
        return {
            title: "Not Found",
        };
    }

    const pageTitle = getPageTitle(service, location);

    return {
        title: `${pageTitle} | Rotter Kollegen`,
        description: serviceData.description.replace("{locationName}", locationData.name),
    };
}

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

    // Get H1 title from nav links
    const pageTitle = getPageTitle(service, location);

    // Calculate sections for banner placement
    const midpoint = Math.ceil(processedData.sections.length / 2);
    const firstHalf = processedData.sections.slice(0, midpoint);
    const secondHalf = processedData.sections.slice(midpoint);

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
