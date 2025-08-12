import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import ListSection from "@/components/listSection";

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
        title: "Psychotherapie Kosten - sysbehave",
        description: "Die Kosten entsprechen der Gebührenordnung für Psychotherapeuten (GOP).",
        images: ["/contactImprint.png"],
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
                    "@id": "/contactImprint.png",
                    url: "/contactImprint.png",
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
                        "@id": "/contactImprint.png",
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
                    image: { "@id": "/contactImprint.png" },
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
        <HeroSection imageSrc="/contactImprint.png" imageAlt="kontakt" heading="Kontakt">
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <div className="text-left text-lg leading-[24px]">
                    <p className="font-bold">Dominik Rotter, M.Sc.</p>
                    <p>Münsterplatz 40</p>
                    <p>89073 Ulm</p>
                    <p>+49 (0)1522 244 9765</p>
                </div>

                <div className="text-left text-lg leading-[24px]">
                    <p className="font-bold">Telefonische Sprechzeiten</p>
                    <p>Freitag von 14.00 Uhr bis 15.00 Uhr</p>
                </div>

                <div className="text-left text-lg leading-[24px]">
                    <p>Terminanfragen vorzugsweise per Email an</p>
                    <p className="text-primary hover:underline">
                        <a href="mailto:kontakt@sysbehave.de">kontakt@sysbehave.de</a>
                    </p>
                </div>

                <div className="leading-1.6 text-body-text text-left text-[17px]">
                    <p className="font-bold">Bankverbindung</p>
                    <p>PNL Fintech B.V.</p>
                    <p>IBAN DE94 1101 0101 594 796 1589</p>
                    <p>BIC SOBKDEB2XXX</p>
                </div>

                <h2 className="text-heading-text mb-9 pt-4 text-left text-[32px] font-bold leading-[38px]">
                    Berufliches
                </h2>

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

                <h2 className="text-heading-text mb-9 pt-4 text-left text-[32px] font-bold leading-[38px]">Links</h2>

                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Kooperationen & Ausbildungsinstitute</p>
                </div>

                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        <a href="https://systemica-institut.de/ausbildung" className="text-primary hover:underline">
                            Psychotherapieausbildung
                        </a>{" "}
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
                        <a className="text-primary hover:underline" href="mailto:kontakt@systemica-institut.de">
                            kontakt@systemica-institut.de
                        </a>
                    </p>
                    <p>
                        Homepage:{" "}
                        <a className="text-primary hover:underline" href="www.systemica-institut.de">
                            www.systemica-institut.de
                        </a>
                    </p>
                </div>

                <h2 className="text-heading-text mb-9 pt-4 text-left text-[32px] font-bold leading-[38px]">Links</h2>
                <div className="max-w-sm text-left text-lg leading-[24px]">
                    <p className="font-bold">Haftung</p>
                </div>
                <div className="max-w-lg text-left text-lg leading-[24px]">
                    <p>
                        Alle Texte und Inhalte auf dieser{" "}
                        <a className="text-primary underline" href="/">
                            Website
                        </a>{" "}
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

                <h2 className="text-heading-text mb-9 pt-4 text-left text-[32px] font-bold leading-[38px]">
                    Datenschutz
                </h2>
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
                        <a
                            className="text-primary underline"
                            href="https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html"
                        >
                            https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/
                            <br />
                            Laender-node.html.
                        </a>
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
