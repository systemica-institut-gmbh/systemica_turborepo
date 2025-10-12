import Link from "next/link";
import { Heading, Text } from "@/components/ui/typography";
import { generateMetadataFactory } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Allgemeine Behandlungsbedingungen von Rotter und Kollegen";
    const description =
        "Allgemeine Behandlungsbedingungen der Privatpraxis für Psychotherapie, Beratung und Coaching von Rotter und Kollegen in Ulm, Stuttgart und Karlsruhe.";
    const canonical = `${seoConfig.siteUrl}/allgemeine-behandlungsbedingungen`;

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
            site: seoConfig.twitter.site,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description,
                isPartOf: {
                    "@type": "WebSite",
                    url: seoConfig.siteUrl,
                    name: seoConfig.businessInfo.name,
                },
                inLanguage: "de-DE",
                dateModified: "2025-08-01",
            },
            {
                "@context": "https://schema.org",
                "@type": "TermsOfService",
                "@id": `${canonical}#terms`,
                url: canonical,
                name: "Allgemeine Behandlungsbedingungen",
                inLanguage: "de-DE",
                publisher: {
                    "@type": "Organization",
                    name: seoConfig.businessInfo.name,
                    url: seoConfig.siteUrl,
                    telephone: seoConfig.businessInfo.telephone,
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: "Systemica Institut GmbH",
                alternateName: "Rotter & Kolleg:innen",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                address: {
                    "@type": "PostalAddress",
                    addressCountry: "DE",
                    addressRegion: "Baden-Württemberg",
                },
                serviceType: "Private Psychotherapy",
                hasPolicy: [
                    { "@type": "PrivacyPolicy", url: `${seoConfig.siteUrl}/datenschutz` },
                    { "@type": "TermsOfService", url: canonical },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                    { "@type": "ListItem", position: 2, name: "Allgemeine Behandlungsbedingungen", item: canonical },
                ],
            },
        ],
    };
});

