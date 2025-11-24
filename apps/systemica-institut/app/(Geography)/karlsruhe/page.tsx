
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Link from "next/link";
import Image from "next/image";

import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";
import MenuCTA from "@/components/header/menuCta";

import systemicaKarlsruheImg from "@/public/images/photos/systemica-karlsruhe.webp";
import SectionFooter from "@/components/custom/SectionFooter";
import sabinaHaaseImg from "@/public/images/people/sabina-haase-bigger.png";

const seoData = createSEO({
    title: "Systemica Institut Karlsruhe | Psychotherapie Ausbildung & Ambulanz",
    description:
        "Systemica Institut Karlsruhe in der Ettlingerstraße 59: Approbationsausbildung in systemisch-integrativer Psychotherapie, moderne Räume mit Blick auf den Zoologischen Stadtgarten, zentrale Lage am Hauptbahnhof.",
    canonical: `${seoConfig.siteUrl}/karlsruhe`,
    openGraph: {
        title: "Systemica Institut Karlsruhe - Psychotherapie Ausbildung",
        description:
            "Zentral gelegenes Institut für systemische Psychotherapie-Ausbildung in Karlsruhe. Moderne Räume, erfahrene Dozenten, Approbationsausbildung.",
        type: "website",
        url: `${seoConfig.siteUrl}/karlsruhe`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}/karlsruhe#organization`,
            name: "Systemica Institut Karlsruhe",
            description: "Institut für systemisch-integrative Psychotherapie Ausbildung in Karlsruhe",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Ettlingerstraße 59",
                addressLocality: "Karlsruhe",
                postalCode: "76137",
                addressCountry: "DE",
            },
            telephone: "0731 718 862 40",
            email: "kontakt@systemica-institut.de",
            url: `${seoConfig.siteUrl}/karlsruhe`,
            openingHours: ["Mo-Fr 07:00-20:00", "Sa nach Absprache"],
            serviceType: [
                "Approbationsausbildung",
                "Systemisch-integrative Psychotherapie",
                "Psychotherapeutische Ambulanz",
            ],
            keywords: [
                "Psychotherapie Ausbildung Karlsruhe",
                "Systemica Institut Karlsruhe",
                "Approbation Karlsruhe",
                "Systemische Psychotherapie Karlsruhe",
            ],
            geo: {
                "@type": "GeoCoordinates",
                address: "Ettlingerstraße 59, 76137 Karlsruhe",
            },
        },
    ],
});

export const metadata = seoData.metadata;

const Karlsruhe = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <MenuCTA content={2} />

            <div className="-mt-8 bg-[#f8f9fa] pb-4 pt-8 text-center md:-mt-8 md:pb-16 md:pt-6">
                <Heading text={"Systemica in Karlsruhe"} size="text-2xl" mdSize="md:text-[2.7rem]" />
            </div>

            <div className="h-56 md:h-auto">
                <Image
                    src={systemicaKarlsruheImg}
                    alt="Systemica in Karlsruhe"
                    className="h-full w-full object-cover"
                />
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

export default Karlsruhe;
