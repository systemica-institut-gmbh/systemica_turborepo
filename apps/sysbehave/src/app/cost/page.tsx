import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import PricingTable from "@/components/pricingTable";
import { SEO_CONSTANTS } from "@/constants/seo";

export const metadata: Metadata = {
    // Page-specific metadata
    title: "Psychotherapie Kosten - sysbehave",
    description: "Die Kosten entsprechen der Gebührenordnung für Psychotherapeuten (GOP).",
    keywords: "kosten",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "Psychotherapie Kosten - sysbehave",
        description: "Die Kosten entsprechen der Gebührenordnung für Psychotherapeuten (GOP).",
        url: `${SEO_CONSTANTS.siteUrl}/kosten/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/cost.png",
                width: 306,
                height: 306,
                alt: "kosten",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Psychotherapie Kosten - sysbehave",
        description: "Die Kosten entsprechen der Gebührenordnung für Psychotherapeuten (GOP).",
        images: ["/cost.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/kosten/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/kosten/`,
        },
    },

    authors: [{ name: SEO_CONSTANTS.author.name }],
    creator: SEO_CONSTANTS.author.name,
    publisher: SEO_CONSTANTS.siteName,

    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },

    metadataBase: new URL(SEO_CONSTANTS.siteUrl),

    verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE || "your-google-verification-code-here",
    },

    category: "Psychotherapie",
    classification: "Health & Wellness",

    // Additional meta tags from reference
    other: {
        "application/ld+json": JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "Place",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#place`,
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Ulm",
                        addressLocality: "Ulm",
                        addressRegion: "Ulm",
                        postalCode: "Ulm",
                        addressCountry: "Germany",
                    },
                },
                {
                    "@type": ["LocalBusiness", "Organization"],
                    "@id": `${SEO_CONSTANTS.siteUrl}/#organization`,
                    name: "sysbehave",
                    url: SEO_CONSTANTS.siteUrl,
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Ulm",
                        addressLocality: "Ulm",
                        addressRegion: "Ulm",
                        postalCode: "Ulm",
                        addressCountry: "Germany",
                    },
                    logo: {
                        "@type": "ImageObject",
                        "@id": `${SEO_CONSTANTS.siteUrl}/#logo`,
                        url: `${SEO_CONSTANTS.siteUrl}/logo.png`,
                        contentUrl: `${SEO_CONSTANTS.siteUrl}/logo.png`,
                        caption: "sysbehave",
                        inLanguage: SEO_CONSTANTS.language,
                        width: "148",
                        height: "56",
                    },
                    priceRange: "$$",
                    openingHours: ["Monday,Tuesday,Wednesday,Thursday,Friday,Saturday 09:00-17:00"],
                    location: { "@id": `${SEO_CONSTANTS.siteUrl}/#place` },
                    image: { "@id": `${SEO_CONSTANTS.siteUrl}/#logo` },
                    telephone: "00000",
                },
                {
                    "@type": "WebSite",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#website`,
                    url: SEO_CONSTANTS.siteUrl,
                    name: "sysbehave",
                    alternateName: "sysbehave",
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    inLanguage: SEO_CONSTANTS.language,
                },
                {
                    "@type": "ImageObject",
                    "@id": "/cost.png",
                    url: "/cost.png",
                    width: "306",
                    height: "306",
                    inLanguage: SEO_CONSTANTS.language,
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/kosten/#breadcrumb`,
                    itemListElement: [
                        {
                            "@type": "ListItem",
                            position: "1",
                            item: {
                                "@id": SEO_CONSTANTS.siteUrl,
                                name: "Home",
                            },
                        },
                        {
                            "@type": "ListItem",
                            position: "2",
                            item: {
                                "@id": `${SEO_CONSTANTS.siteUrl}/kosten/`,
                                name: "kosten",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/kosten/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/kosten/`,
                    name: "Psychotherapie Kosten - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/cost.png",
                    },
                    inLanguage: SEO_CONSTANTS.language,
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/kosten/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/kosten/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "Psychotherapie Kosten - sysbehave",
                    keywords: "kosten",
                    datePublished: "2023-02-11T10:19:40+01:00",
                    dateModified: "2023-11-29T11:18:08+01:00",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description: "Die Kosten entsprechen der Gebührenordnung für Psychotherapeuten (GOP).",
                    name: "Psychotherapie Kosten - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/kosten/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/kosten/#webpage` },
                    image: { "@id": "/cost.png" },
                    inLanguage: SEO_CONSTANTS.language,
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/kosten/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

const items = [
    {
        code: "1",
        description: "Beratung (Telefon/Mail)",
        unit: "1",
        value: "4.66",
        multiplier: "2.3",
        fee: "10.72€",
    },
    {
        code: "3",
        description: "Beratung (Telefon/Mail, über 10 min)",
        unit: "1",
        value: "8.74",
        multiplier: "2.3",
        fee: "20.10€",
    },
    {
        code: "4",
        description: "Fremdanamnese oder Unterweisung von Angehörigen",
        unit: "1",
        value: "12.82",
        multiplier: "2.3",
        fee: "29.49€",
    },
    {
        code: "5",
        description: "Symptombezogene Untersuchung",
        unit: "1",
        value: "4.66",
        multiplier: "2.3",
        fee: "10.72€",
    },
    {
        code: "15",
        description: "Einleitung und Koordination flankierender Maßnahmen",
        unit: "1",
        value: "17.49",
        multiplier: "2.3",
        fee: "40.23€",
    },
    {
        code: "60",
        description: "Konsiliarische Erörterung",
        unit: "1",
        value: "12.59",
        multiplier: "2.3",
        fee: "28.96€",
    },
    {
        code: "75",
        description: "Ausführlicher Bericht",
        unit: "1",
        value: "17.43",
        multiplier: "2.3",
        fee: "40.09€",
    },
    {
        code: "85",
        description: "Therapieantrag für die Krankenkasse/ Beihilfe",
        unit: "je angefangene Stunde Arbeitszeit",
        value: "29.14",
        multiplier: "2.3",
        fee: "67.02€",
    },
    {
        code: "95",
        description: "Schreibgebühr",
        unit: "je DIN A4 – Seite",
        value: "3.50",
        multiplier: "1x",
        fee: "3.50€",
    },
    {
        code: "801",
        description: "Psychopathologischer Befund",
        unit: "1",
        value: "14.97",
        multiplier: "2.3",
        fee: "33.51€",
    },
    {
        code: "860",
        description: "Erhebung der biographischen Anamnese – einmalig zu Beginn der Therapie",
        unit: "einmalig zu Beginn der Therapie",
        value: "53.62",
        multiplier: "2.3",
        fee: "123.33€",
    },
    {
        code: "857",
        description: "Psychodiagnostik",
        unit: "1",
        value: "6.76",
        multiplier: "1.8",
        fee: "12.17€",
    },
    {
        code: "870",
        description: "Psychotherapeutische Einzelsitzung",
        unit: "1",
        value: "43.72",
        multiplier: "2.3",
        fee: "100.56€",
    },
    {
        code: "-",
        description: "Paartherapie",
        unit: "1",
        value: "",
        multiplier: "",
        fee: "180.00€",
    },
    {
        code: "-",
        description: "Coaching",
        unit: "1",
        value: "",
        multiplier: "",
        fee: "180.00€",
    },
];

export default function CostPage() {
    return (
        <>
            <HeroSection imageSrc="/cost.png" imageAlt="kosten" heading="Kosten">
                <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                    <p className="text-left text-lg leading-[24px]">
                        Die Kosten entsprechen der Gebührenordnung für{" "}
                        <a href="/" className="text-primary underline">
                            Psychotherapeuten
                        </a>{" "}
                        (GOP).
                    </p>

                    <div className="space-y-8">
                        <p className="text-left text-lg font-semibold leading-[24px]">
                            Private Krankenkassen und Beihilfe
                        </p>
                        <p className="text-left text-lg leading-[24px]">
                            Grundsätzlich besteht die Möglichkeit, dass Private Krankenkassen sowie die Beihilfe die
                            Kosten einer psychotherapeutischen Behandlung übernehmen. Bitte erfragen Sie hierzu vorab
                            bei Ihrem Kostenträger die Konditionen für eine ambulant durchgeführte Psychotherapie.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <p className="text-left text-lg font-semibold leading-[24px]">Selbstzahler:innen</p>
                        <p className="text-left text-lg leading-[24px]">
                            Selbstverständlich besteht die Möglichkeit, dass Sie die Kosten einer Therapie oder einer
                            psychologischen Beratung und Unterstützung selbst bezahlen. Häufig äußern Klient:innen den
                            Vorteil, dass dadurch keine psychischen Diagnosen bekannt werden. Die resultierenden Kosten
                            können Sie zusätzlich in der Regel im Rahmen Ihrer Steuerklärung steuermindernd anbringen.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <p className="text-left text-lg font-semibold leading-[24px]">
                            Gesetzlich krankenversicherte Patient:innen
                        </p>
                        <p className="text-left text-lg leading-[24px]">
                            Leider kann ich gesetzlich krankenversicherte Patient:innen derzeit aufgrund eines fehlenden
                            Kassensitzes nicht psychotherapeutisch behandeln.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <p className="text-left text-lg font-semibold leading-[24px]">
                            Auszug der wichtigsten Gebührenziffern gemäß Gebührenordnung für Psychotherapeuten (GOP)
                        </p>
                        <p className="text-left text-lg leading-[24px]">
                            Die psychotherapeutische Behandlung bemisst sich in der Regel am 2,3-fachen Satz. Er kann
                            bis zum 3,5-fachen Satz gesteigert werden, sofern die Erbringung psychotherapeutischer
                            Leistungen besonders schwierig ist, außergewöhnlich lange dauert oder andere Umstände
                            vorherrschen, die die Ausführung psychotherapeutischer Leistungen erschweren.
                        </p>
                    </div>
                    <div className="space-y-8">
                        <p className="text-left text-lg font-semibold leading-[24px]">Kostenüberblick</p>
                        <p className="text-left text-lg leading-[24px]">
                            Die folgende Tabelle gibt einen Überblick über mögliche Kosten.
                        </p>
                    </div>
                </div>
            </HeroSection>
            <div className="mx-auto mt-[-50px] max-w-[790px] pb-32">
                <PricingTable items={items} />
            </div>
        </>
    );
}
