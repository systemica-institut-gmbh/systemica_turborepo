import Link from "next/link";
import { Metadata } from "next";
import { Heading, Text } from "@/components/ui/typography";
import { Mail, Phone } from "lucide-react";
import IconLink from "@/components/ui/icon-link";
import NavLink from "@/components/ui/nav-link";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Impressum | Rechtliche Angaben | Rotter & Kollegen";
    const description =
        "Impressum und rechtliche Angaben zu Rotter & Kollegen - Systemica Institut GmbH. Vollständige Geschäftsinformationen, Kontaktdaten und gesetzliche Pflichtangaben.";
    const canonical = `${seoConfig.siteUrl}/impressum`;

    return {
        title,
        description,
        canonical,
        robots: "index, follow",
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
        },
        twitter: {
            card: "summary",
            title,
            description,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description: description,
                isPartOf: {
                    "@type": "WebSite",
                    url: seoConfig.siteUrl,
                    name: seoConfig.businessInfo.name,
                },
                about: {
                    "@type": "Thing",
                    name: "Legal Notice",
                    description: "Legal imprint and business information as required by German law",
                },
                publisher: {
                    "@type": "Organization",
                    name: "Systemica Institut GmbH",
                    url: seoConfig.siteUrl,
                },
                dateModified: new Date().toISOString(),
                inLanguage: "de-DE",
                genre: "Legal Notice",
            },
            {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: "Systemica Institut GmbH",
                alternateName: "Rotter & Kollegen",
                legalName: "Systemica Institut GmbH",
                url: seoConfig.siteUrl,
                telephone: "+49 731 718 862 50",
                email: "kontakt@rotter-kollegen.de",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                    addressRegion: "Baden-Württemberg",
                },
                foundingLocation: {
                    "@type": "Place",
                    name: "Ulm",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Ulm",
                        addressCountry: "DE",
                    },
                },
                founder: {
                    "@type": "Person",
                    name: "Patrick Rotter",
                    jobTitle: "Geschäftsführer",
                },
                employee: [
                    {
                        "@type": "Person",
                        name: "Patrick Rotter",
                        jobTitle: "Geschäftsführer",
                    },
                ],
                serviceType: "Private Psychotherapy",
                areaServed: [
                    {
                        "@type": "City",
                        name: "Stuttgart",
                    },
                    {
                        "@type": "City",
                        name: "Karlsruhe",
                    },
                    {
                        "@type": "City",
                        name: "Ulm",
                    },
                ],
                duns: "739461", // Handelsregister number
                taxID: "DE328932264", // VAT ID
                vatID: "DE328932264",
                leiCode: "HRB 739461",
                naics: "621330", // Mental Health and Substance Abuse Centers
                memberOf: {
                    "@type": "ProfessionalService",
                    name: "Landespsychotherapeutenkammer Baden-Württemberg",
                    description: "State Chamber for Psychological Psychotherapists Baden-Württemberg",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Jägerstr. 40",
                        addressLocality: "Stuttgart",
                        postalCode: "70174",
                        addressCountry: "DE",
                    },
                    telephone: "+49 711 67 44 70 0",
                    email: "info@lpk-bw.de",
                },
                hasCredential: [
                    {
                        "@type": "EducationalOccupationalCredential",
                        name: "Approbierte Psychologische Psychotherapeuten",
                        description: "Licensed Psychological Psychotherapists",
                        recognizedBy: {
                            "@type": "Country",
                            name: "Germany",
                        },
                    },
                    {
                        "@type": "EducationalOccupationalCredential",
                        name: "Fachpsychotherapeuten",
                        description: "Specialist Psychotherapists",
                        recognizedBy: {
                            "@type": "Country",
                            name: "Germany",
                        },
                    },
                ],
                contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+49 731 718 862 50",
                    email: "kontakt@rotter-kollegen.de",
                    contactType: "customer service",
                    availableLanguage: ["de", "en"],
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medicalbusiness`,
                name: "Rotter & Kollegen",
                description: "Private psychotherapy practice offering psychological therapy, counseling and coaching",
                url: seoConfig.siteUrl,
                telephone: "+49 731 718 862 50",
                email: "kontakt@rotter-kollegen.de",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                },
                medicalSpecialty: ["Psychotherapy", "Clinical Psychology", "Counseling Psychology"],
                paymentAccepted: ["private insurance", "self-pay"],
                currenciesAccepted: "EUR",
                priceRange: "€€€",
                serviceType: "Private Healthcare",
                hasPolicy: [
                    {
                        "@type": "PrivacyPolicy",
                        url: `${seoConfig.siteUrl}/datenschutz`,
                    },
                    {
                        "@type": "TermsOfService",
                        url: `${seoConfig.siteUrl}/allgemeine-behandlungsbedingungen`,
                    },
                ],
                isAccreditedBy: {
                    "@type": "Organization",
                    name: "Landespsychotherapeutenkammer Baden-Württemberg",
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "LegalService",
                "@id": `${canonical}#legalservice`,
                name: "Legal Imprint",
                description: "Mandatory legal information for German business websites",
                provider: {
                    "@type": "Organization",
                    name: "Systemica Institut GmbH",
                },
                applicableJurisdiction: {
                    "@type": "Country",
                    name: "Germany",
                },
                serviceType: "Legal Compliance",
                category: "Business Information Disclosure",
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
                        name: "Impressum",
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

