
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import MainSection from "@/components/custom/MainSection";
import { blueBackgroundSectionCards, doorSection, formInputGroups, heroSection } from "./data";
import OpenDoorSection from "./OpenDoorSection";
import BlueBackgroundSection from "./BlueBackgroundSection";
import Heading from "@/components/custom/Heading";
import ContactForm from "@/components/custom/ContactForm";
import CustomCarousel from "@/components/custom/carousel";

const seoData = createSEO({
    title: "Philosophie und Werte - Systemica Institut",
    description:
        "Werte formen Menschen. Bei Systemica richten wir unser Handeln an Kernwerten aus: Offenheit, dialogorientierte Lehre, Diversität, Transparenz und Fairness.",
    canonical: `${seoConfig.siteUrl}/philosophie-und-werte`,
    openGraph: {
        title: "Philosophie und Werte - Systemica Institut",
        description:
            "Unsere Werte: Offenheit und Interesse, dialogorientierte Lehre, Diversität, Transparenz und Fairness als Kompass für unser Handeln.",
        type: "website",
        url: `${seoConfig.siteUrl}/philosophie-und-werte`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${seoConfig.siteUrl}/philosophie-und-werte#values`,
            name: "Systemica Institut Werte und Philosophie",
            description: "Kernwerte: Offenheit, dialogorientierte Lehre, Diversität, Transparenz und Fairness",
            parentOrganization: {
                "@type": "EducationalOrganization",
                name: "Systemica Institut",
            },
            coreValues: ["Offenheit und Interesse", "Dialogorientierte Lehre", "Diversität", "Transparenz", "Fairness"],
        },
    ],
});

export const metadata = seoData.metadata;

const PhilosophieUndWerte = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} hasCta={false} customClasses="py-10 md:py-16" />

            <div className="md:text-lg lg:text-xl lg:leading-8">
                <OpenDoorSection doorSection={doorSection} />

                <div id="werte">
                    <div className="bg-[#eff8f8] px-4 py-8 md:hidden md:pb-36 md:pt-20">
                        <CustomCarousel cards={blueBackgroundSectionCards} bg="bg-[#eff8f8]" cardsBg="bg-[#fff]" />
                    </div>

                    <div className="hidden md:block">
                        <BlueBackgroundSection cards={blueBackgroundSectionCards} />
                    </div>
                </div>
            </div>

            <div className="bg-[#f8f9fa] pt-10">
                <div className="mb-4 px-4 text-center">
                    <Heading text="Sie möchten mit uns Kontakt aufnehmen?" size="text-2xl" mdSize="md:text-4xl" />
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

export default PhilosophieUndWerte;
