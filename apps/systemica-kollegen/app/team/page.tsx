import React from "react";
import { Metadata } from "next";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { BackgroundBox } from "@/components/BackgroundBox";

const title = "Ambulance & Team - Systemica Kollegen";
const description =
    "Das ambulante Fachteam der Systemica Kollegen. Die ambulante Praxis des ISFT-Instituts bietet umfassende psychotherapeutische Unterstützung.";
const canonical = `${seoConfig.siteUrl}/team`;

const seoData = createSEO({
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
        site: seoConfig.twitter.site,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${canonical}#webpage`,
            url: canonical,
            name: title,
            description: description,
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                { "@type": "ListItem", position: 2, name: "Team", item: canonical },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

export default function TeamPage() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="min-h-screen bg-white -mx-[calc((100vw-100%)/2)] px-[calc((100vw-100%)/2)]">
                {/* Main Title */}
                <div className="text-center pt-12 pb-16 md:pt-16 md:pb-20">
                    <h1 className="font-[family-name:var(--font-playfair)] text-[54px] leading-[65px] text-[hsl(var(--dark-teal))]">
                        Ambulance & Team
                    </h1>
                </div>

                {/* Content Container */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 space-y-8 pb-20">
                    {/* First Section - Who is this, anyway? */}
                    <div className="bg-[hsl(var(--sage-green))] p-8 md:p-12 lg:p-16">
                        <p className="text-subtitle text-[hsl(var(--orange-accent))] mb-6">
                            Wer sind wir eigentlich?
                        </p>

                        <div className="space-y-4">
                            <h2 className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px] text-[hsl(var(--dark-teal))]">
                                Systemica & Kolleg:innen
                            </h2>
                        </div>

                        <p className="text-body text-secondary-text mt-8 leading-relaxed">
                            Uns verbindet die Liebe zur Psychotherapie sowohl in der Praxis als auch der Lehre. Wir sind ein Team von Psychotherapeut:innen, das Menschen auf ihrem Weg zu mehr Klarheit, Handlungsfähigkeit und innerer Verbundenheit begleitet. Unsere Arbeit ist fachlich fundiert und zugleich menschlich und zugewandt. Wir begegnen Ihnen mit Respekt, Transparenz und echter Neugier. Therapie verstehen wir als gemeinsame Arbeit auf Augenhöhe. Wir achten auf das Tempo, das zu Ihnen passt, und treffen Entscheidungen nachvollziehbar und gemeinsam. Wir berücksichtigen stets den ganzen Menschen: Gedanken, Gefühle, Körperempfinden, Verhalten und Beziehungen.
                        </p>
                        <p className="text-body text-secondary-text mt-4 leading-relaxed">
                            Bei uns bekommen Sie Psychotherapeut:innen, die methodenintegrativ arbeiten, mit dem obersten Ziel: Ihrem Heilerfolg.
                        </p>
                    </div>

                    {/* Second Section - Work Together */}
                    <div className="bg-[hsl(var(--sage-green))] p-8 md:p-12 lg:p-16">
                        <p className="text-subtitle text-[hsl(var(--orange-accent))] mb-6">
                            Gemeinsam Psychotherapie gestalten
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px] text-[hsl(var(--dark-teal))] mb-8">
                            Unser Einsatz für Ihren Heilerfolg
                        </h2>

                        <p className="text-body text-secondary-text leading-relaxed">
                            Bei uns erleben Sie eine Symbiose aus wissenschaftlich und evidenzbasierter Psychotherapie in Verbindung mit methodenintegrativem therapeutischem Handeln. Wir arbeiten eng mit dem Systemica Institut, einer Aus-, Fort- und Weiterbildungsstätte für systemisch-integrative Psychotherapie, zusammen. So sind wir alle als Ambulanzleitung am Systemica Institut tätig und verbinden dabei Praxis mit Theorie. Das ist unsere Garantie für beste Fachlichkeit.
                        </p>
                    </div>
                </div>

                {/* Team Members Grid */}
                <div className="bg-white -mx-[calc((100vw-100%)/2)] px-[calc((100vw-100%)/2)] py-16 md:py-20">
                    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Dr. Carmen Beilfuß */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Dr. Carmen Beilfuß
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        Psychologische Psychotherapeutin
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Ambulanzleitung
                                    </p>
                                </div>
                            </div>

                            {/* Dipl.-Psych. Eva Fuchs */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Dipl.-Psych. Eva Fuchs
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        Psychologische Psychotherapeutin
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinische Psychologin
                                    </p>
                                </div>
                            </div>

                            {/* Orange Accent Card 1 */}
                            <div className="bg-[hsl(var(--orange-accent))] p-6 md:p-8 flex items-center justify-center">
                                <h3 className="font-[family-name:var(--font-playfair)] text-[24px] leading-[30px] text-white text-center">
                                    Mit Offenheit, Empathie und Vertrauen stehen wir Ihnen als Psychotherapeut:innen zur Seite
                                </h3>
                            </div>

                            {/* M.Sc. Rehabilitation Psychology Christiane Herrmann */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Christiane Herrmann
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        M.Sc. Rehabilitationspsychologie
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinische Psychologin
                                    </p>
                                </div>
                            </div>

                            {/* M.Sc. Rehabilitation Psych. Sebastian Turski */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Sebastian Turski
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        M.Sc. Rehabilitationspsychologie
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinischer Psychologe
                                    </p>
                                </div>
                            </div>

                            {/* M.Sc. Rehabilitation Psych. Stephanie Berg */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Stephanie Berg
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        M.Sc. Rehabilitationspsychologie
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinische Psychologin
                                    </p>
                                </div>
                            </div>

                            {/* M.Sc. Psych. Franziska Klein */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Franziska Klein
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        M.Sc. Psychologie
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinische Psychologin
                                    </p>
                                </div>
                            </div>

                            {/* M.Sc. Psych. Elena Stader */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Elena Stader
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        M.Sc. Psychologie
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinische Psychologin
                                    </p>
                                </div>
                            </div>

                            {/* M.Sc. Psych. Nadin Wohlgemuth */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Nadin Wohlgemuth
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        M.Sc. Psychologie
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinische Psychologin
                                    </p>
                                </div>
                            </div>

                            {/* Orange Accent Card 2 */}
                            <div className="bg-[hsl(var(--orange-accent))] p-6 md:p-8 flex items-center justify-center">
                                <h3 className="font-[family-name:var(--font-playfair)] text-[24px] leading-[30px] text-white text-center">
                                    Wir freuen uns, Sie auf den Weg in ein für Sie erfüllendes Leben zu begleiten.
                                </h3>
                            </div>

                            {/* Dipl.-Psych. Mareen Eisenblätter */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Dipl.-Psych. Mareen Eisenblätter
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        Psychologische Psychotherapeutin
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinische Psychologin
                                    </p>
                                </div>
                            </div>

                            {/* M.Sc. Psych. Maxi Forth */}
                            <div className="bg-[hsl(var(--sage-green))] overflow-hidden">
                                <div className="aspect-[4/5] relative bg-gray-200">
                                    {/* Profile Image Placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center text-[hsl(var(--dark-teal))] font-[family-name:var(--font-poppins)]">
                                        Foto
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))] mb-2">
                                        Maxi Forth
                                    </h3>
                                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] mb-4">
                                        M.Sc. Psychologie
                                    </p>
                                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px] text-secondary-text">
                                        Klinische:r Psycholog:in
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Background Box Section */}
                <BackgroundBox />
            </div>
        </>
    );
}