export default function ImpressumPage() {
    return (
        <div className="grid max-w-4xl space-y-14 overflow-x-hidden md:space-y-24 md:px-24">
            <div className="space-y-8">
                <div className="mb-8">
                    <Heading level="h1" className="mb-4">
                        Impressum
                    </Heading>
                </div>

                <div className="space-y-8">
                    {/* Sitz der Gesellschaft */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Sitz der Gesellschaft
                        </Heading>
                        <div className="flex flex-col gap-1">
                            <Text variant="body">Systemica Institut GmbH</Text>
                            <Text variant="body">Einsteinstraße 35</Text>
                            <Text variant="body">89077 Ulm</Text>
                        </div>
                    </section>

                    {/* Kontakt */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Kontakt
                        </Heading>
                        <div className="space-y-4">
                            <div className="grid gap-2">
                                <div className="grid gap-1">
                                    <IconLink
                                        href="tel:+4973171886250"
                                        icon={Phone}
                                        text="+49 731 718 862 50"
                                        color="text-secondary"
                                    />
                                    <IconLink
                                        href="mailto:kontakt@rotter-kollegen.de"
                                        icon={Mail}
                                        text="kontakt@rotter-kollegen.de"
                                        color="text-secondary"
                                    />
                                </div>
                                <div className="mt-2">
                                    <NavLink
                                        href="/terminvereinbarung"
                                        text="Kontaktformular"
                                        inline={true}
                                        color="text-secondary"
                                        target="_self" // Use "_self" for internal links
                                    />
                                </div>
                            </div>

                            <Text variant="body">
                                Rotter & Kollegen, eine Marke der Systemica Institut GmbH, steht als Privatambulanz für
                                Psychotherapie, Beratung und Coaching zur Verfügung.
                            </Text>

                            <Text variant="body">
                                Handelsregister Ulm, HRB: 739461
                                <br />
                                Umsatzsteuer-Identifikationsnummer: DE328932264
                                <br />
                                Geschäftsführung: Patrick Rotter
                            </Text>
                        </div>
                    </section>

                    {/* Berufsbezeichnung */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Berufsbezeichnung
                        </Heading>
                        <Text variant="body">
                            In unseren Institutsambulanzen arbeiten approbierte Psychologische Psychotherapeut:innen
                            oder Fachpsychotherapeut:innen. Titel anerkannt oder verliehen in der Bundesrepublik
                            Deutschland.
                        </Text>
                    </section>

                    {/* Bankverbindung */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Bankverbindung
                        </Heading>
                        <div className="flex flex-col gap-1">
                            <Text variant="body">Systemica Institut GmbH</Text>
                            <Text variant="body">IBAN DE36 1001 0123 6698 6915 65</Text>
                            <Text variant="body">BIC/SWIFT QNTODEB2XXX</Text>
                        </div>
                    </section>

                    {/* Berufskammer */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Berufskammer
                        </Heading>
                        <div className="space-y-4">
                            <Text variant="body">
                                Landeskammer für Psychologische Psychotherapeuten und Kinder- und
                                Jugendlichenpsychotherapeuten (Landespsychotherapeutenkammer) Baden-Württemberg
                            </Text>

                            <div className="flex flex-col gap-1">
                                <Text variant="body">Körperschaft des öffentlichen Rechts</Text>
                                <Text variant="body">Jägerstr. 40</Text>
                                <Text variant="body">70174 Stuttgart</Text>
                            </div>

                            <div className="grid gap-1">
                                <IconLink
                                    href="tel:+497116744700"
                                    icon={Phone}
                                    text="+49 711 67 44 70 0"
                                    color="text-secondary-text"
                                />
                                <IconLink
                                    href="mailto:info@lpk-bw.de"
                                    icon={Mail}
                                    text="info@lpk-bw.de"
                                    color="text-secondary-text"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Berufsrechtliche Regelungen */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Berufsrechtliche Regelungen
                        </Heading>
                        <div className="space-y-3">
                            <NavLink
                                href="https://www.lpk-bw.de/sites/default/files/kammer/satzungen/berufsordnung-lpk-bw.pdf"
                                text="Berufsordnung der Landespsychotherapeutenkammer Baden-Württemberg"
                                inline={true}
                                color="text-secondary"
                            />

                            <NavLink
                                href="https://www.landesrecht-bw.de/jportal/?quelle=jlink&query=HeilBKG+BW+%C2%A7+32&psml=bsbawueprod.psml&max=true"
                                text="Heilberufe-Kammergesetz Baden-Württemberg"
                                inline={true}
                                color="text-secondary"
                            />

                            <NavLink
                                href="https://www.gesetze-im-internet.de/psychthg_2020/BJNR160410019.html"
                                text="Psychotherapeutengesetz (PsychThG)"
                                inline={true}
                                color="text-secondary"
                            />
                        </div>
                    </section>

                    {/* Streitschlichtung */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Streitschlichtung
                        </Heading>
                        <div className="space-y-4">
                            <Text variant="body">
                                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit:{" "}
                                <Link
                                    href="https://ec.europa.eu/consumers/odr"
                                    className="text-secondary hover:opacity-70"
                                >
                                    https://ec.europa.eu/consumers/odr
                                </Link>
                            </Text>

                            <Text variant="body">
                                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                                Verbraucherschlichtungsstelle teilzunehmen.
                            </Text>
                        </div>
                    </section>

                    {/* Haftung für Inhalte */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Haftung für Inhalte
                        </Heading>
                        <Text variant="body">
                            Als Diensteanbieter sind wir gemäss § 7 Abs. 1 TMG für eigene Inhalte auf dieser Website
                            nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
                            Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte Informationen zu
                            überwachen oder Ursachenforschung bezüglich potentiell rechtswidriger Tätigkeiten zu
                            betreiben. Etwaige Verpflichtungen zur Entfernung oder Aufhebung der Nutzung von
                            Informationen nach allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche
                            Haftung kann jedoch erst ab Kenntnisnahme einer konkreten Verletzung geltenden Rechts
                            vorliegen, weshalb mit dem Zeitpunkt des Bekanntwerdens entsprechender Verletzungen
                            geltenden Rechts alle Inhalte umgehend entfernt werden.
                        </Text>
                    </section>

                    {/* Haftung für Links */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Haftung für Links
                        </Heading>
                        <Text variant="body">
                            Unser Angebot enthält Links zu externen Websiten Dritter, auf deren jeweilige Inhalte wir
                            keinen Einfluss haben. Entsprechend übernehmen wir für jegliche Inhalte, die über einen Link
                            zu einer anderen Website geöffnet werden, keinerlei Haftung oder Gewähr. Deshalb können wir
                            für diese Inhalte auch keine Gewähr übernehmen. Für jegliche Inhalte der verlinkten Seiten
                            ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten
                            Seiten wurden zum jeweiligen Zeitpunkt der Verlinkung auf potentielle Verstösse hin
                            überprüft, worauf keine rechtswidrigen Inhalte erkennbar waren. Da eine fortwährende
                            Kontrolle unzumutbar wäre, wird auf diese verzichtet. Sollte jedoch ein entsprechendes
                            rechtliches Vergehen bekannt werden, werden entsprechende Links umgehend entfernt.
                        </Text>
                    </section>

                    {/* Urheberrecht */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Urheberrecht
                        </Heading>
                        <Text variant="body">
                            Alle Inhalte und Werke dieser Website unterliegen dem deutschen Urheberrecht. Die
                            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen
                            des Urheberrechtes bedürfen der schriftlichen Zustimmung. Soweit die Inhalte auf dieser
                            Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet.
                            Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine
                            Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis um
                            derartige Inhalte umgehend entfernen zu können.
                        </Text>
                    </section>
                </div>
            </div>
        </div>
    );
}
