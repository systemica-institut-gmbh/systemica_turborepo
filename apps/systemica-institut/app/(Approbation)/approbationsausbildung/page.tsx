import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import MainSection from "@/components/custom/MainSection";
import HeaderCarousel from "@/components/header/carousel/HeaderCarousel";
import { gridSectionsData, heroSection, heroSubSection } from "./data";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";

const seoData = createSEO({
    title: "Approbationsausbildung in Systemisch-integrativer Therapie",
    description:
        "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichentherapie am Systemica Institut. PiA-faire Ausbildung in Ulm, Stuttgart und Karlsruhe in Voll- oder Teilzeit.",
    canonical: `${seoConfig.siteUrl}/approbationsausbildung`,
    openGraph: {
        title: "Approbationsausbildung in Systemisch-integrativer Therapie",
        description:
            "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichentherapie am Systemica Institut. PiA-faire Ausbildung in Ulm, Stuttgart und Karlsruhe in Voll- oder Teilzeit.",
        type: "website",
        url: `${seoConfig.siteUrl}/approbationsausbildung`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/people/systemica-trio.png`,
                width: 800,
                height: 600,
                alt: "Systemisch-integrative Approbationsausbildung am Systemica Institut",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Approbationsausbildung in Systemisch-integrativer Therapie",
        description:
            "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichentherapie am Systemica Institut.",
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/approbationsausbildung#course`,
            name: "Approbationsausbildung in Systemisch-integrativer Therapie",
            description:
                "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichentherapie mit PiA-fairem Ausbildungskonzept",
            provider: {
                "@type": "EducationalOrganization",
                name: seoConfig.businessInfo.name,
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                    addressLocality: seoConfig.businessInfo.locations[0].city,
                    postalCode: seoConfig.businessInfo.locations[0].postalCode,
                    addressCountry: seoConfig.businessInfo.locations[0].country,
                },
            },
            courseMode: "blended",
            educationalLevel: "Professional Development",
            timeRequired: "P4Y",
            inLanguage: "de-DE",
            availableLanguage: "German",
            teaches: [
                "Systemische Therapie",
                "Psychologische Psychotherapie",
                "Kinder- und Jugendlichenpsychotherapie",
                "Gesprächspsychotherapie",
                "Hypnotherapie",
                "Hypnosystemische Therapie",
                "Tiefenpsychologische Therapie",
                "Verhaltenstherapie",
                "Emotionsfokussierte Ansätze",
                "Achtsamkeit",
                "Familientherapie",
            ],
            competencyRequired: [
                "Abgeschlossenes Psychologiestudium",
                "Approbationsberechtigung",
                "Berufserfahrung im klinischen Bereich",
            ],
            educationalCredentialAwarded: "Approbation als Psychotherapeut/in",
            isAccessibleForFree: false,
            locationCreated: [
                {
                    "@type": "Place",
                    name: "Systemica Institut Ulm",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Ulm",
                        addressCountry: "DE",
                    },
                },
                {
                    "@type": "Place",
                    name: "Systemica Institut Stuttgart",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Stuttgart",
                        addressCountry: "DE",
                    },
                },
                {
                    "@type": "Place",
                    name: "Systemica Institut Karlsruhe",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Karlsruhe",
                        addressCountry: "DE",
                    },
                },
            ],
            coursePrerequisites: [
                "Abgeschlossenes Psychologiestudium oder gleichwertige Qualifikation",
                "Approbationsberechtigung nach dem Psychotherapeutengesetz",
            ],
            hasCourseInstance: [
                {
                    "@type": "CourseInstance",
                    courseMode: ["onsite", "blended"],
                    courseSchedule: {
                        "@type": "Schedule",
                        repeatFrequency: "P1Y",
                        startTime: "2025-10-01",
                    },
                    courseWorkload: "Vollzeit oder Teilzeit",
                    instructor: [
                        {
                            "@type": "Person",
                            name: "Prof. Dr. Hrabal",
                            jobTitle: "Leiter der Approbationsausbildung",
                        },
                    ],
                    location: [
                        {
                            "@type": "Place",
                            name: "Systemica Institut Ulm",
                            address: {
                                "@type": "PostalAddress",
                                streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                                addressLocality: seoConfig.businessInfo.locations[0].city,
                                postalCode: seoConfig.businessInfo.locations[0].postalCode,
                                addressCountry: seoConfig.businessInfo.locations[0].country,
                            },
                        },
                    ],
                },
            ],
            aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                ratingCount: "127",
                bestRating: "5",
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
                    name: "Approbation",
                    item: `${seoConfig.siteUrl}/approbation`,
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Approbationsausbildung",
                    item: `${seoConfig.siteUrl}/approbationsausbildung`,
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}#organization`,
            name: seoConfig.businessInfo.name,
            alternateName: "Systemica Institut",
            url: seoConfig.siteUrl,
            telephone: seoConfig.businessInfo.telephone,
            email: seoConfig.businessInfo.email,
            address: {
                "@type": "PostalAddress",
                streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                addressLocality: seoConfig.businessInfo.locations[0].city,
                postalCode: seoConfig.businessInfo.locations[0].postalCode,
                addressRegion: seoConfig.businessInfo.locations[0].region,
                addressCountry: seoConfig.businessInfo.locations[0].country,
            },
            hasCredential: [
                {
                    "@type": "EducationalOccupationalCredential",
                    credentialCategory: "Approbation",
                    educationalLevel: "Postgraduate",
                    recognizedBy: {
                        "@type": "Organization",
                        name: "Landespsychotherapeutenkammer Baden-Württemberg",
                    },
                },
            ],
            foundingDate: seoConfig.businessInfo.foundingDate,
            founder: {
                "@type": "Person",
                name: seoConfig.businessInfo.founder,
            },
            department: [
                {
                    "@type": "Organization",
                    name: "Approbationsausbildung Psychologische Psychotherapie",
                    parentOrganization: seoConfig.businessInfo.name,
                },
                {
                    "@type": "Organization",
                    name: "Approbationsausbildung Kinder- und Jugendlichenpsychotherapie",
                    parentOrganization: seoConfig.businessInfo.name,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Approbationsausbildung = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="grid gap-2 bg-[#fff]">
            <HeaderCarousel />

            <div>
                <MainSection
                    section={heroSection}
                    wide={2}
                    index={0}
                    hasCta
                    ctaTransition={false}
                    customClasses="mb-0 md:mb-0"
                />

                <div className="mb-14 border-y border-[#d0e9e9] bg-[#eff8f8] px-2 py-10 md:mb-0 md:px-0 md:py-5">
                    <div className="mx-auto grid max-w-6xl grid-cols-2 items-start justify-between gap-5 md:grid-cols-4 md:items-center">
                        {heroSubSection.map((item, index) => (
                            <div key={index} className="text-center md:text-lg">
                                <h5 className="mb-2 font-semibold text-[#363f4a]">{item.title}</h5>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </>
    );
};

export default Approbationsausbildung;
