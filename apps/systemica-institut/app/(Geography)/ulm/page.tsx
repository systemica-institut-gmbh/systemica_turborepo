
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Link from "next/link";
import Image from "next/image";

import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";
import MenuCTA from "@/components/header/menuCta";

import systemicaUlmImg from "@/public/images/photos/systemica-ulm.webp";
import SectionFooter from "@/components/custom/SectionFooter";
import sabinaHaaseImg from "@/public/images/people/sabina-haase-bigger.png";

const seoData = createSEO({
    title: "Systemica Institut Ulm | Psychotherapie Ausbildung & Ambulanz - 2 Standorte",
    description:
        "Systemica Institut Ulm mit 2 Standorten: Institut Einsteinstraße 35 (Söflingen) und Ambulanz Münsterplatz 40. Systemisch-integrative Psychotherapie Ausbildung, moderne Technik, kostenfreie Parkplätze.",
    canonical: `${seoConfig.siteUrl}/ulm`,
    openGraph: {
        title: "Systemica Institut Ulm - Psychotherapie Ausbildung",
        description:
            "Institut für systemische Psychotherapie-Ausbildung in Ulm mit zwei Standorten. Moderne Ausstattung, Parkplätze, Approbationsausbildung.",
        type: "website",
        url: `${seoConfig.siteUrl}/ulm`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}/ulm#organization`,
            name: "Systemica Institut Ulm",
            description:
                "Institut für systemisch-integrative Psychotherapie Ausbildung in Ulm mit Institut und Ambulanz",
            address: [
                {
                    "@type": "PostalAddress",
                    name: "Systemica Institut",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                },
                {
                    "@type": "PostalAddress",
                    name: "Systemica Ambulanz",
                    streetAddress: "Münsterplatz 40",
                    addressLocality: "Ulm",
                    postalCode: "89073",
                    addressCountry: "DE",
                },
            ],
            telephone: "0731 718 862 40",
            email: "kontakt@systemica-institut.de",
            url: `${seoConfig.siteUrl}/ulm`,
            openingHours: ["Mo-Fr 07:00-20:00", "Sa nach Absprache"],
            serviceType: [
                "Approbationsausbildung",
                "Systemisch-integrative Psychotherapie",
                "Psychotherapeutische Ambulanz",
                "Gruppentherapie",
                "Einzeltherapie",
            ],
            keywords: [
                "Psychotherapie Ausbildung Ulm",
                "Systemica Institut Ulm",
                "Approbation Ulm",
                "Systemische Psychotherapie Ulm",
                "Psychotherapie Ambulanz Ulm",
                "Söflingen Psychotherapie",
            ],
            amenityFeature: [
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Kostenfreie Parkplätze",
                    value: true,
                },
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Moderne Technik",
                    value: true,
                },
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Hochkontrastleinwand",
                    value: true,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const ulm = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <MenuCTA content={2} />

            <div className="-mt-8 bg-[#f8f9fa] pb-4 pt-8 text-center md:-mt-8 md:pb-16 md:pt-6">
                <Heading text={"Systemica in Ulm"} size="text-2xl" mdSize="md:text-[2.7rem]" />
            </div>

            <div className="h-56 md:h-auto">
                <Image src={systemicaUlmImg} alt="Systemica in Ulm" className="h-full w-full object-cover" />
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <SectionFooter
                content={
                    <>
                        Bei Fragen können Sie uns jederzeit <Link href={"/kontakt"}>kontaktieren</Link>.
                    </>
                }
                image={sabinaHaaseImg}
                imageAltText="Sabina Haase portrait"
            />
        </div>
        </>
    );
};

export default ulm;
