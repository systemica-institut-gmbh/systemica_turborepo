import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";

import { services } from "@/config/services";
import { locationsData, getLocationById } from "@/config/location";
import { processServiceData } from "@/lib/content-processor";

interface ServiceLocationPageProps {
    params: Promise<{
        service: string;
        location: string;
    }>;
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

    const processedData = processServiceData(serviceData, locationData);

    return {
        title: `${processedData.title} ${locationData.name} | Rotter Kollegen`,
        description: processedData.description,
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

    // Calculate sections for banner placement
    const midpoint = Math.ceil(processedData.sections.length / 2);
    const firstHalf = processedData.sections.slice(0, midpoint);
    const secondHalf = processedData.sections.slice(midpoint);

    return (
        <div className={"grid w-full space-y-14 overflow-x-hidden md:space-y-24 md:px-24"}>
            {/* First half of content */}
            <div className={"space-y-10"}>
                {firstHalf.map((section, idx) => (
                    <Content key={idx} title={section.title} content={section.content} />
                ))}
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

            {/* Footer banner */}
            <FooterBanner
                title="Sie haben Fragen? Nutzen Sie unser Kontaktformular oder rufen Sie uns an."
                boosterKeywords={["Kontaktformular", "rufen"]}
                links={[
                    { text: "Ambulanz", href: "/ambulanz" },
                    { text: "Psychotherapie", href: "/psychotherapie" },
                    { text: "Therapie-und Beratungsangebote", href: "/therapie-beratung" },
                ]}
            />
        </div>
        // <>
        //     {/* First half of content */}
        //     <div className={"grid w-full space-y-14 overflow-x-hidden md:space-y-24 md:px-24"}>
        //         <div className={"space-y-10"}>
        //             {firstHalf.map((section, idx) => (
        //                 <Content key={idx} title={section.title} content={section.content} />
        //             ))}
        //         </div>
        //     </div>

        //     {/* Banner section (if exists) */}
        //     {processedData.banner && (
        //         <div className="bg-[--accent]">
        //             <div className={"grid w-full space-y-14 overflow-x-hidden md:space-y-24 md:px-24"}>
        //                 <div className={"space-y-10"}>
        //                     <Banner
        //                         title={processedData.banner.title}
        //                         subtitle={processedData.banner.subtitle}
        //                         description={processedData.banner.description}
        //                         buttonText={processedData.banner.buttonText}
        //                         buttonUrl={processedData.banner.buttonUrl}
        //                     />
        //                 </div>
        //             </div>
        //         </div>
        //     )}

        //     {/* Second half of content */}
        //     {secondHalf.length > 0 && (
        //         <div className={"grid w-full space-y-14 overflow-x-hidden md:space-y-24 md:px-24"}>
        //             <div className={"space-y-10"}>
        //                 {secondHalf.map((section, idx) => (
        //                     <Content key={idx} title={section.title} content={section.content} />
        //                 ))}
        //             </div>
        //         </div>
        //     )}

        //     {/* Footer banner */}
        //     <FooterBanner
        //         title="Sie haben Fragen? Nutzen Sie unser Kontaktformular oder rufen Sie uns an."
        //         boosterKeywords={["Kontaktformular", "rufen"]}
        //         links={[
        //             { text: "Ambulanz", href: "/ambulanz" },
        //             { text: "Psychotherapie", href: "/psychotherapie" },
        //             { text: "Therapie-und Beratungsangebote", href: "/therapie-beratung" },
        //         ]}
        //     />
        // </>
    );
}
