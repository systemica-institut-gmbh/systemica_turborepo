
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import Heading from "@/components/custom/Heading";
import { siteLinks, blogs } from "./data";
import LinkGroup from "./LinkGroup";

const seoData = createSEO({
    title: "Seitenübersicht | Systemica Institut - Alle Inhalte im Überblick",
    description:
        "Vollständige Seitenübersicht des Systemica Instituts: Approbation, Fachpsychotherapie, Team, Veranstaltungen, Blog und alle wichtigen Informationen zur Psychotherapie Ausbildung.",
    canonical: `${seoConfig.siteUrl}/seitenuebersicht`,
    openGraph: {
        title: "Seitenübersicht - Systemica Institut",
        description:
            "Entdecken Sie alle Bereiche von Systemica: Von der Approbationsausbildung über Fachpsychotherapie bis hin zu Veranstaltungen und Karrieremöglichkeiten.",
        type: "website",
        url: `${seoConfig.siteUrl}/seitenuebersicht`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}/seitenuebersicht#webpage`,
            name: "Seitenübersicht",
            description: "Vollständige Navigation aller Systemica Institut Inhalte",
            publisher: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            mainEntity: {
                "@type": "SiteNavigationElement",
                name: "Systemica Institut Navigation",
                about: [
                    "Approbationsausbildung",
                    "Fachpsychotherapeutische Weiterbildung",
                    "Systemische Psychotherapie",
                    "Psychotherapie Team",
                    "Veranstaltungen",
                    "Karriere",
                    "Blog",
                ],
            },
            keywords: [
                "Seitenübersicht Systemica",
                "Navigation Psychotherapie",
                "Systemica Inhalte",
                "Ausbildung Übersicht",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Seitenuebersicht = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="mx-auto max-w-6xl p-4 py-10 md:grid md:gap-10 md:pb-28">
            <Heading text="Systemica Seitenübersicht" size="text-xl" mdSize="md:text-2xl md:leading-5 md:mb-0" />

            <section className="mb-8 grid gap-8 md:mb-0 md:grid-cols-3 md:gap-5">
                <div className="flex flex-col gap-8 md:gap-10">
                    {siteLinks.slice(0, 2).map((group, index) => (
                        <LinkGroup key={index} group={group} />
                    ))}
                </div>

                <div className="flex flex-col gap-8 md:gap-10">
                    {siteLinks.slice(2, 4).map((group, index) => (
                        <LinkGroup key={index} group={group} />
                    ))}
                </div>

                <div className="flex flex-col gap-8 md:gap-10">
                    {siteLinks.slice(4).map((group, index) => (
                        <LinkGroup key={index} group={group} />
                    ))}
                </div>
            </section>

            <hr className="hidden md:block md:h-1" />

            <section>
                <div className="grid gap-8 md:grid-cols-3 md:gap-5">
                    {blogs.map((group, index) => (
                        <LinkGroup key={index} group={group} />
                    ))}
                </div>
            </section>
        </div>
        </>
    );
};

export default Seitenuebersicht;
