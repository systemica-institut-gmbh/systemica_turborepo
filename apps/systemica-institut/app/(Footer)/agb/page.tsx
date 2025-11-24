
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Heading from "@/components/custom/Heading";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";

const seoData = createSEO({
    title: "AGB - Allgemeine Geschäftsbedingungen | Systemica Institut",
    description:
        "Allgemeine Geschäftsbedingungen der Systemica Institut GmbH für Aus-, Fort- und Weiterbildung in Psychotherapie. Anmeldung, Zahlungsbedingungen, Stornierung und Teilnahmevoraussetzungen.",
    canonical: `${seoConfig.siteUrl}/agb`,
    openGraph: {
        title: "Allgemeine Geschäftsbedingungen - Systemica Institut",
        description:
            "Rechtliche Bedingungen für die Teilnahme an Systemica Veranstaltungen, Approbationsausbildung und psychotherapeutischen Weiterbildungen.",
        type: "website",
        url: `${seoConfig.siteUrl}/agb`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}/agb#webpage`,
            name: "Allgemeine Geschäftsbedingungen",
            description: "Rechtliche Rahmenbedingungen für Systemica Institut Leistungen",
            publisher: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            mainEntity: {
                "@type": "Service",
                name: "Psychotherapeutische Aus- und Weiterbildung",
                provider: {
                    "@type": "EducationalOrganization",
                    name: "Systemica Institut GmbH",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Einsteinstraße 35",
                        postalCode: "89077",
                        addressLocality: "Ulm",
                        addressCountry: "DE",
                    },
                },
            },
            keywords: [
                "AGB Systemica",
                "Geschäftsbedingungen Psychotherapie",
                "Teilnahmebedingungen",
                "Stornierungsgebühren",
                "Approbationsausbildung Bedingungen",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Agb = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div>
            <div className="mx-auto w-screen max-w-6xl px-4 pt-2">
                {/* <div className='max-w-2xl mt-10 md:mt-0'>
          <Heading
            text={
              'Allgemeine Geschäftsbedingungen der Systemica Institut GmbH'
            }
            size='text-2xl leading-7'
            mdSize='md:text-4xl md:leading-[3rem]'
          />
        </div> */}
                <div className="mb-14 mt-10 max-w-6xl md:mt-6">
                    <Heading
                        text={"Allgemeine Geschäftsbedingungen der Systemica Institut GmbH"}
                        size="text-3xl"
                        mdSize="md:text-5xl md:leading-[3.6rem]"
                    />
                </div>
            </div>

            <div className="-mt-5 md:-mt-10 [&_h2]:mb-2 md:[&_h2]:mb-4">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} biggerMainColSpan />
            </div>
        </div>
        </>
    );
};

export default Agb;
