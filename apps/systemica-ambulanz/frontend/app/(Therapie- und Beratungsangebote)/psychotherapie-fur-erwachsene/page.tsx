import React from "react";
import Link from "next/link";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import { accordionData, gridSectionsData, heroSection } from "./data";
import MainSection from "@/components/custom/MainSection";
import { AccordionItem } from "@/components/custom/dataComponentMapper";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import PdfDownloadButton from "./PdfDownloadButton";

// SEO Metadata Generation
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Psychotherapie für Erwachsene | Systemische Therapie | Systemica Ambulanz";
    const description =
        "Ambulante systemische Psychotherapie für Erwachsene bei Systemica Ambulanz. Behandlung von Depression, Angst, Trauma, Burnout und weiteren psychischen Belastungen. Krankenkassen-finanziert in Ulm, Stuttgart und Karlsruhe.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-fur-erwachsene`;

    return {
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
            locale: "de_DE",
            siteName: seoConfig.siteName,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
        structuredData: [
            // Medical Business for Service Offerings
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business`,
                name: `${seoConfig.businessInfo.name} - Psychotherapie für Erwachsene`,
                description:
                    "Ambulante systemische Psychotherapie für Erwachsene zur Behandlung verschiedener psychischer Belastungen und Störungen",
                url: canonical,
                telephone: "0731 718 862 42",
                areaServed: [
                    {
                        "@type": "City",
                        name: "Ulm",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "City",
                        name: "Stuttgart",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "City",
                        name: "Karlsruhe",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                ],
                medicalSpecialty: [
                    "Adult Psychotherapy",
                    "Systemic Therapy",
                    "Depression Treatment",
                    "Anxiety Treatment",
                    "Trauma Therapy",
                    "Burnout Treatment",
                    "Addiction Therapy",
                    "Personality Disorders",
                ],
                paymentAccepted: [
                    "Gesetzliche Krankenversicherung",
                    "Private Krankenversicherung",
                    "Statutory Health Insurance",
                    "Private Health Insurance",
                ],
                isAcceptingNewPatients: true,
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie für Erwachsene Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Psychotherapie für Erwachsene",
                                description:
                                    "Ambulante psychotherapeutische Behandlung von Erwachsenen mit systemischer Therapie",
                                medicalSpecialty: "Adult Psychotherapy",
                                procedure: [
                                    "Probatorische Phase mit Diagnostik",
                                    "Einzelpsychotherapie",
                                    "Gruppensettings bei Bedarf",
                                    "Digitale Sitzungen als Ergänzung",
                                    "Mehrpersonensetting mit Bezugspersonen",
                                    "Standardisierte Testdiagnostik",
                                    "Regelmäßige Supervision",
                                ],
                                treatedCondition: [
                                    "Depression",
                                    "Angststörungen",
                                    "Burnout-Syndrom",
                                    "Traumafolgestörungen",
                                    "Zwangsstörungen",
                                    "Somatoforme Störungen",
                                    "Suchterkrankungen",
                                    "Persönlichkeitsstörungen",
                                    "Schlafstörungen",
                                    "Sexuelle Funktionsstörungen",
                                ],
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                description: "Kostenübernahme durch gesetzliche und private Krankenkassen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Psychotherapeutische Sprechstunde",
                                description:
                                    "Erste diagnostische und beratende Gespräche zur Klärung des therapeutischen Bedarfs",
                                medicalSpecialty: "Psychological Consultation",
                                procedure: [
                                    "Diagnostische Erstgespräche",
                                    "Anamnese-Erhebung",
                                    "Behandlungsempfehlungen",
                                    "Aufbau therapeutischer Beziehung",
                                ],
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                description: "Kostenübernahme durch Krankenkassen",
                            },
                        },
                    ],
                },
            },
            // Service schema
            {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": `${canonical}#service`,
                name: "Systemische Psychotherapie für Erwachsene",
                description:
                    "Professionelle ambulante Psychotherapie für Erwachsene mit systemisch-therapeutischem Ansatz",
                provider: {
                    "@type": "MedicalBusiness",
                    "@id": `${canonical}#medical-business`,
                },
                serviceType: "Healthcare",
                category: "Mental Health Services",
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Adult Psychotherapy Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Einzelpsychotherapie",
                                description: "Individuelle systemische Psychotherapie für Erwachsene",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Gruppenpsychotherapie",
                                description: "Therapeutische Gruppensitzungen als Ergänzung zur Einzeltherapie",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Digitale Psychotherapie",
                                description: "Online-Therapiesitzungen nach diagnostischer Phase",
                            },
                        },
                    ],
                },
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                availableChannel: [
                    {
                        "@type": "ServiceChannel",
                        name: "Telefon",
                        servicePhone: "0731 718 862 42",
                    },
                    {
                        "@type": "ServiceChannel",
                        name: "Online-Portal",
                        serviceUrl: `${seoConfig.siteUrl}/patientinnenportal`,
                    },
                ],
            },
            // WebPage schema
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
                about: [
                    {
                        "@type": "MedicalCondition",
                        name: "Depression",
                        description: "Behandlung von depressivem Erleben und Verhalten",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Angststörungen",
                        description: "Therapie von ängstlichem Erleben, Panik und Sorgen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Burnout-Syndrom",
                        description: "Behandlung von Erschöpfung und Belastungsreaktionen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Traumafolgestörungen",
                        description: "Traumatabewältigung und PTBS-Behandlung",
                    },
                    {
                        "@type": "Service",
                        name: "Systemische Therapie",
                        description: "Ressourcen- und lösungsorientierter therapeutischer Ansatz",
                    },
                ],
                mainEntity: {
                    "@type": "Service",
                    "@id": `${canonical}#service`,
                },
                specialty: [
                    "Adult Psychotherapy",
                    "Systemic Therapy",
                    "Depression Treatment",
                    "Anxiety Treatment",
                    "Trauma Therapy",
                ],
            },
            // BreadcrumbList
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
                        name: "Therapie- und Beratungsangebote",
                        item: `${seoConfig.siteUrl}/therapie-und-beratungsangebote`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: "Psychotherapie für Erwachsene",
                        item: canonical,
                    },
                ],
            },
            // FAQ Page based on accordionData
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Benötige ich eine Überweisung von einer ärztlichen Kolleg:in?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Nein. Sie benötigen keine Überweisung von einem Arzt oder einer Ärztin, um eine ambulante Psychotherapie beginnen zu können. Dies gilt für alle psychotherapeutischen Verfahren.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wozu dient die testdiagnostische Befragung zu Beginn und im Verlauf der psychotherapeutischen Behandlung?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die testdiagnostische Befragung ist ein wichtiger Bestandteil der Psychotherapie. Zu Beginn dient sie der Einschätzung Ihrer Problembereiche und Ressourcen und der Vorbereitung der Therapiesitzungen. Im weiteren Verlauf dient die Befragung der weiteren Behandlungsplanung sowie der Evaluation Ihrer therapeutischen Fortschritte.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie wird die Qualität Ihrer Behandlung sichergestellt?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Neben der kontinuierlich durchgeführten standardisierten Testdiagnostik werden unsere Therapeut:innen regelmäßig supervidiert und durch erfahrene Kolleg:innen beaufsichtigt. Zusätzlich haben wir ein Feedback-System implementiert, mit dem Sie während Ihrer Behandlung anonym Erfahrungen und Bedenken mit uns teilen können.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Übernehmen die Krankenkassen die Kosten einer notwendigen psychotherapeutischen Heilbehandlung?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja. In Deutschland übernehmen die gesetzlichen und privaten Krankenkassen die Kosten für notwendige psychotherapeutische Heilbehandlungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist eine psychotherapeutische Behandlung?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Psychotherapie ist eine besondere Form einer Arbeitsbeziehung, die mithilfe von psychologischen und psychotherapeutischen Verfahren psychische Symptome behandelt. Der Fokus liegt auf dem therapeutischen Gespräch, das Alternativen und neue Möglichkeitsräume schaffen soll.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie läuft eine Psychotherapie für Erwachsene ab?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Zu Beginn gibt es die probatorische Phase mit psychotherapeutischer Sprechstunde und probatorischen Sitzungen (5-7 Sitzungen). Nach beidseitiger Zustimmung wird ein Antrag auf Kostenübernahme bei der Krankenkasse gestellt. Die Dauer ist individuell, umfasst aber meist zwischen 12 und 48 weitere Sitzungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche psychischen Probleme können behandelt werden?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir behandeln unter anderem: Depression, Angststörungen, Burnout-Syndrom, Traumafolgestörungen, Zwangsstörungen, somatoforme Störungen, Suchterkrankungen (bei Abstinenzwunsch), Schlafstörungen, sexuelle Funktionsstörungen und Persönlichkeitsstörungen.",
                        },
                    },
                ],
            },
            // Professional Service
            {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "@id": `${canonical}#professional-service`,
                name: "Systemica Ambulanz - Psychotherapie für Erwachsene",
                description: "Professionelle ambulante systemische Psychotherapie für Erwachsene",
                url: canonical,
                telephone: "0731 718 862 42",
                priceRange: "€€",
                serviceType: "Mental Health Services",
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Adult Psychotherapy Services",
                    itemListElement: [
                        "Einzelpsychotherapie",
                        "Gruppentherapie",
                        "Digitale Therapiesitzungen",
                        "Mehrpersonensetting",
                        "Psychotherapeutische Sprechstunde",
                        "Probatorische Sitzungen",
                    ],
                },
            },
            // Organization
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${seoConfig.siteUrl}#medical-organization`,
                name: seoConfig.businessInfo.name,
                description: "Systemisch fundierte Psychotherapie und Beratung in Baden-Württemberg",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                medicalSpecialty: ["Adult Psychotherapy", "Systemic Therapy", "Mental Health Treatment"],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Erwachsene",
                    "Systemische Psychotherapie",
                    "Psychotherapie Ulm",
                    "Psychotherapie Stuttgart",
                    "Psychotherapie Karlsruhe",
                    "Depression Therapie",
                    "Angsttherapie",
                    "Burnout Behandlung",
                    "Traumatherapie",
                    "Zwangstherapie",
                    "Ambulante Psychotherapie",
                    "Psychotherapeut Ulm",
                    "Psychotherapeut Stuttgart",
                    "Psychotherapeut Karlsruhe",
                    "Systemica Ambulanz",
                    "Psychische Gesundheit",
                    "Krankenkasse Psychotherapie",
                    "Baden-Württemberg",
                    "Einzeltherapie",
                    "Gruppentherapie",
                    "Digitale Psychotherapie",
                    "Suchttherapie",
                    "Persönlichkeitsstörung",
                    "Schlafstörungen",
                    "Somatoforme Störungen",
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
                name: "geo.region",
                content: "DE-BW",
            },
            {
                name: "geo.placename",
                content: "Ulm, Stuttgart, Karlsruhe",
            },
            {
                property: "article:section",
                content: "Therapie- und Beratungsangebote",
            },
            {
                property: "article:tag",
                content: [
                    "Psychotherapie",
                    "Systemische Therapie",
                    "Erwachsenentherapie",
                    "Depression",
                    "Angst",
                    "Trauma",
                    "Burnout",
                ].join(", "),
            },
            {
                name: "format-detection",
                content: "telephone=yes",
            },
            {
                property: "business:contact_data:telephone",
                content: "0731 718 862 42",
            },
            {
                property: "business:contact_data:region",
                content: "Baden-Württemberg",
            },
            {
                property: "business:contact_data:country_name",
                content: "Deutschland",
            },
            {
                name: "theme-color",
                content: "#005859",
            },
            {
                name: "msapplication-TileColor",
                content: "#005859",
            },
        ],
        alternates: {
            canonical: canonical,
        },
    };
});

