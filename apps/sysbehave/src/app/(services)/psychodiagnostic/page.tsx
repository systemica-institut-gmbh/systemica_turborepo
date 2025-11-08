import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import { Paragraph, StyledLink } from "@/components";
import { getEnvConfig } from "@/utils/envConfig";

const { googleVerificationCode } = getEnvConfig();

export const metadata: Metadata = {
    // Page-specific metadata
    title: "Psychodiagnostik-Symptom-Screening - sysbehave",
    description:
        "Sysbehave ist ein psychodiagnostik-symptom-screening Tool, das Ihnen hilft, Ihre psychische Gesundheit zu verstehen. Erhalten Sie schnell und genau die Antworten",
    keywords: "psychodiagnostik,psychodiagnostik-symptom-screening,Psychotherapie Ulm",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "Psychodiagnostik-Symptom-Screening - sysbehave",
        description:
            "Sysbehave ist ein psychodiagnostik-symptom-screening Tool, das Ihnen hilft, Ihre psychische Gesundheit zu verstehen. Erhalten Sie schnell und genau die Antworten",
        url: `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/psychodiagnostic.png",
                width: 306,
                height: 306,
                alt: "psychodiagnostik-symptom-screening",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Psychodiagnostik-Symptom-Screening - sysbehave",
        description:
            "Sysbehave ist ein psychodiagnostik-symptom-screening Tool, das Ihnen hilft, Ihre psychische Gesundheit zu verstehen. Erhalten Sie schnell und genau die Antworten",
        images: ["/psychodiagnostic.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/`,
        },
    },

    authors: [{ name: SEO_CONSTANTS.siteName }],
    creator: SEO_CONSTANTS.siteName,
    publisher: SEO_CONSTANTS.siteName,

    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },

    metadataBase: new URL(SEO_CONSTANTS.siteUrl),

    verification: {
        google: googleVerificationCode,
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
                        inLanguage: "en-US",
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
                    inLanguage: "en-US",
                },
                {
                    "@type": "ImageObject",
                    "@id": "/psychodiagnostic.png",
                    url: "/psychodiagnostic.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/`,
                                name: "psychodiagnostik-symptom-screening",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/`,
                    name: "Psychodiagnostik-Symptom-Screening - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/psychodiagnostic.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "Psychodiagnostik-Symptom-Screening - sysbehave",
                    keywords: "psychodiagnostik,psychodiagnostik-symptom-screening,Psychotherapie Ulm",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Sysbehave ist ein psychodiagnostik-symptom-screening Tool, das Ihnen hilft, Ihre psychische Gesundheit zu verstehen. Erhalten Sie schnell und genau die Antworten",
                    name: "Psychodiagnostik-Symptom-Screening - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/#webpage` },
                    image: { "@id": "/psychodiagnostic.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/psychodiagnostik-symptom-screening/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function PsychodiagnosticPage() {
    return (
        <HeroSection
            imageSrc="/services/psychodiagnostic.png"
            imageAlt="psychodiagnostik-Symptom-Screening"
            heading="Psychodiagnostik-Symptom-Screening"
        >
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <Paragraph>
                    Die Prävention psychischer Erkrankungen und Schwierigkeiten ist mir ein großes Anliegen. Häufig
                    zeichnet sich herausforderndes psychisches Erleben und Verhalten bereits über Jahre ab, bevor eine
                    Psychotherapie erwägt, wird. Durch die frühe Diagnostik ergibt sich jedoch eine gute Möglichkeit
                    eine Verschlimmerung oder Chronifizierung abzufangen und zu verhindern. Häufig lassen sich
                    psychische Probleme dabei innerhalb von wenigen Sitzungen behandeln.
                </Paragraph>
                <Paragraph>
                    Im Psychodiagnostik-Symptom-Screening werden standardisiert verschiedene Symptombereiche abgefragt,
                    eine soziale Netzwerkdiagnostik sowie eine Ressourcenanalyse durchgeführt. Im individuellen
                    persönlichen Gespräch eruiere ich mit Ihnen aktuelle Herausforderungen und Probleme. Nach der
                    Synthese aller Informationen machen wir ein gemeinsames Abschlussgespräch, in dem ich Ihnen
                    verschiedene Handlungsmöglichkeiten und Vorschläge mache.
                </Paragraph>
                <Paragraph>
                    Bitte nehmen Sie zur Kenntnis, dass ich gegenwärtig gesetzlich krankenversicherte Patient:innen
                    nicht behandeln kann.
                </Paragraph>
                <StyledLink href="/therapie-und-beratungsangebote" className="font-medium hover:underline">
                    Zurück
                </StyledLink>
            </div>
        </HeroSection>
    );
}
