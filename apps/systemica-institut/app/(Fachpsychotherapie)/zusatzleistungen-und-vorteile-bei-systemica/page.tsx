
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import MainSection from "@/components/custom/MainSection";
import { alternateGridSection, heroSection } from "./data";
import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import Heading from "@/components/custom/Heading";
import NavLink from "@/components/custom/NavLink";

const seoData = createSEO({
    title: "Zusatzleistungen und Vorteile bei Systemica - Weiterbildung mit Extras",
    description:
        "Systemica bietet zahlreiche psychotherapeutisch relevante Zusatzqualifikationen, Bonis und Extras. Blockwoche, AIR-Programm, digitale Prozesse und mehr.",
    canonical: `${seoConfig.siteUrl}/zusatzleistungen-und-vorteile-bei-systemica`,
    openGraph: {
        title: "Zusatzleistungen und Vorteile bei Systemica",
        description:
            "Blockwoche für den einfachen Start, AIR-Programm mit psychofy®, schulenübergreifender integrativer Fokus, digitale Prozesse mit SysApp und umfangreiche Zusatzqualifikationen.",
        type: "website",
        url: `${seoConfig.siteUrl}/zusatzleistungen-und-vorteile-bei-systemica`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/people/systemica-trio-2-bordered.png`,
                width: 800,
                height: 600,
                alt: "Zusatzleistungen Systemica",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${seoConfig.siteUrl}/zusatzleistungen-und-vorteile-bei-systemica#service`,
            name: "Zusatzleistungen bei Systemica",
            description: "Umfangreiche Zusatzqualifikationen und Vorteile für Psychotherapeut:innen in Weiterbildung",
            provider: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            serviceType: [
                "Blockwoche",
                "Allgemein-integratives Rahmenprogramm",
                "Digitale Dokumentationsplattform",
                "Technische Ausstattung",
                "Zusatzqualifikationen",
                "Betriebliche Vorsorge",
            ],
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Systemica Zusatzleistungen",
                itemListElement: [
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Übende und suggestive Verfahren",
                        },
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Hypnose",
                        },
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Gruppenpsychotherapie",
                        },
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "EMDR",
                        },
                    },
                ],
            },
            keywords: [
                "Systemica Vorteile",
                "Psychotherapie Zusatzqualifikationen",
                "Blockwoche",
                "SysApp",
                "AIR Programm",
                "Psychofy",
                "Betriebliche Vorsorge",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const ZusatzleistungenUndVorteileBeiSystemica = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <div>
                <MainSection
                    section={heroSection}
                    index={0}
                    hasCta
                    ctaType={3}
                    ctaTransition={false}
                    customClasses="mb-0 md:mb-20 [&_.image-div]:mb-6"
                />
            </div>

            <section className="mx-auto my-10 max-w-[100rem] p-4 font-semibold md:my-20 [&_.dark]:text-[#363f4a]">
                <div className="mx-auto max-w-2xl md:mb-32">
                    <Heading
                        text={"Systemica als Partnerin für Ihre Weiterbildung."}
                        size="text-3xl"
                        mdSize="md:text-7xl md:leading-[5rem]"
                    />
                    <p className="dark font-bold md:mt-5 md:text-2xl">
                        Wir möchten Weiterbildung zusammen gestalten, wechselseitig voneinander lernen und gemeinsam
                        wachsen.
                    </p>
                </div>

                <div className="my-10 flex flex-col gap-8 md:text-xl lg:text-2xl">
                    {alternateGridSection.map((section, index) => (
                        <div
                            key={index}
                            className={`flex max-w-[85rem] flex-col gap-6 md:flex-row-reverse md:items-center even:md:flex-row md:even:self-end ${
                                section.className || ""
                            }`}
                        >
                            <div className={`flex flex-col gap-5 md:w-[42%] ${section.textClasses || ""}`}>
                                {section.text.map((txt, index) => (
                                    <div key={index}>{txt}</div>
                                ))}
                            </div>

                            <div className={`w-fit ${section.mediaWidth ?? "md:max-w-[50%] lg:max-w-[70%]"}`}>
                                {section.media}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-[#eff8f8] px-4">
                <div className="mx-auto flex max-w-6xl flex-col gap-5 py-10 md:relative md:grid md:grid-cols-2 md:py-20">
                    <div className="font-bold md:mb-[10rem] md:text-xl">
                        <Heading
                            text={"Psychotherapie gemeinsam gestalten"}
                            size="text-2xl"
                            mdSize="md:text-6xl lg:text-7xl md:leading-[5rem] lg:leading-[5.5rem]"
                        />
                        <NavLink
                            href="/bewerbung-fachpsychotherapeutin"
                            text="Jetzt Bewerben"
                            inline
                            target="_self"
                            color="text-[#005859]"
                        />
                    </div>

                    <div className="bottom-0 right-0 -mb-10 md:absolute md:mb-0">
                        <Image src={systemicaTrioImg} alt="Systemica-Trio" placeholder="blur" />
                    </div>
                </div>
            </section>
        </div>
        </>
    );
};

export default ZusatzleistungenUndVorteileBeiSystemica;
