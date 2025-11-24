import MainSection from "@/components/custom/MainSection";
import { homeShadedSection, homeWhiteSections } from "./data";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    canonical: seoConfig.siteUrl,
    openGraph: {
        title: "Systemica Institut - Systemische Therapie Ausbildung & Weiterbildung",
        description:
            "Professionelle Ausbildung in systemischer Psychotherapie und Beratung. Approbationsausbildung, Fachpsychotherapie und systemisch-integrative Weiterbildung in Ulm, Stuttgart und Karlsruhe.",
        type: "website",
        url: seoConfig.siteUrl,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}#organization`,
            name: "Systemica Institut",
            description:
                "Institut für systemische Therapie Ausbildung und Weiterbildung mit Standorten in Ulm, Stuttgart und Karlsruhe",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Einsteinstraße 35",
                addressLocality: "Ulm",
                postalCode: "89077",
                addressCountry: "DE",
            },
            areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
            serviceType: [
                "Approbationsausbildung Psychologische Psychotherapie",
                "Approbationsausbildung Kinder- und Jugendlichenpsychotherapie",
                "Fachpsychotherapeutische Weiterbildung",
                "Systemische Psychotherapie",
                "Fort- und Weiterbildung",
            ],
            educationalCredentialAwarded: [
                "Psychologische Psychotherapeutin",
                "Kinder- und Jugendlichenpsychotherapeutin",
                "Fachpsychotherapeutin",
            ],
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Systemica Institut Bildungsangebote",
                itemListElement: [
                    {
                        "@type": "Course",
                        name: "Approbationsausbildung Psychologische Psychotherapie",
                        description: "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie",
                        provider: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                        courseMode: "Blended",
                        educationalLevel: "Professional",
                        timeRequired: "P3Y",
                    },
                    {
                        "@type": "Course",
                        name: "Approbationsausbildung Kinder- und Jugendlichenpsychotherapie",
                        description: "Systemisch-integrative Ausbildung in Kinder- und Jugendlichenpsychotherapie",
                        provider: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                        courseMode: "Blended",
                        educationalLevel: "Professional",
                        timeRequired: "P3Y",
                    },
                    {
                        "@type": "Course",
                        name: "Fachpsychotherapeutische Weiterbildung",
                        description: "Systemisch-integrative fachpsychotherapeutische Weiterbildung",
                        provider: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                        courseMode: "Blended",
                        educationalLevel: "Professional",
                    },
                ],
            },
            contactPoint: {
                "@type": "ContactPoint",
                telephone: "+49-731-718-862-50",
                contactType: "Ausbildungsberatung",
                availableLanguage: ["German"],
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${seoConfig.siteUrl}#website`,
            url: seoConfig.siteUrl,
            name: "Systemica Institut",
            description: "Professionelle Ausbildung und Weiterbildung in systemischer Therapie und Beratung",
            publisher: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            potentialAction: {
                "@type": "SearchAction",
                target: {
                    "@type": "EntryPoint",
                    urlTemplate: `${seoConfig.siteUrl}/search?q={search_term_string}`,
                },
                "query-input": "required name=search_term_string",
            },
        },
    ],
});

export const metadata = seoData.metadata;

export default function Home() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="bg-[#fff]">
                <div>
                    {homeWhiteSections.map((section, index) => (
                    <MainSection
                        key={index}
                        section={section}
                        wide={2}
                        index={index}
                        customClasses={`${index !== 0 ? "pt-10 md:pt-5" : ""} mb-2`}
                    />
                ))}
            </div>

            <div className="mb-2 grid gap-2 bg-[#fff] md:grid-cols-2 md:[&_.image-div]:mt-16 md:[&_.image-div]:max-w-xl md:[&_section]:pt-10">
                {homeShadedSection.map((section, index) => (
                    <MainSection
                        key={index}
                        section={section}
                        index={index}
                        hasCta={false}
                        customClasses="mb-0 sm:mb-0 pt-10 md:pt-5"
                    />
                ))}
            </div>
            </div>
        </>
    );
}
