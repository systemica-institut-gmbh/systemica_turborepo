import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Heading, Text } from "@/components/ui/typography";
import NavLink from "@/components/ui/nav-link";
import IconLink from "@/components/ui/icon-link";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const gridSectionsData = [
    {
        type: "paragraph",
        title: "Sitz der Gesellschaft",
        size: "md:text-lg",
        paragraphs: [
            <>
                <span className="flex flex-col gap-1">
                    <span>Systemica Institut GmbH</span>
                    <span>Einsteinstraße 35</span>
                    <span>89077 Ulm</span>
                </span>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Kontakt",
        size: "md:text-lg",
        paragraphs: [
            <>
                <div className="mb-4 grid gap-2 md:mb-5">
                    <div className="grid gap-1">
                        <IconLink
                            href={`tel:${seoConfig.businessInfo.telephone.replace(/\s/g, "")}`}
                            icon={Phone}
                            text={seoConfig.businessInfo.telephone}
                        />
                        <IconLink
                            href={`mailto:${seoConfig.businessInfo.email}`}
                            icon={Mail}
                            text={seoConfig.businessInfo.email}
                        />
                    </div>
                    <span>
                        <NavLink
                            href="/kontakt#terminvereinbarung"
                            text="Kontaktformular"
                            inline={true}
                            target="_self"
                        />
                    </span>
                </div>
            </>,
            <>
                Anfragen nehmen wir vorzugsweise per Email entgegen. Wenn Sie Fragen zum Datenschutz haben, schreiben
                Sie uns bitte eine E-Mail oder kontaktieren Sie uns unter den angegebenen Kontaktdaten.
            </>,
            <>
                Diese Datenschutzerklärung bietet unseren Besucher:innen einen Überblick über die Verarbeitung Ihrer
                personenbezogenen Daten nach Artikel 4 Nr. 2 der Datenschutz-Grundverordnung (DSGVO) durch die Systemica
                Institut GmbH und die Ihnen nach den datenschutzrechtlichen Regelungen zustehenden Ansprüche und Rechte.
            </>,
            <>
                Soweit möglich verwenden wir eine geschlechterneutrale Sprache. Falls dies nicht möglich ist oder
                sinnvoll erscheint, verwenden wir die weibliche und männliche Form. Es ist unser Anliegen, dass alle
                Texte verständlich und flüssig lesbar sind, daher bleibt eine geschlechterneutrale Sprache ein
                wachsender Prozess.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Geltungsbereich und Allgemeine Hinweise",
        size: "md:text-lg",
        paragraphs: [
            <>
                Diese Datenschutzerklärung gilt für das gesamte Webangebot von Systemica Kollegen, ein Angebot der
                Systemica Institut GmbH ("Systemica Kollegen", „Systemica", „wir", „uns"). Im Rahmen unseres
                Leistungsangebots erheben und verarbeiten wir personenbezogene Daten, beispielsweise bei dem Besuch
                unserer Website ab dem ersten Kontakt mit Ihnen als Besucher, für die Dauer Ihres Besuchs und mitunter
                auch darüber hinaus, beispielsweise bei einer Kontaktaufnahme. Falls für von uns angebotene Leistungen
                weitere Datenschutzerklärungen oder -informationen bestehen, beispielsweise für die Nutzung des
                Patient:innenportals oder im Rahmen einer Behandlung in unseren Ambulanzen werden Sie auf diese separat
                hingewiesen.
            </>,
            <>
                Um unseren vertraglichen und administrativen Pflichten nachzukommen, verarbeiten wir Ihre
                personenbezogenen Daten als Datenverantwortlicher, d. h. wir bestimmen den Zweck und die Art und Weise,
                wie Ihre personenbezogenen Daten verwendet und verarbeitet werden.
            </>,
            <>
                Wir respektieren Ihre Privatsphäre und setzen die Anforderungen der Datenschutz-Grundverordnung oder
                anderer geltender Bestimmungen mit großer Sorgfalt um. In der folgenden Datenschutzerklärung erläutern
                wir Ihnen, welche Daten erhoben werden und wieso dies geschieht.
            </>,
            <>
                Wir möchten zusätzlich darauf hinweisen, dass die Datenübertragung im Internet (beispielsweise bei der
                Kommunikation via Email) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz Ihrer Daten vor dem
                Zugriff Dritter ist unmöglich.
            </>,
            <>
                <span className="text-primary-text font-bold">Personenbezogene Daten</span> sind alle Informationen über
                eine identifizierte oder identifizierbare Person. Nennenswerte Beispiele für personenbezogene Daten sind
                Gesundheitsdaten, berufliche Aufzeichnungen wie Fachwissen oder Qualifikationen, berufliche Position,
                Bildungshintergrund, Geolokalisierung einer Person und Anmeldedaten.
            </>,
            <>
                <span className="text-primary-text font-bold">Datenverantwortlicher</span> ist die Stelle, die für die
                Verarbeitung personenbezogener Daten verantwortlich ist und die die Zwecke und Mittel der
                Verarbeitungstätigkeiten bestimmt.
            </>,
            <>
                <span className="text-primary-text font-bold">Auftragsverarbeiter</span> sind Stelle(n), die
                personenbezogene Daten im Auftrag des Verantwortlichen verarbeiten.
            </>,
            <>
                <span className="text-primary-text font-bold">Datenverarbeitung</span> ist ein (teil-)automatisierter
                oder manueller Vorgang der im Zusammenhang mit personenbezogenen Daten geschieht, beispielsweise die
                Nutzung, Offenlegung durch Übermittlung, Verbreitung oder anderweitiges Zurverfügungstellen, Abgleich
                oder Kombination, Einschränkung oder Löschung dieser.
            </>,
            <>
                <span className="text-primary-text font-bold">Aufsichtsbehörde</span> ist die offizielle Stelle, die für
                die Anwendung des Datenschutzrechts in dem Land, in dem wir tätig sind, zuständig ist. Es handelt sich
                um die Stelle, die Beschwerden bearbeitet, die von einer betroffenen Person oder einer Einrichtung,
                Organisation oder Vereinigung eingereicht werden.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Datenkategorien und Übersicht relevanter personenbezogener Daten",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wir erheben Ihre personenbezogenen Daten hauptsächlich direkt durch Sie. Sie geben Ihre
                personenbezogenen Daten beispielsweise bei der Erstellung Ihres Benutzerkontos in unsere Systeme ein.
            </>,
            <>
                Darüber hinaus können wir weitere personenbezogenen Daten über Sie im Rahmen der Kontaktaufnahme,
                beispielsweise durch eine Email oder von Dritten erhalten.
            </>,
            <>
                Im Rahmen unserer Geschäftsbeziehung erheben und verarbeiten wir beispielsweise die folgenden
                Informationen. Bitte beachten Sie, dass diese Liste nicht vollständig ist und in besonderen Situationen
                weitere Kategorien personenbezogener Daten erhoben werden können.
            </>,
            <>
                <ul className="list-none space-y-4">
                    <li className="flex gap-2">
                        <span className="flex-shrink-0">1.</span>
                        <div className="min-w-0 flex-1">
                            <span>Relevante personenbezogene Daten im Rahmen einer Kontaktanbahnung können sein:</span>
                            <ul className="mt-2 list-disc pl-5">
                                <li>
                                    <span className="text-primary-text font-bold">Persönliche Daten</span> wie Anrede,
                                    Titel, Vor- und Zuname, Adresse, Emailadresse und Telefonnummer, sowie alle weiteren
                                    persönlichen Angaben die Sie mit uns teilen.
                                </li>
                            </ul>
                        </div>
                    </li>
                    <li className="flex gap-2">
                        <span className="flex-shrink-0">2.</span>
                        <div className="min-w-0 flex-1">
                            <span>
                                Relevante personenbezogene Daten im Rahmen des Patient:innenportals können sein:
                            </span>
                            <ul className="mt-2 list-disc pl-5">
                                <li>
                                    <span className="text-primary-text font-bold">Persönliche Daten</span> wie Vor- und
                                    Zuname, Geburtdatum, Emailadresse, Straße, Hausnummer, Postleitzahl, Ort, Land und
                                    Verfügbarkeiten
                                </li>
                                <li>
                                    <span className="text-primary-text font-bold">Kontaktdaten wie</span> Mobiltelefon
                                    und Festnetz
                                </li>
                                <li>
                                    <span className="text-primary-text font-bold">Gesundheitsdaten</span> wie
                                    Versicherungsstatus und Behandlungsstatus
                                </li>
                            </ul>
                        </div>
                    </li>
                    <li className="flex gap-2">
                        <span className="flex-shrink-0">3.</span>
                        <div className="min-w-0 flex-1">
                            <span>
                                Relevante personenbezogene Daten im Rahmen der Fragebogentestung/Psyscreen® (Anamnese
                                und Regelbefragungen) können sein:
                            </span>
                            <ul className="mt-2 list-disc pl-5">
                                <li>
                                    <span className="text-primary-text font-bold">Persönliche Daten</span> wie Vor- und
                                    Zuname, Geburtdatum, Emailadresse, Straße, Hausnummer, Postleitzahl, Ort, Land und
                                    Verfügbarkeiten
                                </li>
                                <li>
                                    <span className="text-primary-text font-bold">Kontaktdaten wie</span> Mobiltelefon
                                    und Festnetz
                                </li>
                                <li>
                                    <span className="text-primary-text font-bold">Gesundheitsdaten</span> wie
                                    Versicherungsstatus, Behandlungsstatus, Problembereiche, Symptome, Diagnosen,
                                    Krankenkassenzugehörigkeit, Größe, Gewicht, Versicherungsangaben (beispielsweise zu
                                    Tarif, Leistung und Beitrag), Suchtmittelkonsum, Medikamentendosierung und
                                    biographische Erfahrungen
                                </li>
                            </ul>
                        </div>
                    </li>
                    <li className="flex gap-2">
                        <span className="flex-shrink-0">4.</span>
                        <div className="min-w-0 flex-1">
                            <span>Relevante personenbezogene Daten im Rahmen des Websitebesuchs können sein:</span>
                            <ul className="mt-2 list-disc pl-5">
                                <li>
                                    <span className="text-primary-text font-bold">Kommunikationsdaten</span> wie
                                    Browsertyp, Browserversion, Betriebssystem, Referrer-URL, Hostname des zugreifenden
                                    Rechners, Uhrzeit der Serveranfrage und IP-Adresse
                                </li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Zweck und rechtliche Grundlagen der Datenverarbeitung",
        size: "md:text-lg",
        paragraphs: [
            <>
                Entsprechend der DSGVO sollen personenbezogene Daten nur dann erhoben werden, wenn sie zweckgebunden
                sind und die Verarbeitung auf den Zweck beschränkt ist, für den sie erhoben wurden.
            </>,
            <>
                Im Rahmen unserer Geschäftsbeziehung können Ihre personenbezogenen Daten für die folgenden Kategorien
                von Zwecken verarbeitet werden:
            </>,
            <>
                <ul className="list-disc space-y-2 pl-5">
                    <li>
                        Erfüllung unserer gesetzlichen Verpflichtungen: Wir geben Ihre personenbezogenen Daten weiter,
                        wenn wir gesetzlich dazu verpflichtet sind, beispielsweise als Reaktion auf einen
                        Gerichtsbeschluss oder ein Gerichtsverfahren;
                    </li>
                    <li>
                        Schutz unserer Rechte und die Anderer: Wir geben Ihre personenbezogenen Daten weiter, um unsere
                        gesetzlichen Rechte zu begründen, zu schützen oder auszuüben oder um uns gegen gesetzliche
                        Ansprüche oder Forderungen zu verteidigen oder um Anforderungen des zwingend anwendbaren Rechts
                        nachzukommen.
                    </li>
                    <li>
                        Benutzerkontoerstellung und -verwaltung: Verarbeitung personenbezogener Daten zur Registrierung
                        neuer Nutzer, Authentifizierung von Benutzern bei der Anmeldung, Verwaltung von Benutzerprofilen
                        und Bereitstellung von personalisierten Inhalten.
                    </li>
                    <li>
                        Bereitstellung von Diensten und Inhalten: Verarbeitung von Daten, um den Benutzern den Zugang zu
                        Kursen, Lernmaterialien, Diskussionsforen, Bewertungen und anderen Funktionen der Plattform zu
                        ermöglichen.
                    </li>
                    <li>
                        Kommunikation und Support: Verarbeitung von Kontaktdaten und Kommunikationsinhalten, um
                        Benutzeranfragen zu beantworten, technischen Support zu bieten und über Änderungen,
                        Aktualisierungen oder Angebote zu informieren.
                    </li>
                    <li>
                        Zahlungsabwicklung und Verwaltung: Verarbeitung von Zahlungsinformationen, Rechnungsdaten und
                        Transaktionshistorie zur Abwicklung von Käufen und Rückerstattungen sowie zur Erfüllung
                        gesetzlicher Anforderungen.
                    </li>
                    <li>
                        Analyse und Verbesserung der Plattform: Verwendung von Nutzungsdaten, wie z. B. besuchte Seiten,
                        Verweildauer, Klickverhalten und technische Daten (z. B. IP-Adresse, Browser-Typ), um die
                        Plattform und deren Angebote zu optimieren und personalisieren.
                    </li>
                    <li>
                        Marketing und Werbung: Verwendung von Benutzerdaten zur gezielten Anzeige von Werbung und
                        Marketingmaterialien, sowohl auf der Plattform selbst als auch auf externen Websites und
                        sozialen Medien.
                    </li>
                    <li>
                        Sicherheit und Betrugsprävention: Verarbeitung von Daten zur Aufrechterhaltung der Sicherheit
                        der Plattform, zum Schutz vor unberechtigtem Zugriff, Missbrauch und Betrug.
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Weitergehende Datenschutzinformationen Patient:innenportal und Fragebogentestung/ Psyscreen®",
        size: "md:text-lg",
        paragraphs: [
            <>
                Für die Nutzung unseres Patient:innenportals und die zugehörige Fragebogentestung/ Psyscreen® gelten
                separate Datenschutzinformationen die wir Ihnen im Zuge der Nutzung unserer Plattform sowie im Rahmen
                der Behandlung aushändigen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Server-Log-Dateien",
        size: "md:text-lg",
        paragraphs: [
            <>
                Der Provider unserer Plattformen erhebt und speichert automatisiert Informationen, die Ihr Browser
                automatisch übermittelt.
            </>,
            <>
                Empfänger Ihrer Daten sind alle internen Stellen, die an der technischen Organisation beteiligt sind,
                dies betrifft insbesondere unsere Mitarbeiter:innen in der Organisation und IT-Administrator:innen.
            </>,
            <>
                Der externe Auftragsverarbeiter ist die Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen,
                E-Mail:{" "}
                <Link
                    href="mailto:info@hetzner.com"
                    className="text-orange-accent break-words font-medium transition-colors hover:opacity-70"
                >
                    info@hetzner.com
                </Link>
                , Website:{" "}
                <Link
                    href={"https://www.hetzner.com"}
                    target="_blank"
                    className="text-orange-accent break-words font-medium transition-colors hover:opacity-70"
                >
                    www.hetzner.com
                </Link>{" "}
                gemäß Artikel 28 DSGVO.
            </>,
            <>
                Die Daten bleiben in der Regel temporär gespeichert, solange dies für den Plattformbesuch erforderlich
                ist. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
            </>,
            <>
                Grundlage für die Datenverarbeitung ist Artikel 6 Absatz 1 b) DSGVO, welcher die Verarbeitung von Daten
                zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Dia/ Systemisch-konstruktivistische Psychodiagnostik",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wenn Sie in unseren Ambulanzen behandelt werden, steht Ihnen in der Regel die Nutzung unserer Plattform
                (Dia) zur Erstellung systemisch-konstruktivistischer Psychodiagnostiken zur Verfügung. Die Nutzung
                dieser Plattform ist für Sie immer freiwillig.
            </>,
            <>
                Empfänger Ihrer Daten sind in der Regel Ihre Therapeut:in sowie alle internen Stellen, die mit der
                Betreuung der Plattformen beauftragt sind, dies betrifft insbesondere unsere Mitarbeiter:innen in der
                Organisation, andere Behandler:innen, Supervisor:innen und IT-Administrator:innen.
            </>,
            <>
                Die Aufbewahrungsfrist der verarbeiteten Daten beträgt 30 Tage. Anschließend werden die Daten
                automatisch gelöscht. Davon unbenommen können die Psychodiagnostiken in unserem Praxisverwaltungssystem
                dokumentiert werden. Diesbezüglich können andere Aufbewahrungsfristen gelten.
            </>,
            <>
                Die Verarbeitung der übermittelten Daten erfolgt ausschließlich auf Grundlage Ihrer Einwilligung gemäß
                Artikel 6 Absatz 1 a) DSGVO.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Umfrage zum Therapieerfolg",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wenn Sie an unserer Umfrage zum Therapieerfolg teilnehmen, werden Ihre Angaben aus dem Anfrageformular
                inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung Ihrer Anfrage und für den Fall
                von Anschlussfragen gespeichert.
            </>,
            <>
                Empfänger Ihrer Daten sind abhängig vom Postfach alle internen Stellen, die mit der Betreuung des
                Postfaches beauftragt sind, dies betrifft insbesondere unsere Mitarbeiter:innen in der Organisation und
                IT-Administrator:innen.
            </>,
            <>
                Alle personengebundenen Daten der elektronischen Kommunikation werden unmittelbar nach Auswertung Ihrer
                Evaluation gelöscht. Selbstverständlich können Sie auch anonym an unserer Umfrage zum Therapieerfolg
                teilnehmen.
            </>,
            <>
                Die Verarbeitung der in das Kontaktformular eingegebenen oder per Email übermittelten Daten erfolgt
                ausschließlich auf Grundlage von Artikel 6 Absatz 1 f) DSGVO, da wir ein berechtigtes Interesse daran
                haben, Ihre Therapie so erfolgreich wie möglich zu gestalten.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Kontaktformular und Email",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wenn Sie uns über ein Kontaktformular oder per Email Anfragen zukommen lassen, werden Ihre Angaben aus
                dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung Ihrer
                Anfrage und für den Fall von Anschlussfragen gespeichert.
            </>,
            <>
                Empfänger Ihrer Daten sind abhängig vom Postfach alle internen Stellen, die mit der Betreuung des
                Postfaches beauftragt sind, dies betrifft insbesondere unsere Mitarbeiter:innen in der Organisation,
                Behandler:innen und IT-Administrator:innen.
            </>,
            <>
                Die Daten bleiben gespeichert, solange dies für die Durchführung der Kommunikation oder unseren daraus
                hervorgehenden Pflichten erforderlich ist. Alle personengebundenen Daten der elektronischen
                Kommunikation werden soweit möglich auf Anfrage hin gelöscht, falls dem keine gesetzlichen
                Aufbewahrungspflichten entgegenstehen. Die Aufbewahrungsfrist der verarbeiteten Daten beträgt 30 Jahre.
            </>,
            <>
                Die Verarbeitung der in das Kontaktformular eingegebenen oder per Email übermittelten Daten erfolgt
                ausschließlich auf Grundlage von Artikel 6 Absatz 1 b) DSGVO, der die Verarbeitung von Daten zur
                Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Allgemeine Informationen zu Cookies",
        size: "md:text-lg",
        paragraphs: [
            <>
                Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr Browser speichert.
                Cookies können dazu verwendet werden unser Angebot nutzerfreundlicher, effektiver und sicherer zu
                machen. Beispielsweise indem Sie sich nicht mehrmals einloggen müssen.
            </>,
            <>
                Die meisten der von uns verwendeten Cookies sind so genannte "Session-Cookies" und werden im Fall
                unserer Website im Anschluss an Ihren Besuch automatisch gelöscht. Andere Cookies bleiben auf Ihrem
                Endgerät gespeichert bis Sie diese löschen. Diese Cookies ermöglichen es uns, Ihren Browser beim
                nächsten Besuch wiederzuerkennen.
            </>,
            <>
                Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und
                Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder auch generell
                ausschließen sowie das automatische Löschen von Cookies beim Schließen des Browsers aktivieren.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Google Analytics",
        size: "md:text-lg",
        paragraphs: [
            <>
                Unsere Plattform kann auch Cookies von Google Analytics nutzen. Google Analytics ist ein Angebot von
                Google Ireland Limited, Google Building Gordon House, 4 Barrow St, Grand Canal Dock, Dublin 4, D04 V4X7,
                Irland.
            </>,
            <>
                Die von Google Analytics verwendeten Cookies sowie die durch diese erzeugten Informationen über Ihre
                Benutzung unserer Webangebote werden in der Regel an einen Server von Google in den USA übertragen und
                dort gespeichert.
            </>,
            <>Die Daten bleiben in der Regel längstens für 2 Jahre seit Ihrem letzten Besuch gespeichert.</>,
            <>
                Die Speicherung von Cookies von Google Analytics erfolgt auf Grundlage von Artikel 6 Absatz 1 f) DSGVO,
                da wir ein berechtigtes Interesse an der Analyse Ihres Verhaltens auf unseren Webangeboten haben, um
                diese zu optimieren.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "IP Anonymisierung",
        paragraphs: [
            <>
                Auf unseren Webangeboten verwenden wir die Funktion IP Anonymisierung. Dadurch wird Ihre IP-Adresse von
                Google innerhalb von Mitgliedstaaten der Europäischen Union oder in anderen Vertragsstaaten des
                Abkommens über den Europäischen Wirtschaftsraum vor der Übermittlung in die USA gekürzt. Nur in
                Ausnahmefällen wird die volle IP-Adresse an einen Server von Google in den USA übertragen und dort
                gekürzt. In unserem Auftrag wird Google diese Informationen benutzen, um Ihre Nutzung unserer
                Webangebote auszuwerten, beispielsweise um Reports über die Websiteaktivitäten zusammenzustellen und um
                weitere mit der Websitenutzung und der Internetnutzung verbundene Dienstleistungen gegenüber uns zu
                erbringen. Die im Rahmen von Google Analytics von Ihrem Browser übermittelte IP-Adresse wird nicht mit
                anderen Daten von Google zusammengeführt.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Browser Plugin",
        paragraphs: [
            <>
                Sie können die Speicherung der Cookies durch eine entsprechende Einstellung Ihrer Browser-Software
                verhindern; wir weisen Sie jedoch darauf hin, dass Sie in diesem Fall gegebenenfalls nicht sämtliche
                Funktionen unserer Webangebote vollumfänglich nutzen können. Sie können darüber hinaus die Erfassung der
                durch den Cookie erzeugten und auf Ihre Nutzung unserer Webangebote bezogenen Daten (inkl. Ihrer
                IP-Adresse) an Google sowie die Verarbeitung dieser Daten durch Google verhindern, indem Sie das unter
                dem folgenden Link verfügbare Browser-Plugin herunterladen und installieren:{" "}
                <Link
                    href={"https://tools.google.com/dlpage/gaoptout?hl=de"}
                    className="text-orange-accent break-words font-medium transition-colors hover:opacity-70"
                >
                    https://tools.google.com/dlpage/gaoptout?hl=de
                </Link>
                .
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Demografische Merkmale bei Google Analytics",
        paragraphs: [
            <>
                Unsere Webangebote nutzen die "demografische Merkmale"-Funktion von Google Analytics. Dadurch können
                Berichte erstellt werden, die Aussagen zu Alter, Geschlecht und Interessen der Seitenbesucher enthalten.
                Diese Daten stammen aus interessenbezogener Werbung von Google sowie aus Besucherdaten von
                Drittanbietern. Diese Daten können keiner bestimmten Person zugeordnet werden. Sie können diese Funktion
                jederzeit über die Anzeigeneinstellungen in Ihrem Google-Konto deaktivieren oder die Erfassung Ihrer
                Daten durch Google Analytics wie im Punkt "Widerspruch gegen Datenerfassung" dargestellt generell
                untersagen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Google Tag Manager",
        size: "md:text-lg",
        paragraphs: [
            <>Unsere Webangebote verwenden den Google Tag Manager.</>,
            <>
                Mit dem Google Tag Manager können sogenannte Tags für Websites über eine Oberfläche verwaltet werden.
                Der Google Tool Manager implementiert lediglich Tags. Es werden keine Cookies eingesetzt und es werden
                keine personenbezogenen Daten erfasst. Der Google Tool Manager löst andere Tags aus, die wiederum
                gegebenenfalls Daten erfassen. Der Google Tag Manager greift jedoch nicht auf diese Daten zu. Wurde auf
                Domain- oder Cookie-Ebene eine Deaktivierung vorgenommen, so bleibt sie für alle Tracking-Tags bestehen,
                insofern diese mit dem Google Tag Manager implementiert werden.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Allgemeine Hinweise zur Dauer der Datenaufbewahrung",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wir bewahren Ihre personenbezogenen Daten so lange auf, wie dies zum Zweck der Datenverarbeitung
                erforderlich ist. Für einige Aktivitäten ist zudem gesetzlich vorgeschrieben, die Daten für einen
                bestimmten Aufbewahrungszeitraum aufzubewahren. Wir sind beispielsweise verpflichtet, Abrechnungsdaten
                10 Jahre lang aufzubewahren.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Allgemeine Hinweise zu den Empfänger:innen Ihrer personenbezogenen Daten",
        size: "md:text-lg",
        paragraphs: [
            <>Der Zugriff auf Ihre Daten ist auf autorisierte und qualifizierte Personen beschränkt.</>,
            <>
                Wir geben Ihre personenbezogenen Daten nicht weiter, außer wenn dies für die Durchführung des Vertrages
                sowie zur Erfüllung gesetzlicher Verpflichtungen erforderlich ist. Zur Erfüllung der oben beschriebenen
                Zwecke können wir einige Ihrer personenbezogenen Daten an Dritte wie Zahlungsdienstleister,
                Drittanbieter von Software, beispielsweise für die Buchhaltung oder auch öffentliche Einrichtungen und
                Behörden weitergeben.
            </>,
            <>
                Wir achten darauf, die Vertraulichkeit Ihrer personenbezogenen Daten zu gewährleisten. Aus diesem Grund
                haben diese Auftragsverarbeiter nur begrenzten Zugriff auf Ihre Daten und sollten diese nur für den
                Zweck ihrer Aufgabe verarbeiten.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Ihre Betroffenenrechte",
        size: "md:text-lg",
        paragraphs: [
            <>Unter den angegebenen Kontaktdaten können Sie uns gegenüber jederzeit die folgenden Rechte ausüben.</>,
        ],
    },
    {
        type: "paragraph",
        title: "Widerspruch gegen die Verarbeitung Ihrer Daten",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wenn wir Ihre personengebundenen Daten für unsere berechtigten Interessen verarbeiten, können Sie
                jederzeit Widerspruch einlegen. Wir werden Ihre Anfrage prüfen und wenn für uns keine zwingenden
                Interessen bestehen, die Daten weiter zu verarbeiten, werden wir die Verarbeitung für diese Zwecke
                einstellen. Wenn wir der Ansicht sind, dass unsere zwingenden Interessen Ihr Recht auf Datenschutz
                überwiegen, werden wir Sie darüber aufklären. Sie haben jederzeit das Recht, unserer Verwendung Ihrer
                Daten für Marketingzwecke zu widersprechen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Auskunft über Ihre gespeicherten Daten und deren Verarbeitung",
        size: "md:text-lg",
        paragraphs: [
            <>
                Sie haben das Recht zu erfahren, welche personenbezogenen Daten wir über Sie verarbeiten. Als solches
                können Sie die Offenlegung der von der Verarbeitung betroffenen Daten und eine Kopie der verarbeiteten
                Informationen erhalten.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Berichtigung unrichtiger personenbezogener Daten",
        size: "md:text-lg",
        paragraphs: [
            <>Das Recht, Ihre Informationen zu überprüfen und deren Berichtigung zu verlangen.</>,
            <>
                Wenn Sie feststellen, dass wir ungenaue oder veraltete Informationen verarbeiten, können Sie die
                Richtigkeit Ihrer Informationen überprüfen und/oder verlangen, dass sie aktualisiert oder korrigiert
                werden, sofern dies möglich ist.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Einschränkung der Datenverarbeitung, sofern Ihre Daten aufgrund gesetzlicher Pflichten noch nicht gelöscht werden dürfen",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wenn Sie die Richtigkeit Ihrer Daten bestreiten, glauben, dass wir sie unrechtmäßig verarbeiten, oder
                Sie der Verarbeitung widersprechen möchten, haben Sie das Recht, zur vorübergehenden Forderung der
                Einstellung der Datenverarbeitung, um zu überprüfen, ob diese konsistent war. Dies wird als
                Einschränkung der Verarbeitung bezeichnet. Wir verwenden Ihre Daten nicht mehr, bis wir Ihnen den
                Nachweis der rechtmäßigen Verarbeitung erbringen können.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Löschung Ihrer personenbezogenen Daten",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wenn wir nicht verpflichtet sind, die Daten zur Einhaltung gesetzlicher Vorschriften aufzubewahren, und
                Ihre Daten nicht im Rahmen eines aktiven Vertrags oder Anspruchs benötigt werden, werden wir Ihre Daten
                auf Ihre Anfrage hin entfernen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Datenübertragbarkeit, sofern Sie in die Datenverarbeitung eingewilligt haben oder einen Vertrag mit uns abgeschlossen haben",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wenn wir Ihre personenbezogenen Daten auf der Rechtsgrundlage einer von Ihnen erteilten Einwilligung
                oder aufgrund der Notwendigkeit zur Vertragserfüllung verarbeiten, können wir Ihre Daten auf Ihren
                Wunsch hin Ihnen oder einer Organisation Ihrer Wahl zur Verfügung stellen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Ihre Einwilligung widerrufen",
        size: "md:text-lg",
        paragraphs: [
            <>
                Wenn die Verarbeitung auf Ihrer Einwilligung beruht, können Sie Ihre Einwilligung jederzeit widerrufen.
                Der Widerruf der Einwilligung berührt nicht die Gültigkeit unserer vorherigen Verarbeitung Ihrer
                personenbezogenen Daten gemäß DSGVO Art. 7.3.
            </>,
            <>
                Wir sind verpflichtet, innerhalb eines Monats auf Ihre Anfrage zu antworten, es sei denn, Ihre Anfrage
                ist komplex. In diesem Fall können wir die Bearbeitung Ihrer Anfrage auf bis zu drei Monate verlängern.
                Sollte dies erforderlich sein, teilen wir Ihnen den Grund mit.
            </>,
            <>
                Falls Sie der Meinung sind, dass unsere Verwendung personenbezogener Daten Ihre Rechte verletzt, falls
                Sie mit einer Antwort, die Sie erhalten haben, unzufrieden sind oder wenn wir nicht innerhalb eines
                Monats geantwortet haben, haben Sie das Recht, eine Beschwerde bei der zuständigen Datenschutzbehörde
                einzureichen.
            </>,
            <>
                Verfügbare Behörden in Europa finden Sie hier:{" "}
                <Link
                    href={"https://edpb.europa.eu/about-edpb/board/members_en"}
                    className="text-orange-accent break-words font-medium transition-colors hover:opacity-70"
                >
                    https://edpb.europa.eu/about-edpb/board/members_en
                </Link>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Änderung unserer Datenschutzbestimmungen",
        size: "md:text-lg",
        paragraphs: [
            <>
                Diese Datenschutzerklärung kann unter Berücksichtigung der Entwicklung unserer Prozesse, des geltenden
                Rechts oder offizieller Richtlinien zum Datenschutz überprüft, ergänzt oder korrigiert werden. Wir
                werden Sie nur proaktiv über wichtige relevante Änderungen informieren. Es gilt immer die jeweils
                aktuelle Fassung unserer Datenschutzerklärung.
            </>,
        ],
    },
];

const seoData = createSEO({
    title: "Datenschutz-Bestimmungen von Systemica Kollegen.",
    description:
        "Datenschutz der Privatpraxis für Psychotherapie, Beratung und Coaching von Systemica Kollegen in Ulm, Stuttgart und Karlsruhe.",
    canonical: `${seoConfig.siteUrl}/datenschutz`,
    robots: "index, follow",
    openGraph: {
        title: "Datenschutz-Bestimmungen von Systemica Kollegen.",
        description:
            "Datenschutz der Privatpraxis für Psychotherapie, Beratung und Coaching von Systemica Kollegen in Ulm, Stuttgart und Karlsruhe.",
        type: "website",
        url: `${seoConfig.siteUrl}/datenschutz`,
    },
    twitter: {
        card: "summary",
        title: "Datenschutz-Bestimmungen von Systemica Kollegen.",
        description:
            "Datenschutz der Privatpraxis für Psychotherapie, Beratung und Coaching von Systemica Kollegen in Ulm, Stuttgart und Karlsruhe.",
        site: seoConfig.twitter.site,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}/datenschutz#webpage`,
            url: `${seoConfig.siteUrl}/datenschutz`,
            name: "Datenschutz-Bestimmungen von Systemica Kollegen.",
            description:
                "Datenschutz der Privatpraxis für Psychotherapie, Beratung und Coaching von Systemica Kollegen in Ulm, Stuttgart und Karlsruhe.",
            isPartOf: {
                "@type": "WebSite",
                url: seoConfig.siteUrl,
                name: seoConfig.businessInfo.name,
            },
            about: {
                "@type": "Thing",
                name: "Privacy Policy",
                description: "Data protection declaration according to GDPR",
            },
            publisher: {
                "@type": "Organization",
                name: "Systemica Institut GmbH",
                alternateName: "Systemica Kollegen",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                    addressRegion: "Baden-Württemberg",
                },
            },
            dateModified: new Date().toISOString(),
            inLanguage: "de-DE",
            genre: "Privacy Policy",
        },
        {
            "@context": "https://schema.org",
            "@type": "PrivacyPolicy",
            "@id": `${seoConfig.siteUrl}/datenschutz#privacypolicy`,
            url: `${seoConfig.siteUrl}/datenschutz`,
            name: "Datenschutzerklärung",
            description: "Comprehensive privacy policy compliant with GDPR and German data protection laws",
            publisher: {
                "@type": "MedicalBusiness",
                name: "Systemica Institut GmbH",
                alternateName: "Systemica Kollegen",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                email: seoConfig.businessInfo.email,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                },
                areaServed: [
                    { "@type": "City", name: "Stuttgart" },
                    { "@type": "City", name: "Karlsruhe" },
                    { "@type": "City", name: "Ulm" },
                ],
                serviceType: "Private Psychotherapy",
            },
            applicableJurisdiction: { "@type": "Country", name: "Germany" },
            cookiePolicy: `${seoConfig.siteUrl}/datenschutz#cookies`,
        },
        {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${seoConfig.siteUrl}#organization`,
            name: "Systemica Institut GmbH",
            alternateName: "Systemica Kollegen",
            url: seoConfig.siteUrl,
            telephone: seoConfig.businessInfo.telephone,
            email: seoConfig.businessInfo.email,
            address: {
                "@type": "PostalAddress",
                streetAddress: "Einsteinstraße 35",
                addressLocality: "Ulm",
                postalCode: "89077",
                addressCountry: "DE",
                addressRegion: "Baden-Württemberg",
            },
            serviceType: "Private Psychotherapy",
            hasPolicy: [
                { "@type": "PrivacyPolicy", url: `${seoConfig.siteUrl}/datenschutz` },
                { "@type": "TermsOfService", url: `${seoConfig.siteUrl}/allgemeine-behandlungsbedingungen` },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Datenschutzerklärung",
                    item: `${seoConfig.siteUrl}/datenschutz`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

export default function DatenschutzerklaerungPage() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <main className="min-h-screen bg-white">
                {/* Main Title */}
                <div className="pb-16 pt-12 text-center md:pb-20 md:pt-16">
                    <Heading level="h1" weight="bold" className="font-playfair text-primary-text text-4xl md:text-5xl">
                        Datenschutzerklärung
                    </Heading>
                </div>

                {/* Content */}
                <section className="w-full bg-white pt-0 pb-14 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    {/* Desktop Content */}
                    <div className="hidden md:block">
                        <div className="space-y-8">
                        {gridSectionsData.map((section, index) => {
                            if (section.type === "paragraph") {
                                const isGoogleAnalyticsSubsection =
                                    section.title === "IP Anonymisierung" ||
                                    section.title === "Browser Plugin" ||
                                    section.title === "Demografische Merkmale bei Google Analytics";

                                return (
                                    <section key={index} className="space-y-4">
                                        <Heading
                                            level={isGoogleAnalyticsSubsection ? "h4" : "h2"}
                                            className={`mb-4 break-words hyphens-auto ${section.size || ""} ${
                                                isGoogleAnalyticsSubsection ? "underline" : ""
                                            }`}
                                        >
                                            {section.title}
                                        </Heading>
                                        <div className="space-y-4">
                                            {section.paragraphs.map((paragraph, pIndex) => (
                                                <Text
                                                    key={pIndex}
                                                    variant="legal"
                                                    className="break-words leading-relaxed hyphens-auto"
                                                    as="div"
                                                >
                                                    {paragraph}
                                                </Text>
                                            ))}
                                        </div>
                                    </section>
                                );
                            }
                            return null;
                        })}
                        </div>
                    </div>

                    {/* Mobile Content */}
                    <div className="relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] w-screen px-8 py-0 md:hidden">
                        <div className="space-y-8">
                        {gridSectionsData.map((section, index) => {
                            if (section.type === "paragraph") {
                                const isGoogleAnalyticsSubsection =
                                    section.title === "IP Anonymisierung" ||
                                    section.title === "Browser Plugin" ||
                                    section.title === "Demografische Merkmale bei Google Analytics";

                                return (
                                    <section key={index} className="space-y-4">
                                        <Heading
                                            level={isGoogleAnalyticsSubsection ? "h4" : "h2"}
                                            className={`mb-4 break-words hyphens-auto ${section.size || ""} ${
                                                isGoogleAnalyticsSubsection ? "underline" : ""
                                            }`}
                                        >
                                            {section.title}
                                        </Heading>
                                        <div className="space-y-4">
                                            {section.paragraphs.map((paragraph, pIndex) => (
                                                <Text
                                                    key={pIndex}
                                                    variant="legal"
                                                    className="break-words leading-relaxed hyphens-auto"
                                                    as="div"
                                                >
                                                    {paragraph}
                                                </Text>
                                            ))}
                                        </div>
                                    </section>
                                );
                            }
                            return null;
                        })}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
