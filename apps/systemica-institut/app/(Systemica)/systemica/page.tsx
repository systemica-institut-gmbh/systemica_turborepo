import { Metadata } from "next";
import { createMetadata } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import MainSection from "@/components/custom/MainSection";
import { heroSection, homeShadedSection } from "./data";

export const systemicaMetadata: Metadata = createMetadata({
    title: "Systemica Institut - Systemisch-integrative Aus-, Fort- und Weiterbildung",
    description:
        "Systemica ist ein Aus-, Fort- und Weiterbildungsinstitut mit systemisch-integrativem Fokus für Psychotherapeuten, mit Standorten in Ulm, Stuttgart und Karlsruhe.",
    canonical: `${seoConfig.siteUrl}/systemica`,
    openGraph: {
        title: "Systemica Institut - Systemisch-integrative Ausbildung",
        description:
            "Institutsbeschreibung, systemisches Erleben, Team, Kooperationspartner, Philosophie und Standorte des Systemica Instituts.",
        type: "website",
        url: `${seoConfig.siteUrl}/systemica`,
    },
});

const Systemica = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} index={0} hasCta={true} customClasses="mb-0 md:mb-2" />

            <div className="mb-2 mt-5 grid gap-2 bg-[#fff] md:mt-0 md:grid-cols-2 md:[&_.image-div]:mt-16 md:[&_.image-div]:h-full md:[&_.image-div]:max-w-3xl [&_section]:pt-12 md:[&_section]:pt-10">
                {homeShadedSection.map((section, index) => (
                    <MainSection
                        key={index}
                        section={section}
                        index={index}
                        hasCta={false}
                        customClasses="md:mb-0 py-t md:pt-0"
                    />
                ))}
            </div>
        </div>
    );
};

export default Systemica;