const PsychotherapieFurErwachsene = () => {
    return (
        <div className="mb-10 bg-[#fff] md:mb-0">
            <MainSection section={heroSection} wide={2} index={0} customClass="mb-20 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <section className="mx-auto max-w-6xl p-4">
                <div className="-mt-10 mb-10 grid gap-10 md:grid-cols-5 md:gap-14">
                    {/* dokumente */}
                    <div className="col-span-3 -mt-10 md:col-start-1 md:-mt-20">
                        <h2 className="mb-6 text-2xl font-bold text-[#363f4a] md:text-3xl">Dokumente</h2>
                        <PdfDownloadButton />
                    </div>

                    <div className="col-span-3 grid gap-5 md:col-start-1">
                        <h2 className="mb-2 text-2xl font-bold text-[#363f4a] md:text-3xl">Häufig gestellte Fragen</h2>
                        {accordionData.map((accordion, index) => (
                            <AccordionItem key={index} accordion={accordion} />
                        ))}
                    </div>

                    {/* contact - visible only on desktop */}
                    <div className="col-span-3 hidden gap-2 rounded-xl bg-[#f8f9fa] p-4 md:col-start-1 md:mb-20 md:grid">
                        <h2 className="text-lg font-bold text-[#363f4a]">Wurden nicht alle Fragen beantwortet?</h2>
                        <span className="text-[#363f4a]">
                            Schreiben Sie uns gerne eine{" "}
                            <Link href={"mailto:kontakt@systemica-ambulanz.de"} className="font-[500] text-[#1e9091]">
                                E-Mail
                            </Link>{" "}
                            oder rufen Sie an unter
                            <Link href={"tel:0731 7188 6242"} className="font-[500] text-[#1e9091]">
                                {" "}
                                0731 7188 6242
                            </Link>
                            .
                        </span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PsychotherapieFurErwachsene;
