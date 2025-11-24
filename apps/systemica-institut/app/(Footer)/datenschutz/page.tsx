
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import Heading from "@/components/custom/Heading";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";

const seoData = createSEO({
    title: "Datenschutzerklärung | Systemica Institut - DSGVO konform",
    description:
        "Datenschutzerklärung der Systemica Institut GmbH. Umgang mit personenbezogenen Daten bei psychotherapeutischer Aus- und Weiterbildung, SysApp, Docs und Meta Plattformen.",
    canonical: `${seoConfig.siteUrl}/datenschutz`,
    openGraph: {
        title: "Datenschutzerklärung - Systemica Institut",
        description:
            "Transparente Informationen zum Datenschutz bei Systemica: Verarbeitung personenbezogener Daten, Ihre Rechte und unsere digitalen Plattformen.",
        type: "website",
        url: `${seoConfig.siteUrl}/datenschutz`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}/datenschutz#webpage`,
            name: "Datenschutzerklärung",
            description: "DSGVO-konforme Datenschutzerklärung für Systemica Institut",
            publisher: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            mainEntity: {
                "@type": "Organization",
                name: "Systemica Institut GmbH",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    postalCode: "89077",
                    addressLocality: "Ulm",
                    addressCountry: "DE",
                },
                contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+49 731 718 862 40",
                    email: "datenschutz@systemica-institut.de",
                    contactType: "Datenschutz",
                },
            },
            keywords: [
                "Datenschutz Systemica",
                "DSGVO Psychotherapie",
                "Personenbezogene Daten",
                "SysApp Datenschutz",
                "Betroffenenrechte",
                "Einwilligung Datenverarbeitung",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Datenschutz = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div>
            <div className="mx-auto mt-10 w-screen max-w-6xl px-4 pt-2 md:mt-5">
                <div className="mb-14 max-w-xl">
                    <Heading text={"Datenschutzerklärung"} size="text-3xl" mdSize="md:text-5xl md:leading-[4rem]" />
                </div>
            </div>

            <div className="-mt-10 [&_h2]:-mt-4 [&_h2]:mb-1 md:[&_h2]:mb-3 md:[&_h2]:pt-6 md:[&_h2]:leading-7 lg:[&_h2]:mb-1">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </div>
        </>
    );
};

export default Datenschutz;
