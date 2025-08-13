import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import ListSection from "@/components/listSection";
import StrongText from "@/components/ui/strongText";
import Heading from "@/components/ui/heading";
import { StyledLink } from "@/components/ui";

export const metadata: Metadata = {
    // Page-specific metadata
    title: "kontakt und impressum - sysbehave",
    description: "Terminanfragen vorzugsweise per Email an kontakt@sysbehave.de",
    keywords: "kontakt, impressum",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "kontakt und impressum - sysbehave",
        description: "Terminanfragen vorzugsweise per Email an kontakt@sysbehave.de",
        url: `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/contactImprint.png",
                width: 306,
                height: 306,
                alt: "kosten",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "kontakt und impressum - sysbehave",
        description: "Terminanfragen vorzugsweise per Email an kontakt@sysbehave.de",
        images: ["/contactImprint.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/`,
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
                    "@id": "/contactImprint.png",
                    url: "/contactImprint.png",
                    width: "306",
                    height: "306",
                    inLanguage: SEO_CONSTANTS.language,
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/`,
                                name: "kontakt und impressum",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/`,
                    name: "kontakt und impressum - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/contactImprint.png",
                    },
                    inLanguage: SEO_CONSTANTS.language,
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "kontakt und impressum - sysbehave",
                    keywords: "kosten",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description: "Terminanfragen vorzugsweise per Email an kontakt@sysbehave.de",
                    name: "kontakt und impressum - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/#webpage` },
                    image: { "@id": "/contactImprint.png" },
                    inLanguage: SEO_CONSTANTS.language,
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/kontakt-und-impressum/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function ContactImprintPage() {
    return (
        <HeroSection imageSrc="/contactImprint.png" imageAlt="kontakt" heading="Kontakt">
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <div className="text-left text-lg leading-[24px]">
                    <StrongText>Dominik Rotter, M.Sc.</StrongText>
                    <p>Münsterplatz 40</p>
                    <p>89073 Ulm</p>
                    <p>+49 (0)1522 244 9765</p>
                </div>

                <div className="text-left text-lg leading-[24px]">
                    <StrongText>Telefonische Sprechzeiten</StrongText>
                    <p>Freitag von 14.00 Uhr bis 15.00 Uhr</p>
                </div>

                <div className="text-left text-lg leading-[24px]">
                    <p>Terminanfragen vorzugsweise per Email an</p>
                    <p className="text-primary hover:underline">
                        <StyledLink href="mailto:kontakt@sysbehave.de">kontakt@sysbehave.de</StyledLink>
                    </p>
                </div>

                <div className="leading-1.6 text-body-text text-left text-[17px]">
                    <StrongText>Bankverbindung</StrongText>
                    <p>PNL Fintech B.V.</p>
                    <p>IBAN DE94 1101 0101 594 796 1589</p>
                    <p>BIC SOBKDEB2XXX</p>
                </div>

                <Heading level={2} className="text-heading-text mb-9 pt-4 text-[32px] leading-[38px]" align="left">
                    Berufliches
                </Heading>

                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Berufsbezeichnung</p>
                    <p>Psychologischer Psychotherapeut verliehen durch das Regierungspräsidium Bayern</p>
                </div>

                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Zuständige Kammer</p>
                    <p>
                        Landespsychotherapeutenkammer Baden- Würrtemberg. Es gelten die berufsrechtliche Regelungen des
                        Psychotherapeutengesetzes (PsychThG)
                    </p>
                </div>

                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Berufshaftpflichtversicherung</p>
                    <p>Barmenia Allgemeine Versicherungs-AG</p>
                    <p>Barmenia-Allee 1</p>
                    <p>D-42119 Wuppertal</p>
                    <p>Geltungsraum der Versicherung: Deutschland</p>
                </div>

                <Heading level={2} className="text-heading-text mb-9 pt-4 text-[32px] leading-[38px]" align="left">
                    Links
                </Heading>

                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Kooperationen & Ausbildungsinstitute</p>
                </div>

                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        <StyledLink href="https://systemica-institut.de/ausbildung" className="hover:underline">
                            Psychotherapieausbildung
                        </StyledLink>{" "}
                        sowie Fort- und{" "}
                    </p>
                    <p>Weiterbildung mit systemisch-integrativem Fokus in</p>
                    <p>Ulm, Stuttgart und Karlsruhe</p>
                    <p>Staatlich anerkannte Ausbildungsstätte für Psychologische</p>
                    <p>Psychotherapie und Kinder- und</p>
                    <p>Jugendlichentherapie</p>
                </div>

                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>Telefon: 0731/ 141 139 22</p>
                    <p>
                        Mail:{" "}
                        <StyledLink className="hover:underline" href="mailto:kontakt@systemica-institut.de">
                            kontakt@systemica-institut.de
                        </StyledLink>
                    </p>
                    <p>
                        Homepage:{" "}
                        <StyledLink className="hover:underline" href="www.systemica-institut.de">
                            www.systemica-institut.de
                        </StyledLink>
                    </p>
                </div>

                <Heading level={2} className="text-heading-text mb-9 pt-4 text-[32px] leading-[38px]" align="left">
                    Links
                </Heading>
                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Haftung</p>
                </div>
                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        Alle Texte und Inhalte auf dieser{" "}
                        <StyledLink className="underline" href="/">
                            Website
                        </StyledLink>{" "}
                        wurden gründlich und gewissenhaft geprüft. Dennoch übernehme ich keine Gewährleistung oder
                        Garantie auf Richtigkeit, Vollständigkeit und Aktualität der Angaben.
                    </p>
                </div>
                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        Links zu Webseiten von Dritten werden als reine Serviceleistung bzw. als Hinweis dargeboten. Für
                        alle verlinkten Inhalte sind die Anbieter:innen der jeweiligen Webseiten selbst verantwortlich.
                    </p>
                </div>

                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Urheber- und Nutzungsrechte</p>
                </div>
                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        Die Urheber- und Nutzungsrechte an Inhalten, Bildern, Fotos oder anderen Dateien auf meiner
                        Website liegen ausschließlich bei mir.
                    </p>
                </div>

                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Sonstiges</p>
                </div>
                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>Für alles weitere kontaktieren Sie mich bitte unter den oben angegebenen Kontaktdaten.</p>
                </div>

                <Heading level={2} className="text-heading-text mb-9 pt-4 text-[32px] leading-[38px]" align="left">
                    Datenschutz
                </Heading>
                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Geltungsbereich und Allgemeine Hinweise</p>
                </div>
                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        Diese Datenschutzvereinbarung gilt für meine gesamte Website. Wenn Sie meine Website benutzen,
                        werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen
                        Sie persönlich identifiziert werden können. Die folgende Erklärung erläutert, welche Daten
                        erhoben werden und wieso dies geschieht.
                    </p>
                </div>
                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        Ich möchte darauf hinweisen, dass die Datenübertragung im Internet (beispielsweise bei der
                        Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz Ihrer Daten
                        vor dem Zugriff Dritter ist unmöglich.
                    </p>
                </div>

                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Ihre Rechte</p>
                </div>
                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        Unter den angegebenen Kontaktdaten können Sie mir gegenüber jederzeit folgende Rechte ausüben:
                    </p>
                </div>
                <div className="leading-1.6 text-left text-lg">
                    <ListSection
                        items={[
                            { text: "Auskunft über Ihre gespeicherten Daten und deren Verarbeitung (Art. 15 DSGVO)" },
                            { text: "Berichtigung unrichtiger personenbezogener Daten (Art. 16 DSGVO)" },
                            { text: "Löschung Ihrer gespeicherten Daten (Art. 17 DSGVO)" },
                            {
                                text: "Einschränkung der Datenverarbeitung, sofern Ihre Daten aufgrund gesetzlicher Pflichten noch nicht gelöscht werden dürfen (Art. 18 DSGVO)",
                            },
                            {
                                text: "Datenübertragbarkeit, sofern Sie in die Datenverarbeitung eingewilligt haben oder einen Vertrag mit mir abgeschlossen haben (Art. 20 DSGVO)",
                            },
                            { text: "Widerspruch gegen die Verarbeitung Ihrer Daten (Art. 21 DSGVO)" },
                        ]}
                        spacing="tight"
                    />
                    <p className="max-w-md pt-2 text-left text-lg leading-[24px]">
                        insofern Sie Ihre Einwilligung erteilt haben, können Sie diese jederzeit mit Wirkung für die
                        Zukunft widerrufen.
                    </p>
                </div>

                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p className="font-bold">Beschwerderecht bei der zuständigen Aufsichtsbehörde</p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Im Falle datenschutzrechtlicher Verstöße steht Ihnen ein Beschwerderecht bei der zuständigen
                        Aufsichtsbehörde zu. Zuständige Aufsichtsbehörde in datenschutzrechtlichen Fragen ist der
                        Landesdatenschutzbeauftragte des Landes Baden-Württemberg. Eine Liste der
                        Datenschutzbeauftragten sowie deren Kontaktdaten können folgendem Link entnommen werden:
                    </p>
                    <p>
                        <StyledLink
                            className="underline"
                            target="_blank"
                            href="https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html"
                        >
                            https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/
                            <br />
                            Laender-node.html.
                        </StyledLink>
                    </p>
                </div>

                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p className="font-bold">Recht auf Datenübertragbarkeit</p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Sie haben das Recht, Daten, die auf Grundlage Ihrer Einwilligung oder in Erfüllung eines
                        Vertrags automatisiert verarbeitet werden, an sich oder an einen Dritten in einem gängigen,
                        maschinenlesbaren Format aushändigen zu lassen. Sofern Sie die direkte Übertragung der Daten an
                        einen anderen Verantwortlichen verlangen, erfolgt dies nur, soweit dies auch technisch machbar
                        ist.
                    </p>
                </div>

                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p className="font-bold">SSL/TLS-Verschlüsselung</p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Um die Sicherheit Ihrer Daten bei der Übertragung zu schützen, verwendet die Website dem
                        aktuellen Stand der Technik entsprechende Verschlüsselungsverfahren (z. B. SSL) über HTTPS.
                    </p>
                </div>

                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p className="font-bold">Änderung der Datenschutzbestimmungen</p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Ich behalte mir vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen
                        rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen in der
                        Datenschutzerklärung umzusetzen. Für Ihren Besuch gilt immer die jeweils aktuelle
                        Datenschutzerklärung.
                    </p>
                </div>

                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p className="font-bold">Server-Log-Dateien</p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Mein Provider dieser Website erhebt und speichert automatisiert Informationen in so genannten
                        Server-Log-Dateien, die Ihr Browser automatisch übermittelt. Dies umfasst beispielsweise:
                    </p>
                </div>
                <div className="leading-1.6 text-left text-lg">
                    <ListSection
                        items={[
                            { text: "Browsertyp und Browserversion" },
                            { text: "verwendetes Betriebssystem" },
                            { text: "Referrer-URL" },
                            { text: "Hostname des zugreifenden Rechners" },
                            { text: "Uhrzeit der Serveranfrage" },
                            { text: "IP-Adresse" },
                        ]}
                        spacing="tight"
                    />
                    <p className="max-w-md pt-2 text-left text-lg leading-[24px]">
                        Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
                    </p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Grundlage für die Datenverarbeitung ist Art. 6 Abs. 1 lit. b DSGVO, welcher die Verarbeitung von
                        Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.
                    </p>
                </div>

                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p className="font-bold">Email</p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Wenn Sie mir über ein Kontaktformular oder per Email Anfragen zukommen lassen, werden Ihre
                        Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                        Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen gespeichert. Diese Daten gebe ich
                        nicht ohne Ihre Einwilligung weiter.
                    </p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Die Verarbeitung der in das Kontaktformular eingegebenen oder per Email übermittelten Daten
                        erfolgt ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können
                        diese Einwilligung jederzeit formlos, beispielsweise per Email widerrufen. Die Rechtmäßigkeit
                        der bis zum Widerruf erfolgten Datenverarbeitungsvorgänge bleibt vom Widerruf unberührt.
                    </p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben, bis Sie mich zur Löschung
                        auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung
                        entfällt (beispielsweise nach abgeschlossener Bearbeitung Ihrer Anfrage). Zwingende gesetzliche
                        Bestimmungen – insbesondere Aufbewahrungsfristen – bleiben hiervon unberührt.
                    </p>
                </div>

                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p className="font-bold">Verarbeiten von Daten</p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Ich erhebe, verarbeite und nutze personenbezogene Daten nur, soweit sie für die Begründung,
                        inhaltliche Ausgestaltung oder Änderung des Rechtsverhältnisses erforderlich sind
                        (Bestandsdaten). Dies erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, der die Verarbeitung
                        von Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.
                        Personenbezogene Daten über die Inanspruchnahme meiner Website (Nutzungsdaten) erheben,
                        verarbeiten und nutze ich nur, soweit dies erforderlich ist, um dem Nutzer die Inanspruchnahme
                        des Dienstes zu ermöglichen oder abzurechnen.
                    </p>
                </div>
                <div className="max-w-md text-left text-lg leading-[24px]">
                    <p>
                        Die erhobenen Kundendaten werden nach Abschluss des Auftrags oder Beendigung der
                        Geschäftsbeziehung gelöscht. Gesetzliche Aufbewahrungsfristen bleiben hiervon unberührt.
                    </p>
                </div>
            </div>
        </HeroSection>
    );
}
