
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import Heading from "@/components/custom/Heading";
import MenuCTA from "@/components/header/menuCta";
import { formInputGroups, heroSectionData } from "./data";
import ContactForm from "@/components/custom/ContactForm";
import FacilityTabSections from "./TabSections";

const seoData = createSEO({
    title: "Kooperationspartner - Kliniken, Institute und Lehrpraxen | Systemica",
    description:
        "Durch enge Verzahnung mit anderen Instituten, Kliniken und Lehrpraxen gelingt Systemica der Spagat zwischen psychotherapeutischer Praxis und theoretischer Ausbildung.",
    canonical: `${seoConfig.siteUrl}/kooperationspartner`,
    openGraph: {
        title: "Kooperationspartner - Systemica Institut",
        description:
            "Kooperationen mit über 40 Kliniken, Instituten und Lehrpraxen für eine praxisnahe Ausbildung in systemischer Therapie.",
        type: "website",
        url: `${seoConfig.siteUrl}/kooperationspartner`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${seoConfig.siteUrl}/kooperationspartner#partnerships`,
            name: "Systemica Institut Kooperationsnetzwerk",
            description:
                "Netzwerk aus Kliniken, Instituten und Lehrpraxen für die Ausbildung in systemischer Psychotherapie",
            parentOrganization: {
                "@type": "EducationalOrganization",
                name: "Systemica Institut",
                url: seoConfig.siteUrl,
            },
            member: [
                {
                    "@type": "MedicalOrganization",
                    name: "Kitzberg-Klinik für Psychotherapie GmbH",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Bismarckstraße 3-7",
                        addressLocality: "Bad Mergentheim",
                        postalCode: "97980",
                        addressCountry: "DE",
                    },
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Kooperationspartner = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <MenuCTA />
            <section className={`-mt-10 bg-[#f8f9fa] px-4 py-8 pb-10`}>
                <div className="mx-auto grid gap-4 md:flex md:max-w-6xl md:justify-start md:pl-4">
                    <div className="mr-auto max-w-4xl text-left md:w-[45%]">
                        <Heading
                            text={heroSectionData.title}
                            size="text-2xl sm:text-3xl md:whitespace-nowrap"
                            tag="h1"
                        />

                        <p className="mb-4 text-sm leading-[1.6] md:mb-6 lg:text-lg">{heroSectionData.text}</p>
                    </div>

                    <div className="grid max-w-lg items-center justify-center">
                        <Image src={heroSectionData.image} alt="systemica trio" className="w-full" />
                    </div>
                </div>
            </section>

            <FacilityTabSections />

            <div className="mt-14 bg-[#f8f9fa] pt-6 md:mt-0 md:pt-0">
                <div className="mb-4 px-4 text-center">
                    <Heading text="Sie möchten Kooperationspartner:in werden?" size="text-2xl" mdSize="md:text-4xl" />
                    <p className="mx-auto max-w-2xl md:text-lg">Wir freuen uns auf Ihre Anfrage.</p>
                </div>

                <div className="w-full md:mx-auto md:w-fit">
                    <ContactForm btnText="Nachricht absenden" inputs={formInputGroups} />
                </div>
            </div>
        </div>
        </>
    );
};

export default Kooperationspartner;
