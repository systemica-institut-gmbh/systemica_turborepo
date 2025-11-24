
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import Heading from "@/components/custom/Heading";
import TeamTabSections from "./TabSections";

import { formInputGroups, heroSectionData } from "./data";
import MenuCTA from "@/components/header/menuCta";
import ContactForm from "@/components/custom/ContactForm";

const seoData = createSEO({
    title: "Team - Systemica Institut für systemische Therapie",
    description:
        "Lernen Sie unser Team kennen: Wir stellen uns vor. Systemica steht für eine offene und praxisbezogene Lehre, die an Ihre Kompetenzen anknüpft und diese erweitert und verstärkt. Erfahrene Dozenten, Supervisoren und wissenschaftlicher Beirat.",
    canonical: `${seoConfig.siteUrl}/team`,
    openGraph: {
        title: "Unser Team - Systemica Institut",
        description:
            "Lernen Sie das Team des Systemica Instituts kennen: Leitung, Aus-/Weiterbildungsbeirat, Lehrkörper und wissenschaftlicher Beirat. Erfahrene Experten für systemische Therapie und Ausbildung.",
        type: "website",
        url: `${seoConfig.siteUrl}/team`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": `${seoConfig.siteUrl}/team#page`,
            name: "Team - Systemica Institut",
            description:
                "Wir stellen uns vor. Systemica steht für eine offene und praxisbezogene Lehre, die an Ihre Kompetenzen anknüpft und diese erweitert und verstärkt.",
            mainEntity: {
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
                employee: [
                    {
                        "@type": "Person",
                        name: "Dominik Rotter",
                        jobTitle: "Psychologischer Psychotherapeut",
                        worksFor: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                    },
                    {
                        "@type": "Person",
                        name: "Dr. Thomas Hess",
                        jobTitle: "Facharzt für Psychiatrie und Psychotherapie",
                        worksFor: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                    },
                    {
                        "@type": "Person",
                        name: "Dr. Claudia Starke",
                        jobTitle: "Fachärztin für Psychiatrie und Psychotherapie",
                        worksFor: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                    },
                    {
                        "@type": "Person",
                        name: "Katharina Eisenmann",
                        jobTitle: "Psychologische Psychotherapeutin",
                        worksFor: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                    },
                    {
                        "@type": "Person",
                        name: "Martin Uhl",
                        jobTitle: "Psychologischer Psychotherapeut",
                        worksFor: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                    },
                ],
                department: [
                    {
                        "@type": "Organization",
                        name: "Leitung und Aus-/Weiterbildungsbeirat",
                        parentOrganization: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                    },
                    {
                        "@type": "Organization",
                        name: "Lehrkörper",
                        parentOrganization: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                    },
                    {
                        "@type": "Organization",
                        name: "Wissenschaftlicher Beirat",
                        parentOrganization: {
                            "@type": "EducationalOrganization",
                            name: "Systemica Institut",
                        },
                    },
                ],
            },
        },
    ],
});

export const metadata = seoData.metadata;

const Team = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff]">
            <MenuCTA />
            <section className={`-mt-10 bg-[#f8f9fa] px-4 py-8 pb-0`}>
                <div className="mx-auto grid gap-4 md:flex md:max-w-6xl md:justify-start md:pl-4">
                    <div className="mr-auto max-w-4xl text-left md:w-[45%]">
                        <Heading text={heroSectionData.title} />

                        <p className="mb-4 text-[1rem] leading-[1.6] md:mb-6 md:text-lg lg:text-lg">
                            {heroSectionData.text}
                        </p>
                    </div>

                    <div className="grid max-w-lg items-center justify-center lg:mb-auto">
                        <Image src={heroSectionData.image} alt="systemica trio" className="w-full" />
                    </div>
                </div>
            </section>

            <TeamTabSections />

            <div className="mt-8 bg-[#f8f9fa] pt-8 md:pt-4">
                <div className="mb-4 px-4 text-center">
                    <Heading text="Sie möchten unser Team verstärken?" size="text-2xl" mdSize="md:text-4xl" />
                    <p className="mx-auto max-w-2xl md:text-lg">
                        Wir freuen uns darauf Sie kennenzulernen und gemeinsam unser integratives Aus-, Fort- und
                        Weiterbildungsangebot zu gestalten.
                    </p>
                </div>

                <div className="w-full md:mx-auto md:w-fit">
                    <ContactForm btnText="Nachricht absenden" inputs={formInputGroups} />
                </div>
            </div>
        </div>
        </>
    );
};

export default Team;
