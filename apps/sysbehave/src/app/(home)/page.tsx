import HeroSection from "../../components/heroSection";
import { Metadata } from "next";
import { SEO_CONSTANTS } from "../../constants/seo";

export const metadata: Metadata = {
    // Page-specific metadata
    title: "sysbehave - Privatpraxis für Psychotherapie, Beratung & Coaching",
    description:
        "Sysbehave ist ein innovatives psychotherapeutisches Programm, das Unterstützung und Techniken zur Verbesserung Ihrer psychischen Gesundheit bietet. Erfahren Sie heute mehr!",
    keywords: "sysbehave, psychotherapeutischen",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "website",
        title: "sysbehave - Privatpraxis für Psychotherapie, Beratung & Coaching",
        description:
            "Sysbehave ist ein innovatives psychotherapeutisches Programm, das Unterstützung und Techniken zur Verbesserung Ihrer psychischen Gesundheit bietet. Erfahren Sie heute mehr!",
        url: SEO_CONSTANTS.siteUrl,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/home.png",
                width: 306,
                height: 306,
                alt: "sysbehave home graphic",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "sysbehave - Privatpraxis für Psychotherapie, Beratung & Coaching",
        description:
            "Sysbehave ist ein innovatives psychotherapeutisches Programm, das Unterstützung und Techniken zur Verbesserung Ihrer psychischen Gesundheit bietet. Erfahren Sie heute mehr!",
        images: ["/home.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: SEO_CONSTANTS.siteUrl,
        languages: {
            [SEO_CONSTANTS.language]: SEO_CONSTANTS.siteUrl,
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
        google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE || "your-google-verification-code-here",
    },

    category: "Psychotherapie",
    classification: "Health & Wellness",

    // Additional meta tags from reference
    other: {
        "application/ld+json": JSON.stringify(
            SEO_CONSTANTS.getStructuredData({
                businessName: "sysbehave - Privatpraxis für Psychotherapie, Beratung & Coaching",
                businessDescription:
                    "Sysbehave ist ein innovatives psychotherapeutisches Programm, das Unterstützung und Techniken zur Verbesserung Ihrer psychischen Gesundheit bietet. Erfahren Sie heute mehr!",
                pageTitle: "sysbehave - Privatpraxis für Psychotherapie, Beratung & Coaching",
                pageUrl: "https://sysbehave.de/",
                heroImage: "/home.png",
                publishedDate: "2023-02-11T07:17:02+01:00",
                modifiedDate: "2023-04-27T23:47:39+02:00",
            })
        ),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function Home() {
    return (
        <HeroSection
            imageSrc="/home.png"
            imageAlt="sysbehave home graphic"
            heading="sysbehave – Privatpraxis für Psychotherapie, Beratung & Coaching"
        >
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <p className="text-left text-lg leading-[24px]">
                    <a href="/psychotherapie" className="text-primary underline">
                        Psychotherapie
                    </a>{" "}
                    bedeutet für mich den Gewinn an individueller Freiheit und die Wiederentdeckung von Ressourcen.
                    Gemeinsam werden wir uns lösungsorientiert auf die Suche nach neuen Möglichkeitsräumen begeben.
                </p>

                <p className="text-left text-lg leading-[24px]">
                    Meine Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                    prozessuale Begleitung beim Erschließen neuer Fühl-, Denk- und Verhaltensmuster.
                </p>

                <p className="text-left text-lg leading-[24px]">
                    Hierzu bediene ich mich verschiedener Methoden, die sowohl durch die Systemische Therapie als auch
                    durch die kognitive Verhaltenstherapie motiviert sind.
                </p>

                <p className="text-left text-lg leading-[24px]">
                    In meiner psychotherapeutischen Praxis biete ich Ihnen eine professionelle und
                    bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen an. Im
                    Vordergrund steht dabei eine vertrauensvolle Beziehung. Ich lege sehr viel Wert darauf Ihnen und
                    Ihren Schwierigkeiten angemessen Zeit zu geben.
                </p>
            </div>
        </HeroSection>
    );
}
