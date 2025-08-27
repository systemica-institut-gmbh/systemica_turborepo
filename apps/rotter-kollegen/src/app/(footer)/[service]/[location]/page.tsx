import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";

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

    return (
        <div className="relative">
            {/* Main content with container */}
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                <div className="space-y-12">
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
                            <Content key={idx} title={section.title} content={section.content} />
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
