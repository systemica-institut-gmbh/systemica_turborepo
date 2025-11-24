
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Link from "next/link";
import Image from "next/image";

import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";
import MenuCTA from "@/components/header/menuCta";

import systemicaStuttgartImg from "@/public/images/photos/systemica-stuttgart.jpg";
import SectionFooter from "@/components/custom/SectionFooter";
import sabinaHaaseImg from "@/public/images/people/sabina-haase-bigger.png";

const seoData = createSEO({
    title: "Systemica Institut Stuttgart | Psychotherapie Ausbildung Bad Cannstatt",
    description:
        "Systemica Institut Stuttgart in der Martin-Luther-Straße 22: Systemisch-integrative Psychotherapie Ausbildung im Jahrhunderthaus Bad Cannstatt, moderne Ausstattung mit interaktivem Monitor, nahe Kurpark.",
    canonical: `${seoConfig.siteUrl}/stuttgart`,
    openGraph: {
        title: "Systemica Institut Stuttgart - Psychotherapie Ausbildung",
        description:
            "Hochmodernes Institut für systemische Psychotherapie-Ausbildung in Stuttgart Bad Cannstatt. Interaktive Ausstattung, zentrale Lage, Approbationsausbildung.",
        type: "website",
        url: `${seoConfig.siteUrl}/stuttgart`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}/stuttgart#organization`,
            name: "Systemica Institut Stuttgart",
            description: "Institut für systemisch-integrative Psychotherapie Ausbildung in Stuttgart Bad Cannstatt",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Martin-Luther-Straße 22",
                addressLocality: "Stuttgart",
                postalCode: "70372",
                addressCountry: "DE",
            },
            telephone: "0731 718 862 40",
            email: "kontakt@systemica-institut.de",
            url: `${seoConfig.siteUrl}/stuttgart`,
            openingHours: ["Mo-Fr 07:00-20:00", "Sa nach Absprache"],
            serviceType: [
                "Approbationsausbildung",
                "Systemisch-integrative Psychotherapie",
                "Einzeltherapie",
                "Gruppentherapie",
            ],
            keywords: [
                "Psychotherapie Ausbildung Stuttgart",
                "Systemica Institut Stuttgart",
                "Approbation Stuttgart",
                "Systemische Psychotherapie Stuttgart",
                "Bad Cannstatt Psychotherapie",
            ],
            geo: {
                "@type": "GeoCoordinates",
                address: "Martin-Luther-Straße 22, 70372 Stuttgart",
            },
        },
    ],
});

export const metadata = seoData.metadata;

const Stuttgart = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <MenuCTA content={2} />

            <div className="-mt-8 bg-[#f8f9fa] pb-4 pt-8 text-center md:-mt-8 md:pb-16 md:pt-6">
                <Heading text={"Systemica in Stuttgart"} size="text-2xl" mdSize="md:text-[2.7rem]" />
            </div>

            <div className="h-56 md:h-auto">
                <Image
                    src={systemicaStuttgartImg}
                    alt="Systemica in Stuttgart"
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

export default Stuttgart;