export default function AllgemeinBehandlungsbedingungenPage() {
    return (
        <div>
            <div className="grid w-full max-w-4xl space-y-8 overflow-x-hidden md:space-y-12 md:px-24">
                <div className="space-y-8">
                    <div className="mb-4">
                        <Heading level="h1" className="mb-4 hyphens-auto break-words">
                            Allgemeine
                            <br /> Behandlungsbedingungen
                        </Heading>
                    </div>

                    <div className="space-y-8">
                        {/* Section 1: Allgemeine Behandlungsbedingungen */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Gegenstand
                            </Heading>
                            <div className="space-y-4">
                                <Text variant="body" className="hyphens-auto break-words">
                                    Diese Allgemeinen Behandlungsbedingungen („ABB") gelten für die gesamte Dauer einer
                                    ambulanten Therapie/ Beratung („Behandlung") zwischen Rotter & Kollegen, ein Angebot
                                    der Systemica Institut GmbH ("Rotter & Kollegen", „Systemica", „wir", „uns") und
                                    unseren Patient:innen/ Klient:innen („Sie", „Ihnen"). Sie gelten für bestehende, als
                                    auch für künftige Behandlungen gleichermaßen, stets vorrangig vor abweichenden
                                    Bestimmungen.
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Soweit möglich verwenden wir eine geschlechterneutrale Sprache. Falls dies nicht
                                    möglich ist oder sinnvoll erscheint, verwenden wir die weibliche und männliche Form.
                                    Es ist unser Anliegen, dass alle Texte verständlich und flüssig lesbar sind, daher
                                    bleibt eine geschlechterneutrale Sprache ein wachsender Prozess.
                                </Text>
                            </div>
                        </section>

                        {/* Section 2: Zustandekommen eines Behandlungsvertrags */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Zustandekommen eines Behandlungsvertrags
                            </Heading>
                            <Text variant="body" className="hyphens-auto break-words">
                                Ein Vertrag zwischen Ihnen und uns kommt konkludent, beispielsweise durch eine
                                Terminvereinbarung zu Stande. In jedem Fall jedoch immer dann, wenn Sie den
                                Behandlungsvertrag unterzeichnen.
                            </Text>
                        </section>

                        {/* Section 3: Behandlungskosten */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Behandlungskosten
                            </Heading>
                            <div className="space-y-4">
                                <Text variant="body" className="hyphens-auto break-words">
                                    Die Kosten einer Behandlung werden wie folgt abgerechnet:
                                </Text>
                                <div className="space-y-3">
                                    <div className="flex gap-3">
                                        <Text variant="body" className="flex-shrink-0 font-medium">
                                            (1)
                                        </Text>
                                        <Text variant="body" className="hyphens-auto break-words">
                                            Für Privatkrankenversicherte erfolgt die Rechnungsstellung direkt an Sie. In
                                            diesem Fall rechnen Sie mit Ihrer Versicherung ab. Die Kosten der
                                            Psychotherapie durch Rotter & Kollegen werden gemäß der Gebührenordnung für
                                            Psychotherapeuten (GOP) sowie etwaiger konsentierter Abrechnungsempfehlungen
                                            zwischen der Bundespsychotherapeutenkammer (BPTK), der Bundesärztekammer
                                            (BÄK), dem Verband der Privaten Krankenversicherung und den Beihilfestellen
                                            von Bund und Ländern abgerechnet.
                                        </Text>
                                    </div>
                                    <div className="flex gap-3">
                                        <Text variant="body" className="flex-shrink-0 font-medium">
                                            (2)
                                        </Text>
                                        <Text variant="body" className="hyphens-auto break-words">
                                            Für sonstige Versicherungsverhältnisse (beispielsweise im Rahmen einer
                                            Heilfürsorge) erfolgt die Abrechnung über die separaten Kostenträger. Dabei
                                            kann es zu einer Zuzahlung durch Sie kommen. Wir werden Sie im Voraus
                                            darüber informieren und ggfs. eine individuelle Honorarvereinbarung treffen.
                                            Sollte die Heilfürsorge einer Abrechnung widersprechen, werden Ihnen die
                                            Behandlungskosten privat in vollem Umfang in Rechnung gestellt. Ihnen bleibt
                                            explizit die Möglichkeit eine neue truppenärztliche Verordnung einzureichen
                                            oder auf die Heilfürsorge einzuwirken, damit die Kostendeckung
                                            sichergestellt ist.
                                        </Text>
                                    </div>
                                    <div className="flex gap-3">
                                        <Text variant="body" className="flex-shrink-0 font-medium">
                                            (3)
                                        </Text>
                                        <Text variant="body" className="hyphens-auto break-words">
                                            Für die Kosten von Beratungs- und Therapieleistungen auf Selbstzahlerbasis
                                            (beispielsweise Paar- und Familientherapie) erfolgt die Rechnungsstellung
                                            direkt an Sie. Die Kosten werden entsprechend unserer individuell
                                            getroffenen Honorarvereinbarung abgerechnet.
                                        </Text>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Section 4: Kündigung des Behandlungsvertrags */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Kündigung des Behandlungsvertrags
                            </Heading>
                            <Text variant="body" className="hyphens-auto break-words">
                                Laufende Behandlungsverträge können jederzeit beendet werden. Insbesondere die
                                Verpflichtung zur Zahlung ausstehender Gebühren entfällt hierdurch nicht (bspw. für den
                                Anamnesefragebogen über Psyscreen®, offene Behandlungskosten und das Ausfallhonorar).
                            </Text>
                        </section>

                        {/* Section 5: Ausfallhonorar */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Ausfallhonorar
                            </Heading>
                            <Text variant="body" className="hyphens-auto break-words">
                                Für Terminversäumnisse und kurzfristige Absagen weniger als 48 Stunden vor dem
                                vereinbarten Termin stellen wir ein Ausfallhonorar in Höhe von mindestens 120,00 € für
                                Behandlungssitzungen, ggfs. zzgl. MwSt. (maximal jedoch 80% des entgangenen Honorars
                                zzgl. MwSt.) in Rechnung. Das Ausfallhonorar wird nicht durch Ihre Versicherung oder
                                einen anderen Kostenträger erstattet und muss durch Sie getragen werden. Ihnen steht das
                                Recht zu einen Nachweis zu erbringen, dass uns kein Schaden entstanden ist.
                            </Text>
                        </section>

                        {/* Section 6: Schweigepflicht */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Schweigepflicht der Behandler:in/ Verschwiegenheit von Patient:in/Klient:in und
                                Angehörigen
                            </Heading>
                            <div className="space-y-3">
                                <div className="flex gap-3">
                                    <Text variant="body" className="flex-shrink-0 font-medium">
                                        (1)
                                    </Text>
                                    <Text variant="body" className="hyphens-auto break-words">
                                        Die Behandler:in unterliegt der Schweigepflicht und wird nur dann gegenüber
                                        Dritten Auskunft erteilen, wenn die Sie dies wünschen und die Behandler:in
                                        schriftlich von ihrer Schweigepflicht entbinden.
                                    </Text>
                                </div>
                                <div className="flex gap-3">
                                    <Text variant="body" className="flex-shrink-0 font-medium">
                                        (2)
                                    </Text>
                                    <Text variant="body" className="hyphens-auto break-words">
                                        Sie und ihre Angehörigen verpflichten sich ihrerseits zur Verschwiegenheit über
                                        patientenbezogene/ klientenbezogene Informationen, von denen sie zufällig
                                        Kenntnis erhalten.
                                    </Text>
                                </div>
                            </div>
                        </section>

                        {/* Section 7: Datenschutz */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Datenschutz und elektronische Datenverarbeitung
                            </Heading>
                            <div className="space-y-4">
                                <Text variant="body" className="hyphens-auto break-words">
                                    Der Schutz Ihrer Daten ist uns wichtig. Alle Einzelheiten zum Datenschutz können Sie
                                    unserer Datenschutzinformation in Verbindung mit unseren Datenschutzerklärungen,
                                    beispielsweise unter{" "}
                                    <Link
                                        href="/datenschutz"
                                        className="text-secondary break-words font-medium hover:opacity-70"
                                    >
                                        https://rotter-kollegen.de/datenschutz
                                    </Link>{" "}
                                    entnehmen.
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Um die Prozesse effizient zu gestalten, verarbeiten wir Ihre personengebundenen
                                    Daten entsprechend unserer Datenschutzinformation und Datenschutzbestimmungen
                                    beispielsweise
                                </Text>
                                <div className="space-y-3">
                                    <div className="flex gap-3">
                                        <Text variant="body" className="flex-shrink-0 font-medium">
                                            (1)
                                        </Text>
                                        <Text variant="body" className="hyphens-auto break-words">
                                            im Rahmen unserer Abrechnung, insbesondere in unserem
                                            Praxisverwaltungssystem;
                                        </Text>
                                    </div>
                                    <div className="flex gap-3">
                                        <Text variant="body" className="flex-shrink-0 font-medium">
                                            (2)
                                        </Text>
                                        <Text variant="body" className="hyphens-auto break-words">
                                            im Rahmen unseres Portals, insbesondere zur Aufnahme einer Behandlung sowie
                                            zur regelmäßigen Fragebogentestung mit unserer Plattform Psyscreen®;
                                        </Text>
                                    </div>
                                    <div className="flex gap-3">
                                        <Text variant="body" className="flex-shrink-0 font-medium">
                                            (3)
                                        </Text>
                                        <Text variant="body" className="hyphens-auto break-words">
                                            sowie in unserer internen Dokumentationsplattform SysApp.
                                        </Text>
                                    </div>
                                    <div className="flex gap-3">
                                        <Text variant="body" className="flex-shrink-0 font-medium">
                                            (4)
                                        </Text>
                                        <Text variant="body" className="hyphens-auto break-words">
                                            Weiter können Ihre Daten zu Abrechnungszwecken Abrechnungsdienstleistern zur
                                            Verfügung gestellt werden.
                                        </Text>
                                    </div>
                                </div>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Ihre Einwilligungen zur Datenverarbeitung können Sie jederzeit (elektronisch)
                                    widerrufen, ohne dass die Rechtmäßigkeit der aufgrund der Einwilligung bis zum
                                    Widerruf erfolgten Verarbeitung berührt wird.
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Ihre Einwilligung zur Datenverarbeitung im Rahmen der Fragebogentestung/ Psyscreen®
                                    und Diagnostischen Daten, im Rahmen des Ausfallhonorars sind Voraussetzung für Ihre
                                    Behandlung. Alle Informationen dazu finden Sie in unserer Datenschutzinformation.
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Die Datenschutzinformation sowie Ihre jeweiligen Einwilligungen zur
                                    Datenverarbeitung werden essentieller Bestandteil des Behandlungsvertrages.
                                </Text>
                            </div>
                        </section>

                        {/* Section 8: Forschungsklausel */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Forschungsklausel
                            </Heading>
                            <div className="space-y-4">
                                <Text variant="body" className="hyphens-auto break-words">
                                    Systemica unterstützt die wissenschaftliche Psychotherapieforschung. Dies kann
                                    sowohl eigene Forschungsprojekte als auch die Kooperation mit anderen
                                    Forschungseinrichtungen umfassen. Hierbei werden die Bestimmungen der
                                    Datenschutzgrundverordnung, insbesondere Artikel 89 Absatz 1 DSGVO berücksichtigt.
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Die weitergegebenen Daten umfassen keine personenidentifizierenden Angaben, sondern
                                    lediglich naive und sinnlose Zahlenreihen (bspw. Alter = 33, Geschlecht = männlich,
                                    DRAS1 = 3, DRAS2 = 4, …) sowie zugehörige Diagnosen (bspw. F33.1), die im Rahmen der
                                    Behandlung durch die Therapeut:in festgelegt wurden. Ziel ist insbesondere die
                                    wissenschaftliche Weiterentwicklung, der von uns im Rahmen der Behandlung genutzten
                                    Fragebögen.
                                </Text>
                            </div>
                        </section>

                        {/* Section 9: Sonderregelungen */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Sonderregelungen bei der Behandlung von Kindern und Jugendlichen
                            </Heading>
                            <Text variant="body" className="hyphens-auto break-words">
                                Bei Minderjährigen muss regelhaft das Einverständnis beider Elternteile vorliegen. Mit
                                Ihrem Einverständnis zum Beginn der Behandlung als Sorgeberechtigte akzeptieren Sie
                                diese Allgemeinen Behandlungsbedingungen. Es ist grundsätzlich Aufgabe der
                                Sorgeberechtigten, die Pflichten der Patient:in/ Klient:in aus dem Behandlungsvertrag zu
                                erfüllen und dessen Rechte, insbesondere nach dem Patientenrechtegesetz (§630a bis §630h
                                BGB) wahrzunehmen.
                            </Text>
                        </section>

                        {/* Section 10: Vertragsbestandteile */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Vertragsbestandteile und Schriftformerfordernis
                            </Heading>
                            <Text variant="body" className="hyphens-auto break-words">
                                Die Anlagen Allgemeine Informationen zur Behandlung und die Vergütungsvereinbarung sind
                                fester Vertragsbestandteil dieser Allgemeinen Behandlungsbedingungen. Nebenabreden und
                                Änderungen eines Vertrags bedürfen zu ihrer Wirksamkeit der Schriftform nach § 126 BGB.
                                Auf dieses Erfordernis kann nur schriftlich verzichtet werden.
                            </Text>
                        </section>

                        {/* Section 11: Salvatorische Klausel */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Salvatorische Klausel
                            </Heading>
                            <Text variant="body" className="hyphens-auto break-words">
                                Sollten einzelne oder mehrere Bestimmungen dieser Allgemeinen Behandlungsbedingungen
                                unwirksam sein oder in Zukunft unwirksam werden, so bleibt die Wirksamkeit der übrigen
                                Bestimmungen davon unberührt. Beide Parteien verpflichten sich für diesen Fall, die
                                unwirksamen Regelungen oder Regelungslücken durch zulässige Regelungen zu ersetzen,
                                welche im Sinne und Zweck dem wirtschaftlichen Interesse beider Vertragsteile möglichst
                                am nächsten kommt.
                            </Text>
                        </section>

                        {/* Section 12: Geltung */}
                        <section>
                            <Heading level="h2" className="mb-4 hyphens-auto break-words">
                                Geltung dieser Allgemeinen Behandlungsbedingungen
                            </Heading>
                            <div className="space-y-4">
                                <Text variant="body" className="hyphens-auto break-words">
                                    Die Parteien sind sich darüber einig, dass für alle Behandlungen, jeweils die
                                    Regelungen in den vorstehenden Allgemeinen Behandlungsbedingungen gelten sollen.
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words font-medium">
                                    Systemica Institut GmbH
                                </Text>
                                <Text variant="body" className="text-secondary-text hyphens-auto break-words text-sm">
                                    Stand August 2025
                                </Text>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                {/* Section 1: Gegenstand */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Gegenstand
                    </Heading>
                    <div className="space-y-4">
                        <Text variant="body" className="hyphens-auto break-words">
                            Diese Allgemeinen Behandlungsbedingungen („ABB") gelten für die gesamte Dauer einer
                            ambulanten Therapie/ Beratung („Behandlung") zwischen Rotter & Kolleg:innen, einem Angebot
                            der Systemica Institut GmbH („Rotter & Kolleg:innen", „Systemica", „wir", „uns") und unseren
                            Patient:innen/Klient:innen („Sie", „Ihnen"). Sie gelten für bestehende wie auch für künftige
                            Behandlungen gleichermaßen, stets vorrangig vor abweichenden Bestimmungen.
                        </Text>
                        <Text variant="body" className="hyphens-auto break-words">
                            Soweit möglich verwenden wir eine geschlechterneutrale Sprache. Falls dies nicht möglich ist
                            oder sinnvoll erscheint, verwenden wir die weibliche und männliche Form. Es ist unser
                            Anliegen, dass alle Texte verständlich und flüssig lesbar sind, daher bleibt eine
                            geschlechterneutrale Sprache ein wachsender Prozess.
                        </Text>
                    </div>
                </section>

                {/* Section 2: Zustandekommen */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Zustandekommen eines Behandlungsvertrags
                    </Heading>
                    <Text variant="body" className="hyphens-auto break-words">
                        Ein Vertrag zwischen Ihnen und uns kommt konkludent, z. B. durch eine Terminvereinbarung,
                        zustande – spätestens jedoch mit Ihrer Unterzeichnung des Behandlungsvertrags.
                    </Text>
                </section>

                {/* Section 3: Behandlungskosten */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Behandlungskosten
                    </Heading>
                    <div className="space-y-4">
                        <Text variant="body" className="hyphens-auto break-words">
                            Die Kosten einer Behandlung werden wie folgt abgerechnet:
                        </Text>
                        <div className="space-y-3">
                            <div className="flex gap-3">
                                <Text variant="body" className="flex-shrink-0 font-medium">
                                    (1)
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Für Privatkrankenversicherte erfolgt die Rechnungsstellung direkt an Sie. In diesem
                                    Fall rechnen Sie mit Ihrer Versicherung ab. Die Kosten der Psychotherapie durch
                                    Rotter & Kolleg:innen werden gemäß der Gebührenordnung für Psychotherapeuten (GOP)
                                    sowie etwaiger konsentierter Abrechnungsempfehlungen zwischen der
                                    Bundespsychotherapeutenkammer (BPtK), der Bundesärztekammer (BÄK), dem Verband der
                                    Privaten Krankenversicherung und den Beihilfestellen von Bund und Ländern
                                    abgerechnet.
                                </Text>
                            </div>
                            <div className="flex gap-3">
                                <Text variant="body" className="flex-shrink-0 font-medium">
                                    (2)
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Für sonstige Versicherungsverhältnisse (z. B. im Rahmen einer Heilfürsorge) erfolgt
                                    die Abrechnung über die separaten Kostenträger. Dabei kann es zu einer Zuzahlung
                                    durch Sie kommen. Wir informieren Sie im Voraus und treffen ggf. eine individuelle
                                    Honorarvereinbarung. Sollte die Heilfürsorge einer Abrechnung widersprechen, werden
                                    Ihnen die Behandlungskosten privat in vollem Umfang in Rechnung gestellt. Ihnen
                                    bleibt ausdrücklich die Möglichkeit, eine neue truppenärztliche Verordnung
                                    einzureichen oder auf die Heilfürsorge einzuwirken, damit die Kostendeckung
                                    sichergestellt ist.
                                </Text>
                            </div>
                            <div className="flex gap-3">
                                <Text variant="body" className="flex-shrink-0 font-medium">
                                    (3)
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    Beratungs- und Therapieleistungen auf Selbstzahlerbasis (z. B. Paar- und
                                    Familientherapie) werden direkt an Sie berechnet. Die Kosten richten sich nach
                                    unserer individuell getroffenen Honorarvereinbarung.
                                </Text>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 4: Kündigung */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Kündigung des Behandlungsvertrags
                    </Heading>
                    <Text variant="body" className="hyphens-auto break-words">
                        Laufende Behandlungsverträge können jederzeit beendet werden. Die Verpflichtung zur Zahlung
                        ausstehender Gebühren entfällt hierdurch nicht (z. B. für den Anamnesefragebogen über
                        Psyscreen®, offene Behandlungskosten und das Ausfallhonorar).
                    </Text>
                </section>

                {/* Section 5: Ausfallhonorar */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Ausfallhonorar
                    </Heading>
                    <Text variant="body" className="hyphens-auto break-words">
                        Für Terminversäumnisse und kurzfristige Absagen weniger als 48 Stunden vor dem vereinbarten
                        Termin stellen wir ein Ausfallhonorar in Höhe von mindestens 120,00 € für Behandlungssitzungen,
                        ggf. zzgl. MwSt. (maximal jedoch 80 % des entgangenen Honorars zzgl. MwSt.) in Rechnung. Das
                        Ausfallhonorar wird nicht von Ihrer Versicherung oder einem anderen Kostenträger erstattet und
                        muss von Ihnen getragen werden. Ihnen steht das Recht zu, nachzuweisen, dass uns kein Schaden
                        entstanden ist.
                    </Text>
                </section>

                {/* Section 6: Schweigepflicht */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Schweigepflicht der Behandler:in / Verschwiegenheit von Patient:in/Klient:in und Angehörigen
                    </Heading>
                    <div className="space-y-3">
                        <div className="flex gap-3">
                            <Text variant="body" className="flex-shrink-0 font-medium">
                                (1)
                            </Text>
                            <Text variant="body" className="hyphens-auto break-words">
                                Die Behandler:in unterliegt der Schweigepflicht und erteilt Dritten nur dann Auskunft,
                                wenn Sie dies wünschen und die Behandler:in schriftlich von der Schweigepflicht
                                entbinden.
                            </Text>
                        </div>
                        <div className="flex gap-3">
                            <Text variant="body" className="flex-shrink-0 font-medium">
                                (2)
                            </Text>
                            <Text variant="body" className="hyphens-auto break-words">
                                Sie und Ihre Angehörigen verpflichten sich ihrerseits zur Verschwiegenheit über
                                patienten- bzw. klientenbezogene Informationen, von denen Sie zufällig Kenntnis
                                erhalten.
                            </Text>
                        </div>
                    </div>
                </section>

                {/* Section 7: Datenschutz */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Datenschutz und elektronische Datenverarbeitung
                    </Heading>
                    <div className="space-y-4">
                        <Text variant="body" className="hyphens-auto break-words">
                            Der Schutz Ihrer Daten ist uns wichtig. Alle Einzelheiten zum Datenschutz entnehmen Sie
                            bitte unserer Datenschutzinformation in Verbindung mit unseren Datenschutzerklärungen, z. B.
                            unter{" "}
                            <Link
                                href="/datenschutz"
                                className="text-secondary break-words font-medium hover:opacity-70"
                            >
                                https://rotter-kollegen.de/datenschutz
                            </Link>
                            .
                        </Text>
                        <Text variant="body" className="hyphens-auto break-words">
                            Zur effizienten Prozessgestaltung verarbeiten wir Ihre personenbezogenen Daten entsprechend
                            unserer Datenschutzinformation und Datenschutzbestimmungen, beispielsweise
                        </Text>
                        <div className="space-y-3">
                            <div className="flex gap-3">
                                <Text variant="body" className="flex-shrink-0 font-medium">
                                    (1)
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    im Rahmen unserer Abrechnung, insbesondere in unserem Praxisverwaltungssystem;
                                </Text>
                            </div>
                            <div className="flex gap-3">
                                <Text variant="body" className="flex-shrink-0 font-medium">
                                    (2)
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    im Rahmen unseres Portals, insbesondere zur Aufnahme einer Behandlung sowie zur
                                    regelmäßigen Fragebogentestung mit unserer Plattform Psyscreen®;
                                </Text>
                            </div>
                            <div className="flex gap-3">
                                <Text variant="body" className="flex-shrink-0 font-medium">
                                    (3)
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    sowie in unserer internen Dokumentationsplattform SysApp;
                                </Text>
                            </div>
                            <div className="flex gap-3">
                                <Text variant="body" className="flex-shrink-0 font-medium">
                                    (4)
                                </Text>
                                <Text variant="body" className="hyphens-auto break-words">
                                    ferner können Ihre Daten zu Abrechnungszwecken Abrechnungsdienstleistern zur
                                    Verfügung gestellt werden.
                                </Text>
                            </div>
                        </div>
                        <Text variant="body" className="hyphens-auto break-words">
                            Ihre Einwilligungen zur Datenverarbeitung können Sie jederzeit (elektronisch) widerrufen,
                            ohne dass die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung berührt wird.
                        </Text>
                        <Text variant="body" className="hyphens-auto break-words">
                            Ihre Einwilligungen – insbesondere zur Fragebogentestung/Psyscreen® und zu diagnostischen
                            Daten sowie zum Ausfallhonorar – sind Voraussetzung für Ihre Behandlung. Alle Informationen
                            dazu finden Sie in unserer Datenschutzinformation.
                        </Text>
                        <Text variant="body" className="hyphens-auto break-words">
                            Die Datenschutzinformation sowie Ihre jeweiligen Einwilligungen zur Datenverarbeitung werden
                            wesentlicher Bestandteil des Behandlungsvertrags.
                        </Text>
                    </div>
                </section>

                {/* Section 8: Forschungsklausel */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Forschungsklausel
                    </Heading>
                    <div className="space-y-4">
                        <Text variant="body" className="hyphens-auto break-words">
                            Systemica unterstützt die wissenschaftliche Psychotherapieforschung. Dies kann sowohl eigene
                            Forschungsprojekte als auch Kooperationen mit anderen Forschungseinrichtungen umfassen.
                            Hierbei werden die Bestimmungen der Datenschutz-Grundverordnung, insbesondere Artikel 89
                            Absatz 1 DSGVO, berücksichtigt.
                        </Text>
                        <Text variant="body" className="hyphens-auto break-words">
                            Weitergegebene Daten enthalten keine personenidentifizierenden Angaben, sondern
                            anonymisierte numerische Werte (z. B. Alter = 33, Geschlecht = männlich, DRAS1 = 3, DRAS2 =
                            4, …) und zugehörige Diagnosen (z. B. F33.1), die im Rahmen der Behandlung durch die
                            Therapeut:in festgelegt wurden. Ziel ist u. a. die wissenschaftliche Weiterentwicklung der
                            von uns genutzten Fragebögen.
                        </Text>
                    </div>
                </section>

                {/* Section 9: Kinder und Jugendliche */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Sonderregelungen bei der Behandlung von Kindern und Jugendlichen
                    </Heading>
                    <Text variant="body" className="hyphens-auto break-words">
                        Bei Minderjährigen muss in der Regel das Einverständnis beider Elternteile vorliegen. Mit Ihrem
                        Einverständnis zum Beginn der Behandlung als Sorgeberechtigte akzeptieren Sie diese Allgemeinen
                        Behandlungsbedingungen. Grundsätzlich obliegt es den Sorgeberechtigten, die Pflichten der
                        Patient:in/Klient:in aus dem Behandlungsvertrag zu erfüllen und deren Rechte, insbesondere nach
                        dem Patientenrechtegesetz (§ 630a bis § 630h BGB), wahrzunehmen.
                    </Text>
                </section>

                {/* Section 10: Vertragsbestandteile */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Vertragsbestandteile und Schriftformerfordernis
                    </Heading>
                    <Text variant="body" className="hyphens-auto break-words">
                        Die Anlagen „Allgemeine Informationen zur Behandlung“ und die „Vergütungsvereinbarung“ sind
                        fester Vertragsbestandteil dieser Allgemeinen Behandlungsbedingungen. Nebenabreden und
                        Änderungen eines Vertrags bedürfen zu ihrer Wirksamkeit der Schriftform nach § 126 BGB. Auf
                        dieses Erfordernis kann nur schriftlich verzichtet werden.
                    </Text>
                </section>

                {/* Section 11: Salvatorische Klausel */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Salvatorische Klausel
                    </Heading>
                    <Text variant="body" className="hyphens-auto break-words">
                        Sollten einzelne oder mehrere Bestimmungen dieser Allgemeinen Behandlungsbedingungen unwirksam
                        sein oder in Zukunft unwirksam werden, bleibt die Wirksamkeit der übrigen Bestimmungen
                        unberührt. Beide Parteien verpflichten sich, unwirksame Regelungen oder Regelungslücken durch
                        zulässige Regelungen zu ersetzen, welche Sinn und Zweck sowie dem wirtschaftlichen Interesse
                        beider Vertragsteile möglichst nahekommen.
                    </Text>
                </section>

                {/* Section 12: Geltung */}
                <section>
                    <Heading level="h2" className="mb-4 hyphens-auto break-words">
                        Geltung dieser Allgemeinen Behandlungsbedingungen
                    </Heading>
                    <div className="space-y-4">
                        <Text variant="body" className="hyphens-auto break-words">
                            Die Parteien sind sich darüber einig, dass für alle Behandlungen jeweils die Regelungen in
                            den vorstehenden Allgemeinen Behandlungsbedingungen gelten.
                        </Text>
                        <Text variant="body" className="hyphens-auto break-words font-medium">
                            Systemica Institut GmbH
                        </Text>
                        <Text variant="body" className="text-secondary-text hyphens-auto break-words text-sm">
                            Stand August 2025
                        </Text>
                    </div>
                </section>
            </div>
        </div>
    );
}
