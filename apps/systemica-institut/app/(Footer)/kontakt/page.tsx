
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import MainSection from "@/components/custom/MainSection";
import { heroSection } from "./data";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";

const seoData = createSEO({
    title: "Kontakt | Systemica Institut - Nehmen Sie mit uns Kontakt auf",
    description:
        "Kontaktieren Sie das Systemica Institut für Fragen zu Psychotherapie Ausbildung, Weiterbildung und Approbation. Kontaktformular und direkte Kontaktdaten.",
    canonical: `${seoConfig.siteUrl}/kontakt`,
    openGraph: {
        title: "Kontakt - Systemica Institut",
        description:
            "Haben Sie Fragen zur psychotherapeutischen Aus- und Weiterbildung? Kontaktieren Sie uns gerne über unser Kontaktformular oder direkt.",
        type: "website",
        url: `${seoConfig.siteUrl}/kontakt`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/shoes.png`,
                width: 800,
                height: 600,
                alt: "Kontakt Systemica Institut",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "@id": `${seoConfig.siteUrl}/kontakt#contactpage`,
            name: "Kontakt",
            description: "Kontaktmöglichkeiten für Systemica Institut",
            publisher: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            mainEntity: {
                "@type": "ContactPoint",
                telephone: "+49 731 718 862 42",
                email: "kontakt@systemica-institut.de",
                contactType: "customer service",
                areaServed: "DE",
                availableLanguage: "German",
            },
            keywords: [
                "Kontakt Systemica",
                "Psychotherapie Beratung",
                "Ausbildung Anfrage",
                "Systemica Kontaktformular",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Kontakt = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} hasCta={false} customClasses="py-10 md:pb-20" />

            <CustomFormAndCard
                heading="Sie möchten mit uns Kontakt aufnehmen?"
                text="Wir freuen uns auf Ihre Anfrage."
                sendBtnText="Nachricht absenden"
            />
        </div>
        </>
    );
};

export default Kontakt;
