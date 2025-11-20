import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import MainSection from "@/components/custom/MainSection";
import { alternatingGridSection, homeShadedSection } from "./data";
import Heading from "@/components/custom/Heading";

import therapyDuoChairsImg from "@/public/images/photos/therapy-duo-chairs.png";
import MenuCTA from "@/components/header/menuCta";

const seoData = createSEO({
    title: "Systemische Psychotherapie - Ausbildung und Weiterbildung | Systemica",
    description:
        "Systemische Psychotherapie Ausbildung: Approbationsausbildung und Fachpsychotherapeutische Weiterbildung in Psychologischer Psychotherapie sowie Kinder- und Jugendlichentherapie.",
    canonical: `${seoConfig.siteUrl}/systemische-psychotherapie`,
    openGraph: {
        title: "Systemische Psychotherapie - Systemica Institut",
        description:
            "Weil Patient:innen ihre eigenen Expert:innen sind. Systemische Psychotherapie sieht Symptome als Lösungs- und Bewältigungsversuch im systemischen Kontext.",
        type: "website",
        url: `${seoConfig.siteUrl}/systemische-psychotherapie`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/systemische-psychotherapie#course`,
            name: "Systemische Psychotherapie Ausbildung",
            description: "Ausbildung in systemischer Psychotherapie mit systemisch-integrativem Fokus",
            provider: {
                "@type": "EducationalOrganization",
                name: "Systemica Institut",
            },
            courseMode: ["Blended", "In-person"],
            educationalCredentialAwarded: ["Psychologische Psychotherapie", "Kinder- und Jugendlichenpsychotherapie"],
            teaches: ["Systemisches Störungsverständnis", "Systemische Grundhaltungen", "Systemische Interventionen"],
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischePsychotherapie = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="bg-[#fff]">
                <MenuCTA />

            <section>
                {alternatingGridSection.map((section, index) => (
                    <div key={index} className={`py-4 md:py-8`}>
                        <div
                            className={`mx-auto max-w-6xl md:flex md:gap-5 ${
                                index % 2 === 0 ? "" : "md:flex-row-reverse"
                            }`}
                        >
                            <div className="mt-5 px-4 text-left md:mt-0 md:w-2/3 md:px-5">
                                <Heading
                                    text={section.title}
                                    size="text-2xl"
                                    mdSize={
                                        index === 0
                                            ? "text-3xl md:text-5xl md:leading-10 lg:text-7xl lg:leading-[5rem]"
                                            : "md:text-4xl md:leading-10 lg:leading-10"
                                    }
                                />

                                <p
                                    className={
                                        index === 0
                                            ? "font-bold text-[#363f4a] md:text-2xl md:leading-8"
                                            : "font-semibold md:text-xl md:leading-8"
                                    }
                                >
                                    {section.text}
                                </p>
                            </div>

                            <div className="mb-5 mt-8 max-w-fit md:my-auto">
                                <Image src={section.image} alt={`${section.title} photo`} className="md:max-w-lg" />
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            <section className="mx-auto mb-10 mt-10 max-w-5xl md:mb-20">
                <div className="mx-auto md:w-[50vw] lg:max-w-5xl">
                    <Image src={therapyDuoChairsImg} alt="therapy duo chairs" />
                </div>

                <div className="mx-auto px-4 text-center lg:max-w-3xl">
                    <Heading
                        text="Systemische Psychotherapie Grundhaltungen und Menschenbild"
                        size="text-2xl"
                        mdSize="md:text-4xl"
                    />

                    <p className="md:text-xl">
                        Systemisch arbeitende Therapeut:innen sehen sich selbst nicht als unabhängige Beobachter:in des
                        Klient:innensystems, sondern als prozessuale Begleiter:innen, die bereits über Fragen
                        intervenieren und alternative Konstruktionen anbieten. Sie handeln gegenüber
                        Systemmitglieder:innen oder gewählten Problem- und Lösungskonstruktionen neutral und autonom.
                        Rigide und stigmatisierende Krankheitsbegriffe werden abgelehnt, verflüssigt und
                        kontextualisiert. Klient:innen wird Selbstexpertenwissen und das Streben für sich selbst eine
                        gute Lösung zu finden zugesprochen. Durch den Einbezug relevanter Bezugspersonen können Systeme
                        zur positiven Veränderung angeregt werden.
                    </p>
                </div>
            </section>

            <div className="mb-2 mt-16 grid gap-2 bg-[#fff] md:mt-20 md:grid-cols-2 md:[&_.image-div]:mt-16 md:[&_.image-div]:max-w-xl [&_h2]:text-2xl md:[&_h2]:text-4xl md:[&_section]:pt-10">
                {homeShadedSection.map((section, index) => (
                    <MainSection
                        key={index}
                        section={section}
                        index={index}
                        hasCta={false}
                        customClasses="pt-8 md:mb-0"
                    />
                ))}
            </div>
            </div>
        </>
    );
};

export default SystemischePsychotherapie;
