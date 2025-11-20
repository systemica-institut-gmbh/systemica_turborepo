
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";
import Link from "next/link";

import { blogsData } from "./data";
import singleMirrorLadyImg from "@/public/images/photos/single-mirror-lady.png";
import MenuCTA from "@/components/header/menuCta";
import { formatDate } from "@/utils/lib";

const seoData = createSEO({
    title: "Aktuelles von Systemica | News & Blog zu Psychotherapie Ausbildung",
    description:
        "Alle Neuigkeiten von Systemica Institut: Aktuelle Entwicklungen in der Psychotherapie Ausbildung, systemischen Therapie, Fachpsychotherapie und Weiterbildung. Blog mit Fachartikeln und News.",
    canonical: `${seoConfig.siteUrl}/aktuelles`,
    openGraph: {
        title: "Aktuelles - Systemica Institut News & Blog",
        description:
            "Entdecken Sie die neuesten Artikel und Entwicklungen im Systemica Institut: Von Ausbildungsreformen bis zu systemischen Therapiemethoden.",
        type: "website",
        url: `${seoConfig.siteUrl}/aktuelles`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": `${seoConfig.siteUrl}/aktuelles#blog`,
            name: "Systemica Institut Blog",
            description: "Aktuelle Neuigkeiten und Fachartikel zu Psychotherapie Ausbildung und systemischer Therapie",
            publisher: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: "Systemica Institut",
                url: seoConfig.siteUrl,
            },
            about: [
                "Psychotherapie Ausbildung",
                "Systemische Therapie",
                "Fachpsychotherapie Weiterbildung",
                "Approbationsausbildung",
                "Psychotherapeutische Weiterbildung",
            ],
            keywords: [
                "Systemica News",
                "Psychotherapie Blog",
                "Ausbildung Aktuelles",
                "Systemische Therapie News",
                "Fachpsychotherapie Neuigkeiten",
            ],
            mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `${seoConfig.siteUrl}/aktuelles#webpage`,
            },
        },
    ],
});

export const metadata = seoData.metadata;

const Aktuelles = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <MenuCTA />

            <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 pt-4 md:grid-cols-2 md:gap-10 md:pb-48 md:pt-14">
                <div className="flex flex-col justify-between rounded-xl border">
                    <div className="p-4 md:p-6">
                        <h3 className="text-2xl font-bold text-[#363f4a] md:text-6xl lg:text-7xl">
                            Aktuelles von Systemica
                        </h3>

                        <p className="mt-3 md:mt-5 md:text-lg lg:mt-7 lg:text-xl">
                            Alle Neuigkeiten in Systemica, um Systemica und um Systemica herum.
                        </p>
                    </div>

                    {/* <div className='bg-red-500 mt-auto'> */}
                    <Image src={singleMirrorLadyImg} alt={`design lady image`} className="mx-auto rounded-t-xl" />
                    {/* </div> */}
                </div>

                {blogsData.map((card, index) => (
                    <Link href={card.link} key={index} className="rounded-xl border">
                        <div className="rounded-t-xl md:h-[28rem]">
                            <Image
                                src={card.image}
                                alt={`${card.title} image`}
                                className="h-full w-full rounded-t-xl object-cover"
                            />
                        </div>

                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-[#363f4a] md:text-xl lg:text-2xl">
                                {card.title}
                            </h3>

                            <p className="mt-3 text-[#6f7680] md:mt-5 md:text-lg lg:mt-6">{formatDate(card.date)}</p>
                        </div>
                    </Link>
                ))}
            </section>
        </div>
        </>
    );
};

export default Aktuelles;
