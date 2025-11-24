
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Link from "next/link";

import MainSection from "@/components/custom/MainSection";
import { heroSection, infoGroup1, infoGroup2 } from "./data";
import Heading from "@/components/custom/Heading";
import SectionFooter from "@/components/custom/SectionFooter";
import sabinaHaaseImg from "@/public/images/people/sabina-haase-bigger.png";

const seoData = createSEO({
    title: "Standorte Ulm, Stuttgart, Karlsruhe - Systemica Institut",
    description:
        "Systemica Institut mit Standorten in Ulm, Stuttgart und Karlsruhe. Gute Erreichbarkeit mit öffentlichen Verkehrsmitteln. Zentrale Kontaktdaten und Adressen.",
    canonical: `${seoConfig.siteUrl}/standorte`,
    openGraph: {
        title: "Standorte - Systemica Institut in Ulm, Stuttgart und Karlsruhe",
        description:
            "Drei Standorte für systemische Therapie Ausbildung: Ulm (Einsteinstraße 35), Stuttgart (Martin-Luther-Straße 22), Karlsruhe (Ettlingerstraße 59).",
        type: "website",
        url: `${seoConfig.siteUrl}/standorte`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}/standorte#locations`,
            name: "Systemica Institut Standorte",
            telephone: "0731 718 862 40",
            email: "kontakt@systemica-institut.de",
            location: [
                {
                    "@type": "Place",
                    name: "Systemica Ulm",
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
                    name: "Systemica Stuttgart",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Martin-Luther-Straße 22",
                        addressLocality: "Stuttgart",
                        postalCode: "70372",
                        addressCountry: "DE",
                    },
                },
                {
                    "@type": "Place",
                    name: "Systemica Karlsruhe",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Ettlingerstraße 59",
                        addressLocality: "Karlsruhe",
                        postalCode: "71637",
                        addressCountry: "DE",
                    },
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Standorte = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <div className="md:[&_.image-div]:max-w-4xl">
                <MainSection
                    section={heroSection}
                    wide={2}
                    index={0}
                    ctaTransition={false}
                    customClasses="pb-10 md:pb-16"
                />
            </div>

            <section className="mx-auto mt-5 max-w-6xl">
                <div className="mb-10 p-4 md:mb-60 md:text-lg">
                    <Heading text="Allgemeine Informationen" size="text-2xl" mdSize="md:text-4xl md:-mb-2" />

                    <div className="grid gap-8 md:grid-cols-3 md:gap-16">
                        {infoGroup1.map((item, index) => (
                            <div key={index} className="mt-5 flex flex-col md:mt-0 md:max-w-sm">
                                <Heading text={item.title} size="text-xl" mdSize="md:text-2xl" />

                                <div className={`flex flex-col ${index === 1 ? "gap-2" : "gap-4"}`}>
                                    {item.content.map((content, index) => (
                                        <p key={index}>{content}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-16">
                        {infoGroup2.map((item, index) => (
                            <div key={index} className="mt-5 flex flex-col md:mt-0 md:max-w-sm">
                                <Heading text={item.title} size="text-xl" mdSize="md:text-2xl" />

                                <div className={`flex flex-col gap-4`}>
                                    {item.content.map((content, index) => (
                                        <p key={index}>{content}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <SectionFooter
                content={
                    <>
                        Bei Fragen können Sie uns jederzeit <Link href={"/kontakt"}>kontaktieren</Link>.
                    </>
                }
                image={sabinaHaaseImg}
                imageAltText="SabinaHaase portrait"
            />
        </div>
        </>
    );
};

export default Standorte;
