
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import MainSection from "@/components/custom/MainSection";
import { checkedText, heroSection, iconData, interviewProcessData, openPositions, sectionCardData } from "./data";
import Heading from "@/components/custom/Heading";

import chessBoardImg from "@/public/images/photos/chess-board.png";
import checkmarkIcon from "@/public/images/icons/checkmark.svg";
import PositionCard from "./PositionCard";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import CustomCarousel from "@/components/custom/carousel";

const seoData = createSEO({
    title: "Karriere bei Systemica | Jobs Psychotherapie Ulm Stuttgart Karlsruhe",
    description:
        "Arbeiten bei Systemica Institut: Offene Stellen für Psychotherapeuten, psychotherapeutischen Fachdienst und Initiativbewerbungen in Ulm, Stuttgart & Karlsruhe. Flexible Arbeitszeiten, flache Hierarchien, Home-Office.",
    canonical: `${seoConfig.siteUrl}/karriere`,
    openGraph: {
        title: "Karriere bei Systemica - Jobs in der Psychotherapie",
        description:
            "Werden Sie Teil unseres Teams! Systemica bietet attraktive Karrieremöglichkeiten mit flexiblen Arbeitsmodellen und Weiterbildungschancen.",
        type: "website",
        url: `${seoConfig.siteUrl}/karriere`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${seoConfig.siteUrl}/karriere#organization`,
            name: "Systemica Institut",
            description:
                "Aus-, Fort- und Weiterbildungsinstitut für Psychotherapie mit Standorten in Ulm, Stuttgart und Karlsruhe",
            url: `${seoConfig.siteUrl}/karriere`,
            address: [
                {
                    "@type": "PostalAddress",
                    addressLocality: "Ulm",
                    addressCountry: "DE",
                },
                {
                    "@type": "PostalAddress",
                    addressLocality: "Stuttgart",
                    addressCountry: "DE",
                },
                {
                    "@type": "PostalAddress",
                    addressLocality: "Karlsruhe",
                    addressCountry: "DE",
                },
            ],
            telephone: "0731 718 862 40",
            email: "kontakt@systemica-institut.de",
            jobPostings: [
                {
                    "@type": "JobPosting",
                    title: "Initiativbewerbung (m/w/d)",
                    description: "Wir freuen uns auf Ihre Initiativbewerbung",
                    employmentType: ["FULL_TIME", "PART_TIME"],
                    jobLocation: {
                        "@type": "Place",
                        address: {
                            "@type": "PostalAddress",
                            addressLocality: "Ulm, Karlsruhe & Stuttgart",
                            addressCountry: "DE",
                        },
                    },
                    hiringOrganization: {
                        "@type": "Organization",
                        name: "Systemica Institut",
                    },
                },
                {
                    "@type": "JobPosting",
                    title: "Psychotherapeutischer Fachdienst (m/w/d)",
                    description: "Unterstützung für unsere psychotherapeutischen Institutsambulanzen",
                    employmentType: ["FULL_TIME", "PART_TIME"],
                    jobLocation: {
                        "@type": "Place",
                        address: {
                            "@type": "PostalAddress",
                            addressLocality: "Ulm, Karlsruhe & Stuttgart",
                            addressCountry: "DE",
                        },
                    },
                    hiringOrganization: {
                        "@type": "Organization",
                        name: "Systemica Institut",
                    },
                },
                {
                    "@type": "JobPosting",
                    title: "Psychotherapeut (m/w/d)",
                    description: "Recherche, Konzeptarbeit und Gestaltung von digitalen Behandlungsangeboten",
                    employmentType: ["FULL_TIME", "PART_TIME"],
                    jobLocation: {
                        "@type": "Place",
                        address: {
                            "@type": "PostalAddress",
                            addressLocality: "Ulm, Karlsruhe & Stuttgart",
                            addressCountry: "DE",
                        },
                    },
                    hiringOrganization: {
                        "@type": "Organization",
                        name: "Systemica Institut",
                    },
                },
            ],
            workEnvironment: [
                "Flexible Arbeitszeitmodelle",
                "Home-Office möglich",
                "Flache Hierarchien",
                "Du-Kultur",
                "Gegenseitige Wertschätzung",
                "Große Gestaltungsfreiräume",
            ],
            keywords: [
                "Psychotherapeut Jobs",
                "Karriere Psychotherapie",
                "Systemica Stellenangebote",
                "Psychotherapie Ulm Jobs",
                "Psychotherapie Stuttgart Jobs",
                "Psychotherapie Karlsruhe Jobs",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Karriere = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <MainSection section={heroSection} index={0} hasCta={false} customClasses="py-10 md:pb-16 md:pt-10" />

            <section className="mx-auto max-w-6xl md:grid md:grid-cols-2 md:gap-10 md:px-4 md:py-14 md:text-lg lg:px-0">
                <div className="py-5 md:py-0">
                    <Heading
                        text="Systemica ist jung, innovativ und dynamisch."
                        size="text-2xl p-4"
                        mdSize="md:text-3xl lg:text-4xl md:leading-6"
                    />

                    <div>
                        <Image src={chessBoardImg} alt="chess board" />
                    </div>

                    <p className="p-4 md:max-w-lg">
                        Systemica ist ein Familienunternehmen, das nachhaltig agiert und neuste Ansätze im systemischen
                        Denken und Handeln praxisnah vermittelt und zur Anwendung bringt. Durch digitale Prozesse
                        gelingt es uns klimaneutral und emissionssparend zu agieren. Wir verwenden wo immer möglich
                        gendersensitive Sprache und motivieren andere es uns gleichzutun. Wir stehen für Pluralität und
                        Gleichberechtigung, unabhängig von Ethnie, Geschlechtsidentität, Religion, Hautfarbe,
                        Staatsangehörigkeit, sexueller Orientierung, sozialer Herkunft oder politischer Einstellung.
                    </p>
                </div>

                <div className="mb-10 flex flex-col gap-10 p-4 md:pt-10">
                    {iconData.map((item, index) => (
                        <div key={index} className="flex flex-col gap-3">
                            <div>
                                <Image src={item.icon} alt={`${item.title} icon`} />
                            </div>

                            <Heading text={item.title} size="text-lg" mdSize="md:text-xl md:-mt-11" />

                            <p className="-mt-4">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-[#eff8f8] py-10 md:pb-20">
                <div className="mx-auto max-w-6xl p-4">
                    <Heading
                        text="Was wir unseren Mitarbeiter:innen bieten"
                        size="text-2xl text-center"
                        mdSize="md:text-4xl"
                    />

                    <div className="mt-5 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-y-20">
                        {checkedText.map((text, index) => (
                            <div key={index} className="grid gap-2">
                                <Image src={checkmarkIcon} alt="checkmark icon" className="w-5 md:w-8" />

                                <p className="md:text-lg">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#f8f9fa] py-5 md:pb-20">
                <div className="mx-auto max-w-6xl p-4 text-center">
                    <Heading text="Unser Bewerbungsverfahren" size="text-2xl text-center" mdSize="md:text-4xl" />

                    <div className="mt-10 grid gap-14 md:grid-cols-3 md:items-start md:gap-5">
                        {interviewProcessData.map((stage, index) => (
                            <div key={index}>
                                <div className="mx-auto mb-8 w-24 md:mb-0 md:grid md:h-44 md:items-center">
                                    <Image src={stage.icon} alt={`${stage.title} icon`} />
                                </div>

                                <h3 className="mb-2 font-bold text-[#363f4a] md:text-xl">{stage.title}</h3>
                                <p className="md:text-lg">{stage.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="my-8 bg-[#eff8f8] py-8 md:my-0 md:pb-20" id="stellen">
                <div className="mx-auto max-w-6xl p-4">
                    <Heading text="Unsere offenen Stellen" size="text-2xl text-center" mdSize="md:text-4xl" />

                    <div className="md:hidden">
                        <CustomCarousel cards={openPositions} bg="bg-[#eff8f8]" cardsBg="bg-[#fff]" />
                    </div>

                    <div className="mt-10 hidden gap-10 md:grid md:grid-cols-2">
                        {openPositions.map((position, index) => (
                            <PositionCard key={index} position={position} />
                        ))}
                    </div>
                </div>
            </section>

            <CustomFormAndCard
                text="Bitte fügen Sie Ihrer Bewerbung Ihren Lebenslauf sowie weitere relevante Anlagen bei. Ein Motivationsschreiben ist nicht zwingend erforderlich."
                card={sectionCardData}
            />
        </div>
        </>
    );
};

export default Karriere;
