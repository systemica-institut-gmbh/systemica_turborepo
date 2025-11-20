
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import MainSection from "@/components/custom/MainSection";
import { checkedText, formInputGroups, heroSection } from "./data";
import checkmarkIcon from "@/public/images/icons/checkmark.svg";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import { submissionEmailMap } from "@/utils/lib";

const seoData = createSEO({
    title: "Bewerbung Fachpsychotherapeut:in - Systemica Institut",
    description:
        "Ihre Bewerbung zur Fachpsychotherapeut:in ist ganzjährig möglich. Systemisch-integrative Weiterbildung mit fairer Vergütung und unterstützendem Team bei Systemica.",
    canonical: `${seoConfig.siteUrl}/bewerbung-fachpsychotherapeutin`,
    openGraph: {
        title: "Bewerbung Fachpsychotherapeut:in - Systemica Institut",
        description:
            "Ihre Bewerbung zur Fachpsychotherapeut:in ist ganzjährig möglich. Im Anschluss an die positive Prüfung Ihrer Unterlagen laden wir Sie in der Regel zeitnah zu einem Vorstellungsgespräch ein.",
        type: "website",
        url: `${seoConfig.siteUrl}/bewerbung-fachpsychotherapeutin`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/robot-open-door.png`,
                width: 800,
                height: 600,
                alt: "Bewerbung Fachpsychotherapie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}/bewerbung-fachpsychotherapeutin#webpage`,
            name: "Bewerbung Fachpsychotherapeut:in",
            description:
                "Ihre Bewerbung zur Fachpsychotherapeut:in ist ganzjährig möglich. Systemisch-integrative Weiterbildung mit fairer Vergütung und unterstützendem Team.",
            url: `${seoConfig.siteUrl}/bewerbung-fachpsychotherapeutin`,
            isPartOf: {
                "@type": "WebSite",
                "@id": `${seoConfig.siteUrl}#website`,
            },
            about: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            keywords: [
                "Bewerbung Fachpsychotherapie",
                "Systemische Therapie Weiterbildung",
                "Psychotherapeut Bewerbung",
                "Fachpsychotherapeut werden",
                "Systemica Bewerbung",
                "Faire Vergütung Weiterbildung",
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: seoConfig.siteUrl,
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Fachpsychotherapie",
                    item: `${seoConfig.siteUrl}/fachpsychotherapie`,
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Bewerbung Fachpsychotherapeut:in",
                    item: `${seoConfig.siteUrl}/bewerbung-fachpsychotherapeutin`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const BewerbungSystemica = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <div>
                <MainSection
                    section={heroSection}
                    wide={2}
                    index={0}
                    ctaType={4}
                    customClasses="[&_.image-div]:-mt-40 [&_.image-div]:translate-y-[30%] [&_.image-div]:-mt-48 [&_.image-div]:translate-y-[30%] mb-20 md:mb-36"
                />
            </div>

            {/* checked section */}
            <section className="py-5 pb-10 md:pb-20">
                <div className="mx-auto max-w-6xl p-4">
                    <div className="mt-5 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-y-20">
                        {checkedText.map((item, index) => (
                            <div key={index} className="grid gap-2 md:gap-3">
                                <Image src={checkmarkIcon} alt="checkmark icon" className="w-5 md:w-7" />

                                <h3 className="text-lg font-bold text-[#363f4a]">{item.title}</h3>

                                <p className="md:text-lg">{item.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* contact form */}
            <CustomFormAndCard
                inputs={formInputGroups}
                text="Für Ihre Bewerbung senden Sie uns bitte Ihren
              tabellarischen Lebenslauf und eine aktuelle
              Leistungsübersicht zu. Falls Sie Ihre
              Approbationsurkunde als Psychotherapeut:in bereits
              haben, senden Sie diese bitte ebenfalls mit."
                submissionEmail={submissionEmailMap.fachpsychotherapie}
            />
        </div>
        </>
    );
};

export default BewerbungSystemica;
