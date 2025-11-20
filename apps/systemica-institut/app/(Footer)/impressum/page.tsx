
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";

const seoData = createSEO({
    title: "Impressum | Systemica Institut GmbH - Kontakt & Rechtliches",
    description:
        "Impressum der Systemica Institut GmbH, staatlich anerkannte Ausbildungsstätte für Psychotherapie in Ulm. Kontaktdaten, Geschäftsführung, Aufsichtsbehörden und Berufsrechtliches.",
    canonical: `${seoConfig.siteUrl}/impressum`,
    openGraph: {
        title: "Impressum - Systemica Institut GmbH",
        description:
            "Rechtliche Informationen zur Systemica Institut GmbH: Sitz in Ulm, staatliche Anerkennung, Kontaktdaten und zuständige Aufsichtsbehörden.",
        type: "website",
        url: `${seoConfig.siteUrl}/impressum`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}#organization`,
            name: "Systemica Institut GmbH",
            alternateName: "Systemica Institut",
            description: "Staatlich anerkannte Ausbildungsstätte für Psychotherapie",
            url: seoConfig.siteUrl,
            logo: `${seoConfig.siteUrl}/images/logos/systemica-white.svg`,
            address: {
                "@type": "PostalAddress",
                streetAddress: "Einsteinstraße 35",
                postalCode: "89077",
                addressLocality: "Ulm",
                addressCountry: "DE",
            },
            contactPoint: [
                {
                    "@type": "ContactPoint",
                    telephone: "+49 731 718 862 42",
                    email: "kontakt@systemica-institut.de",
                    contactType: "customer service",
                },
            ],
            founder: {
                "@type": "Person",
                name: "Patrick Rotter",
                jobTitle: "Geschäftsführer",
            },
            hasCredential: {
                "@type": "EducationalOccupationalCredential",
                credentialCategory: "Staatliche Anerkennung",
                recognizedBy: {
                    "@type": "GovernmentOrganization",
                    name: "Regierungspräsidium Stuttgart",
                },
            },
            memberOf: {
                "@type": "ProfessionalService",
                name: "Landeskammer für Psychologische Psychotherapeuten Baden-Württemberg",
            },
            keywords: [
                "Systemica Institut",
                "Psychotherapie Ausbildung",
                "Staatlich anerkannt",
                "Ulm",
                "Geschäftsführer Patrick Rotter",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Impressum = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div>
            <div className="mx-auto mt-10 w-screen max-w-6xl px-4 pt-2 md:mt-5">
                <div className="mb-14 max-w-xl">
                    <Heading text={"Impressum"} size="text-3xl" mdSize="md:text-5xl md:leading-[4rem]" />
                </div>
            </div>

            <div className="-mt-10 [&_h2]:-mt-4 [&_h2]:mb-1 md:[&_h2]:mb-3 md:[&_h2]:pt-6 md:[&_h2]:leading-7 lg:[&_h2]:mb-1">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </div>
        </>
    );
};

export default Impressum;
