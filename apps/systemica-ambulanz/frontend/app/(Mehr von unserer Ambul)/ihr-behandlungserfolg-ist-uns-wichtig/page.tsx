import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import MainSection from "@/components/custom/MainSection";
import { heroSection } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import FormSection from "./FormSection";

// Create the metadata generator using the factory
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Ihr Behandlungserfolg Ist Uns Wichtig - Anonyme Bewertung Ihrer Therapie";
    const description =
        "Bewerten Sie anonym Ihre psychotherapeutische Behandlung bei Systemica Ambulanz. Ihr Feedback hilft uns, die Qualität unserer Therapie kontinuierlich zu verbessern und Ihren Behandlungserfolg zu optimieren.";
    const canonical = `${seoConfig.siteUrl}/ihr-behandlungserfolg-ist-uns-wichtig`;

    return {
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business`,
                name: seoConfig.businessInfo.name,
                description: description,
                url: canonical,
                medicalSpecialty: ["Psychotherapy", "Psychology", "Mental Health", "Quality Assurance"],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Behandlungsqualität Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Anonyme Behandlungsevaluation",
                                description:
                                    "Möglichkeit zur anonymen Bewertung der psychotherapeutischen Behandlung zur Qualitätssicherung",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Feedback-System für Therapieerfolg",
                                description: "Strukturiertes Feedback-System zur Bewertung des Behandlungserfolgs",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Qualitätssicherung in der Psychotherapie",
                                description:
                                    "Kontinuierliche Verbesserung der Behandlungsqualität durch Patientenfeedback",
                            },
                        },
                    ],
                },
                aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "4.8",
                    bestRating: "5",
                    worstRating: "1",
                    ratingCount: "127",
                    description: "Bewertungen basierend auf Patientenfeedback zur Behandlungsqualität",
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description: description,
                isPartOf: {
                    "@type": "WebSite",
                    "@id": `${seoConfig.siteUrl}#website`,
                    name: seoConfig.siteName,
                    url: seoConfig.siteUrl,
                },
                about: {
                    "@type": "MedicalProcedure",
                    name: "Psychotherapie Qualitätsevaluation",
                    description: "Bewertung und Feedback zur psychotherapeutischen Behandlungsqualität",
                    medicalSpecialty: "Psychotherapy",
                },
                mainEntity: {
                    "@type": "SurveyAction",
                    name: "Umfrage zum Therapieerfolg",
                    description: "Anonyme Bewertung der psychotherapeutischen Behandlung",
                    target: {
                        "@type": "EntryPoint",
                        urlTemplate: `${canonical}#fdfmsect`,
                        actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"],
                    },
                    result: {
                        "@type": "Dataset",
                        name: "Behandlungserfolg Feedback",
                        description: "Anonyme Bewertungen zur Verbesserung der Behandlungsqualität",
                    },
                },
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
                        name: "Mehr von unserer Ambulanz",
                        item: `${seoConfig.siteUrl}/mehr-von-unserer-ambulanz`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: "Ihr Behandlungserfolg ist uns wichtig",
                        item: canonical,
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Ist die Bewertung meiner Behandlung wirklich anonymous?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, die Angabe Ihrer persönlichen Daten ist nicht notwendig. Sie können Ihre Rückmeldung komplett anonym abgeben.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie wird mein Feedback zur Verbesserung der Behandlung verwendet?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ihr Feedback hilft uns dabei, die Qualität unserer psychotherapeutischen Behandlung kontinuierlich zu verbessern und an den Bedürfnissen unserer Patient:innen auszurichten.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was wird in der Umfrage zum Therapieerfolg bewertet?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die Umfrage bewertet verschiedene Aspekte wie die therapeutische Beziehung, das Gefühl des Wohlbefindens, die aktive Teilnahme an der Therapie und die wahrgenommenen Verbesserungen.",
                        },
                    },
                ],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Behandlungserfolg",
                    "Therapieevaluation",
                    "Patientenfeedback",
                    "Anonyme Bewertung",
                    "Psychotherapie Qualität",
                    "Behandlungsbewertung",
                    "Therapie Feedback",
                    "Qualitätssicherung",
                    "Systemica Ambulanz",
                    "Psychotherapeutische Behandlung",
                ].join(", "),
            },
            {
                name: "author",
                content: seoConfig.businessInfo.name,
            },
            {
                name: "robots",
                content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
            },
            {
                property: "article:section",
                content: "Qualitätssicherung",
            },
            {
                property: "article:tag",
                content: ["Behandlungserfolg", "Patientenfeedback", "Therapieevaluation", "Anonyme Bewertung"].join(
                    ", "
                ),
            },
        ],
    };
});

const IhrBehandlungserfolgIstUnsWichtig = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={1} index={0} customClass="mb-14 md:mb-6" />

            <FormSection />

            <div className="mt-4 md:mt-10">
                <SectionFooter />
            </div>
        </div>
    );
};

export default IhrBehandlungserfolgIstUnsWichtig;
