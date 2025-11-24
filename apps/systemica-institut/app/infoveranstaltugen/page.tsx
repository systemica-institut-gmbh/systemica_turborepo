
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: "Infoveranstaltungen - Systemica Institut Ausbildungsinformationen",
    description:
        "Besuchen Sie unsere Informationsveranstaltungen zum Systemica Institut. Erfahren Sie mehr über unsere Ausbildungsprogramme in systemischer Therapie, Approbationsausbildung und Weiterbildungsmöglichkeiten in Ulm, Stuttgart und Karlsruhe.",
    canonical: `${seoConfig.siteUrl}/infoveranstaltugen`,
    openGraph: {
        title: "Infoveranstaltungen - Systemica Institut",
        description:
            "Informieren Sie sich über unsere Ausbildungsangebote bei kostenlosen Infoveranstaltungen. Lernen Sie das Systemica Institut und unsere Programme kennen.",
        type: "website",
        url: `${seoConfig.siteUrl}/infoveranstaltugen`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Event",
            "@id": `${seoConfig.siteUrl}/infoveranstaltugen#events`,
            name: "Systemica Institut Informationsveranstaltungen",
            description:
                "Informationsveranstaltungen zu Ausbildungsprogrammen in systemischer Therapie und Weiterbildung",
            organizer: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: "Systemica Institut",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                },
                telephone: "0731 718 862 40",
                email: "kontakt@systemica-institut.de",
            },
            location: [
                {
                    "@type": "Place",
                    name: "Systemica Institut Ulm",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Einsteinstraße 35",
                        addressLocality: "Ulm",
                        postalCode: "89077",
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
            offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                description: "Kostenlose Informationsveranstaltung",
            },
            about: [
                {
                    "@type": "Course",
                    name: "Psychologische Psychotherapie Ausbildung",
                    provider: {
                        "@type": "EducationalOrganization",
                        name: "Systemica Institut",
                    },
                },
                {
                    "@type": "Course",
                    name: "Kinder- und Jugendlichenpsychotherapie",
                    provider: {
                        "@type": "EducationalOrganization",
                        name: "Systemica Institut",
                    },
                },
                {
                    "@type": "Course",
                    name: "Fachpsychotherapie Weiterbildung",
                    provider: {
                        "@type": "EducationalOrganization",
                        name: "Systemica Institut",
                    },
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Infoveranstaltugen = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff]">
            <section className="px-4 py-4 lg:px-8 lg:py-16">
                {/* @ts-ignore */}
                <systemica-calendar info />
            </section>
        </div>
        </>
    );
};

export default Infoveranstaltugen;
