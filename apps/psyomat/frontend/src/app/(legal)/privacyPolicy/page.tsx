import { RedRightArrowIcon } from "@utils/svg";
import type { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
    title: "Datenschutz - Psyomat",
    description:
        "Datenschutzerklärung für Psy-o-mat® - Informationen über die Erhebung, Verarbeitung und Nutzung Ihrer personenbezogenen Daten.",
    keywords: "datenschutz, privacy, psy-o-mat, datenschutzerklärung",
    openGraph: {
        title: "Datenschutz - Psyomat",
        description:
            "Datenschutzerklärung für Psy-o-mat® - Informationen über die Erhebung, Verarbeitung und Nutzung Ihrer personenbezogenen Daten.",
        type: "website",
        url: "/datenschutz",
    },
    twitter: {
        card: "summary_large_image",
        title: "Datenschutz - Psyomat",
        description:
            "Datenschutzerklärung für Psy-o-mat® - Informationen über die Erhebung, Verarbeitung und Nutzung Ihrer personenbezogenen Daten.",
    },
};

const PrivacyPolicy = () => {
    return (
        <div className="m-auto max-w-[1440px] pt-[38px] md:pt-[53px]">
            <div className="p-[31px_16px_40px_16px] md:p-[31px_0px_120px_56px]">
                <div>
                    <div className="mb-[32px]">
                        <h1 className="text-[28px] font-bold leading-[36px] text-[#282828] md:text-[36px] md:leading-[47px]">
                            Datenschutzerklärung
                        </h1>
                        <h3 className="mt-[16px] text-base font-bold leading-[24px] text-[#282828]">Dominik Rotter</h3>
                        <p className="text-base font-normal leading-[24px] text-[#646464] md:mt-[8px]">
                            Einsteinstraße 35
                            <br />
                            89077 Ulm
                        </p>
                    </div>
                    <h1 className="text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Kontakt
                    </h1>
                    <Link
                        href="mailto:hallo@psyomat.de"
                        className="mt-2 flex max-w-[420px] items-center gap-[5px] text-base font-medium leading-[24px] text-[#EA3B4A] hover:text-[#EA3B4A]"
                    >
                        hallo@psyomat.de
                    </Link>
                    <Link
                        href="/kontakt"
                        className="mt-2 flex max-w-[420px] items-center gap-[5px] text-base font-medium leading-[23px] text-[#EA3B4A]"
                    >
                        Kontaktformular
                        <RedRightArrowIcon />
                    </Link>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Anfragen nehmen wir vorzugsweise per Email entgegen. Wenn Sie Fragen zum Datenschutz haben,
                        schreiben Sie uns bitte eine E-Mail oder kontaktieren Sie uns unter den angegebenen
                        Kontaktdaten.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Diese Datenschutzerklärung bietet unseren Besucher:innen einen Überblick über die Verarbeitung
                        Ihrer personenbezogenen Daten nach Artikel 4 Nr. 2 der Datenschutz-Grundverordnung (DGSVO) durch
                        den Psy-o-mat® und die Ihnen nach den datenschutzrechtlichen Regelungen zustehenden Ansprüche
                        und Rechte.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Soweit möglich verwenden wir eine geschlechterneutrale Sprache. Falls dies nicht möglich ist
                        oder sinnvoll erscheint, verwenden wir die weibliche und männliche Form. Es ist unser Anliegen,
                        dass alle Texte verständlich und flüssig lesbar sind, daher bleibt eine geschlechterneutrale
                        Sprache ein wachsender Prozess.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold text-[#282828] md:text-[28px]">
                        Geltungsbereich und Allgemeine Hinweise
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Diese Datenschutzerklärung gilt für die gesamte Webapplikation (“Psy-o-mat®”, “wir”, “uns”).
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Im Rahmen unseres Leistungsangebots erheben und verarbeiten wir personenbezogene Daten,
                        beispielsweise bei dem Besuch unserer Website ab dem ersten Kontakt mit Ihnen als Besucher, für
                        die Dauer Ihres Besuchs und mitunter auch darüber hinaus, beispielsweise bei einer
                        Kontaktaufnahme.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Um unseren vertraglichen und administrativen Pflichten nachzukommen, verarbeiten wir Ihre
                        personenbezogenen Daten als Datenverantwortlicher, d. h. wir bestimmen den Zweck und die Art und
                        Weise, wie Ihre personenbezogenen Daten verwendet und verarbeitet werden.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir respektieren Ihre Privatsphäre und setzen die Anforderungen der Datenschutz-Grundverordnung
                        oder anderer geltender Bestimmungen mit großer Sorgfalt um. In der folgenden
                        Datenschutzerklärung erläutern wir Ihnen, welche Daten erhoben werden und wieso dies geschieht.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir möchten zusätzlich darauf hinweisen, dass die Datenübertragung im Internet (beispielsweise
                        bei der Kommunikation via Email) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz Ihrer
                        Daten vor dem Zugriff Dritter ist unmöglich.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        <span className="font-bold text-[#282828]">Personenbezogene Daten</span> sind alle Informationen
                        über eine identifizierte oder identifizierbare Person. Nennenswerte Beispiele für
                        personenbezogene Daten sind Gesundheitsdaten, berufliche Aufzeichnungen wie Fachwissen oder
                        Qualifikationen, berufliche Position, Bildungshintergrund, Geolokalisierung einer Person und
                        Anmeldedaten.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        <span className="font-bold text-[#282828]">Betroffene Person</span> ist eine Person, deren
                        personenbezogene Daten verarbeitet werden.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        <span className="font-bold text-[#282828]">Datenverantwortlicher</span> ist die Stelle, die für
                        die Verarbeitung personenbezogener Daten verantwortlich ist und die die Zwecke und Mittel der
                        Verarbeitungstätigkeiten bestimmt.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        <span className="font-bold text-[#282828]">Auftragsdatenverarbeiter</span> sind Stelle(n), die
                        personenbezogene Daten im Auftrag des Verantwortlichen verarbeitet.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        <span className="font-bold text-[#282828]">Datenverarbeitung</span> ist ein
                        (teil-)automatisierter oder manueller Vorgang der im Zusammenhang mit personenbezogenen Daten
                        geschieht, beispielsweise die Nutzung, Offenlegung durch Übermittlung, Verbreitung oder
                        anderweitiges Zurverfügungstellen, Abgleich oder Kombination, Einschränkung oder Löschung
                        dieser.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        <span className="font-bold text-[#282828]">Aufsichtsbehörde</span> ist die offizielle Stelle,
                        die für die Anwendung des Datenschutzrechts in dem Land, in dem wir tätig sind, zuständig ist.
                        Es handelt sich um die Stelle, die Beschwerden bearbeitet, die von einer betroffenen Person oder
                        einer Einrichtung, Organisation oder Vereinigung eingereicht werden
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold text-[#282828] md:text-[28px]">
                        Datenkategorien und Übersicht relevanter personenbezogener Daten
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir erheben Ihre personenbezogenen Daten hauptsächlich direkt durch Sie. Sie geben Ihre
                        personenbezogenen Daten beispielsweise bei der Ausführung unserer Psy-o-mat - Plattform an.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Darüber hinaus können wir weitere personenbezogenen Daten über Sie im Rahmen der
                        Kontaktaufnahme, beispielsweise durch eine Email oder von Dritten erhalten.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Im Rahmen unserer Geschäftsbeziehung erheben und verarbeiten wir beispielsweise die folgenden
                        Informationen. Bitte beachten Sie, dass diese Liste nicht vollständig ist und in besonderen
                        Situationen weitere Kategorien personenbezogener Daten erhoben werden können.
                    </p>
                    <ol className="m-[16px_0px_24px_24px] list-decimal" type="1">
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Relevante personenbezogene Daten im Rahmen einer Kontaktanbahnung können sein:
                        </li>
                        <ul className="m-[0px_0px_24px_24px] list-disc">
                            <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                                <span className="font-bold text-[#282828]">Persönliche Daten</span> wie Anrede, Titel,
                                Vor- und Zuname, Adresse, Emailadresse und Telefonnummer, sowie alle weiteren
                                persönlichen Angaben die Sie mit uns teilen
                            </li>
                        </ul>
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Relevante personenbezogene Daten im Rahmen des Websitebesuchs können sein:
                        </li>
                        <ul className="m-[0px_0px_24px_24px] list-disc">
                            <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                                <span className="font-bold text-[#282828]">Kommunikationsdaten</span> wie Browsertyp,
                                Browserversion, Betriebssystem, Referrer-URL, Hostname des zugreifenden Rechners,
                                Uhrzeit der Serveranfrage und IP-Adresse
                            </li>
                        </ul>
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Relevante personenbezogene Daten im Rahmen der Psy-o-mat® - Plattform können sein:
                        </li>
                        <ul className="m-[0px_0px_24px_24px] list-disc">
                            <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                                <span className="font-bold text-[#282828]">Persönliche Daten</span> wie Geschlecht, Vor-
                                und Zuname, Geburtdatum, Emailadresse, Straße, Hausnummer, Postleitzahl, Ort und Land
                            </li>
                            <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                                <span className="font-bold text-[#282828]">Kontaktdaten</span> wie Telefon
                            </li>
                        </ul>
                    </ol>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold text-[#282828] md:text-[28px]">
                        Zweck und rechtliche Grundlagen der Datenverarbeitung
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Entsprechend der DSGVO sollen personenbezogene Daten nur dann erhoben werden, wenn sie
                        zweckgebunden sind und die Verarbeitung auf den Zweck beschränkt ist, für den sie erhoben
                        wurden.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Im Rahmen unserer Geschäftsbeziehung können Ihre personenbezogenen Daten für die folgenden
                        Kategorien von Zwecken verarbeitet werden:
                    </p>
                    <ul className="m-[16px_0px_24px_24px] list-disc">
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Erfüllung unserer gesetzlichen Verpflichtungen: Wir geben Ihre personenbezogenen Daten
                            weiter, wenn wir gesetzlich dazu verpflichtet sind, beispielsweise als Reaktion auf einen
                            Gerichtsbeschluss oder ein Gerichtsverfahren;
                        </li>
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Schutz unserer Rechte und die Anderer: Wir geben Ihre personenbezogenen Daten weiter, um
                            unsere gesetzlichen Rechte zu begründen, zu schützen oder auszuüben oder um uns gegen
                            gesetzliche Ansprüche oder Forderungen zu verteidigen oder um Anforderungen des zwingend
                            anwendbaren Rechts nachzukommen.
                        </li>
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Bereitstellung von Diensten und Inhalten: Verarbeitung von Daten, um den Benutzern den
                            Zugang zu Kursen, Lernmaterialien, Diskussionsforen, Bewertungen und anderen Funktionen der
                            Plattform zu ermöglichen.
                        </li>
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Kommunikation und Support: Verarbeitung von Kontaktdaten und Kommunikationsinhalten, um
                            Benutzeranfragen zu beantworten, technischen Support zu bieten und über Änderungen,
                            Aktualisierungen oder Angebote zu informieren.
                        </li>
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Analyse und Verbesserung der Plattform: Verwendung von Nutzungsdaten, wie z. B. besuchte
                            Seiten, Verweildauer, Klickverhalten und technische Daten (z. B. IP-Adresse, Browser-Typ),
                            um die Plattform und deren Angebote zu optimieren und personalisieren.
                        </li>
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Marketing und Werbung: Verwendung von Benutzerdaten zur gezielten Anzeige von Werbung und
                            Marketingmaterialien, sowohl auf der Plattform selbst als auch auf externen Websites und
                            sozialen Medien.
                        </li>
                        <li className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                            Sicherheit und Betrugsprävention: Verarbeitung von Daten zur Aufrechterhaltung der
                            Sicherheit der Plattform, zum Schutz vor unberechtigtem Zugriff, Missbrauch und Betrug.
                        </li>
                    </ul>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold text-[#282828] md:text-[28px]">
                        Weitergehende Datenschutzinformationen
                    </h1>
                    <h2 className="font-Assistant mt-[10px] max-w-[450px] text-[20px] font-bold text-[#282828] md:text-[24px]">
                        Psy-o-mat®
                    </h2>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden
                        Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in.
                        Psychologiestudierenden und Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit Ihre
                        Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Ihre Angaben dienen
                        Ihrer Entscheidungshilfe und werden Ihnen statistisch aufbereitet am Ende der Bearbeitung zur
                        Verfügung gestellt. Zusätzlich helfen Ihre Angaben bei der wissenschaftlichen Weiterentwicklung
                        von Fragebögen.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir kooperieren für den Psy-o-mat® mit verschiedenen wissenschaftlichen Einrichtungen, unter
                        anderem mit der Universität Duisburg-Essen, genauer gesagt der Abteilung Psychologische
                        Diagnostik und Methodik, mit der die Fragebogenitems wissenschaftlich entwickelt wurden. Die von
                        Ihnen bereitgestellten Daten werden mit der Universität Duisburg-Essen oder auch anderen
                        wissenschaftlichen Trägern geteilt. Die weitergegebenen Daten umfassen dabei keine
                        personenidentifizierenden Angaben, sondern lediglich naive und sinnlose Zahlenreihen. Ziel der
                        Weitergabe dieser Forschungsdaten ist insbesondere die wissenschaftliche Weiterentwicklung, der
                        von uns genutzten Fragebögen und Fragebogenitems. Hierbei ist sichergestellt, dass die
                        weitergegebenen Daten nicht mit Ihnen in Verbindung gebracht werden können. Es werden keine
                        Informationen zu Ihrem Namen, Wohnsitz, etc. weitergegeben.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[20px] font-bold text-[#282828] md:text-[24px]">
                        Server-Log-Dateien
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Der Provider unserer Plattformen erhebt und speichert automatisiert Informationen, die Ihr
                        Browser automatisch übermittelt.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Empfänger Ihrer Daten sind alle Internen Stellen, die an technischen Organisation beteiligt
                        sind, dies betrifft insbesondere unsere Mitarbeiter:innen in der Organisation und
                        IT-Administrator:innen.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Der externe Auftragtragsdatenverarbeiter ist die Hetzner Online GmbH, Industriestr. 25, 91710
                        Gunzenhausen, E-Mail:{" "}
                        <Link
                            href="mailto:info@hetzner.com"
                            className="font-normal text-[#ea3b4a] hover:text-[#ea3b4a]"
                        >
                            info@hetzner.com
                        </Link>
                        , Website:{" "}
                        <Link href="www.hetzner.com" className="font-normal text-[#ea3b4a] hover:text-[#ea3b4a]">
                            www.hetzner.com
                        </Link>{" "}
                        gemäß Artikel 28 DSGVO, (Verarbeitung oder Nutzung personenbezogener Daten im Auftrag).
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Die Daten bleiben in der Regel temporär gespeichert, solange dies für die den Plattformbesuch
                        erforderlich ist. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht
                        vorgenommen.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Grundlage für die Datenverarbeitung ist Artikel 6 Absatz 1 b) DSGVO, welcher die Verarbeitung
                        von Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold text-[#282828] md:text-[28px]">
                        Kontaktformular und Email
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wenn Sie uns über ein Kontaktformular oder per Email Anfragen zukommen lassen, werden Ihre
                        Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                        Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen gespeichert.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Empfänger Ihrer Daten sind abhängig vom Postfach alle Internen Stellen, die mit der Betreuung
                        des Postfaches beauftragt sind.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Die Daten bleiben gespeichert, solange dies für die Durchführung der Kommunikation oder unseren
                        daraus hervorgehenden Pflichten erforderlich ist. Alle personengebundenen Daten der
                        elektronischen Kommunikation werden soweit möglich auf Anfrage hin gelöscht, falls dem keine
                        gesetzlichen Aufbewahrungspflichten entgegenstehen. Die Aufbewahrungsfrist der verarbeiteten
                        Daten beträgt 30 Jahre.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Die Verarbeitung der in das Kontaktformular eingegebenen oder per Email übermittelten Daten
                        erfolgt ausschließlich auf Grundlage von Artikel 6 Absatz 1 b) DSGVO, der die Verarbeitung von
                        Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Allgemeine Informationen zu Cookies
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr Browser
                        speichert. Cookies können dazu verwendet werden unser Angebot nutzerfreundlicher, effektiver und
                        sicherer zu machen. Beispielsweise indem Sie sich nicht mehrmals einloggen müssen.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Die meisten der von uns verwendeten Cookies sind so genannte “Session-Cookies” und werden im
                        Fall unserer Website im Anschluss an Ihren Besuch automatisch gelöscht. Andere Cookies bleiben
                        auf Ihrem Endgerät gespeichert bis Sie diese löschen. Diese Cookies ermöglichen es uns, Ihren
                        Browser beim nächsten Besuch wiederzuerkennen.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden
                        und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder auch
                        generell ausschließen sowie das automatische Löschen von Cookies beim Schliessen des Browsers
                        aktivieren.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Google Analytics
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Unsere Plattform kann auch Cookies von Google Analytics nutzen. Google Analytics ist ein Angebot
                        von Google Ireland Limited, Google Building Gordon House, 4 Barrow St, Grand Canal Dock, Dublin
                        4, D04 V4X7, Irland.{" "}
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Die Google Analytics verwendeten Cookies sowie die durch diese erzeugten Informationen über Ihre
                        Benutzung unserer Webangebote werden in der Regel an einen Server von Google in den USA
                        übertragen und dort gespeichert.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Die Daten bleiben in der Regel längstens für 2 Jahre seit Ihrem letzten Besuch gespeichert.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Die Speicherung von Cookies von Google Analytics erfolgt auf Grundlage von Artikel 6 Artikel 1
                        f) DSGVO, da wir ein berechtigtes Interesse an der Analyse Ihres Verhaltens auf unseren
                        Webangeboten haben, um diese zu optimieren.
                    </p>
                </div>

                <div>
                    <h6 className="my-[16px] block text-base font-bold underline">IP Anonymisierung</h6>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Auf unseren Webangeboten verwenden wir die Funktion IP Anonymisierung. Dadurch wird Ihre
                        IP-Adresse von Google innerhalb von Mitgliedstaaten der Europäischen Union oder in anderen
                        Vertragsstaaten des Abkommens über den Europäischen Wirtschaftsraum vor der Übermittlung in die
                        USA gekürzt. Nur in Ausnahmefällen wird die volle IP-Adresse an einen Server von Google in den
                        USA übertragen und dort gekürzt. In unserem Auftrag wird Google diese Informationen benutzen, um
                        Ihre Nutzung unserer Webangebote auszuwerten, beispielsweise um Reports über die
                        Websiteaktivitäten zusammenzustellen und um weitere mit der Websitenutzung und der
                        Internetnutzung verbundene Dienstleistungen gegenüber uns zu erbringen. Die im Rahmen von Google
                        Analytics von Ihrem Browser übermittelte IP-Adresse wird nicht mit anderen Daten von Google
                        zusammengeführt.
                    </p>
                </div>

                <div>
                    <h6 className="my-[16px] block text-base font-bold underline">Browser Plugin</h6>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Sie können die Speicherung der Cookies durch eine entsprechende Einstellung Ihrer
                        Browser-Software verhindern; wir weisen Sie jedoch darauf hin, dass Sie in diesem Fall
                        gegebenenfalls nicht sämtliche Funktionen unserer Webangebote vollumfänglich nutzen können. Sie
                        können darüber hinaus die Erfassung der durch den Cookie erzeugten und auf Ihre Nutzung unserer
                        Webangebote bezogenen Daten (inkl. Ihrer IP-Adresse) an Google sowie die Verarbeitung dieser
                        Daten durch Google verhindern, indem Sie das unter dem folgenden Link verfügbare Browser-Plugin
                        herunterladen und installieren:
                    </p>
                </div>

                <Link
                    href="https://tools.google.com/dlpage/gaoptout?hl=de."
                    target="_blank"
                    className="mt-[16px] block text-base text-[#ea3b4a] hover:text-[#ea3b4a]"
                >
                    https://tools.google.com/dlpage/gaoptout?hl=de.
                </Link>

                <div>
                    <h6 className="my-[16px] block text-base font-bold underline">
                        Demografische Merkmale bei Google Analytics
                    </h6>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Unsere Webangebote nutzen die “demografische Merkmale”-Funktion von Google Analytics. Dadurch
                        können Berichte erstellt werden, die Aussagen zu Alter, Geschlecht und Interessen der
                        Seitenbesucher enthalten. Diese Daten stammen aus interessenbezogener Werbung von Google sowie
                        aus Besucherdaten von Drittanbietern. Diese Daten können keiner bestimmten Person zugeordnet
                        werden. Sie können diese Funktion jederzeit über die Anzeigeneinstellungen in Ihrem Google-Konto
                        deaktivieren oder die Erfassung Ihrer Daten durch Google Analytics wie im Punkt “Widerspruch
                        gegen Datenerfassung” dargestellt generell untersagen
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Google Tag Manager
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Unsere Webangebote verwenden den Google Tag Manager.
                    </p>
                    <p className="mt-[16px] max-w-[440px] pb-[30px] text-base font-normal leading-[24px] text-[#646464]">
                        Mit dem Google Tag Manager können sogenannte Tags für Websiten über eine Oberfläche verwaltet
                        werden. Der Google Tool Manager implementiert lediglich Tags. In anderen Worten: es werden keine
                        Cookies eingesetzt und es werden keine personenbezogenen Daten erfasst. Der Google Tool Manager
                        löst andere Tags aus, die wiederum gegebenenfalls Daten erfassen. Der Google Tag Manager greift
                        jedoch nicht auf diese Daten zu. Wurde auf Domain- oder Cookie-Ebene eine Deaktivierung
                        vorgenommen, so bleibt sie für alle Tracking-Tags bestehen, insofern diese mit dem Google Tag
                        Manager implementiert werden.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Allgemeine Hinweise zur Dauer der Datenaufbewahrung
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir bewahren Ihre personenbezogenen Daten so lange auf, wie dies zum Zweck der Datenverarbeitung
                        erforderlich ist.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Allgemeine Hinweise zu den Empfänger:innen Ihrer personenbezogenen Daten
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Der Zugriff auf Ihre Daten ist auf autorisierte und qualifizierte Personen beschränkt.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir geben Ihre personenbezogenen Daten nicht weiter, außer wenn dies für die Durchführung des
                        Vertrages sowie zur Erfüllung gesetzlicher Verpflichtungen erforderlich ist. Zur Erfüllung der
                        oben beschriebenen Zwecke können wir einige Ihrer personenbezogenen Daten an Dritte wie
                        Zahlungsdienstleister, Drittanbieter von Software, beispielsweise für die Buchhaltung oder auch
                        öffentliche Einrichtungen und Behörden weitergeben.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir achten darauf, die Vertraulichkeit Ihrer personenbezogenen Daten zu gewährleisten. Aus
                        diesem Grund haben diese Auftragsverarbeiter nur begrenzten Zugriff auf Ihre Daten und sollten
                        diese nur für den Zweck ihrer Aufgabe verarbeiten.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Ihre Betroffenenrechte
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Unter den angegebenen Kontaktdaten können Sie uns gegenüber jederzeit die folgenden Rechte
                        ausüben.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Widerspruch gegen die Verarbeitung Ihrer Daten
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wenn wir Ihre personengebundenen Daten für unsere berechtigten Interessen verarbeiten, können
                        Sie jederzeit Widerspruch einlegen. Wir werden Ihre Anfrage prüfen und wenn für uns keine
                        zwingenden Interessen bestehen, die Daten weiter zu verarbeiten, werden wir die Verarbeitung für
                        diese Zwecke einstellen. Wenn wir der Ansicht sind, dass unsere zwingenden Interessen Ihr Recht
                        auf Datenschutz überwiegen, werden wir Sie darüber aufklären. Sie haben jederzeit das Recht,
                        unserer Verwendung Ihrer Daten für Marketingzwecke zu widersprechen.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Auskunft über Ihre gespeicherten Daten und deren Verarbeitung
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Sie haben das Recht zu erfahren, welche personenbezogenen Daten wir über Sie verarbeiten. Als
                        solches können Sie die Offenlegung der von der Verarbeitung betroffenen Daten und eine Kopie der
                        verarbeiteten Informationen erhalten.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Berichtigung unrichtiger personenbezogener Daten
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Das Recht, Ihre Informationen zu überprüfen und deren Berichtigung zu verlangen.
                    </p>
                    <p className="max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wenn Sie feststellen, dass wir ungenaue oder veraltete Informationen verarbeiten, können Sie die
                        Richtigkeit Ihrer Informationen überprüfen und/oder verlangen, dass sie aktualisiert oder
                        korrigiert werden, sofern dies möglich ist.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Einschränkung der Datenverarbeitung, sofern Ihre Daten aufgrund gesetzlicher Pflichten noch
                        nicht gelöscht werden dürfen
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wenn Sie die Richtigkeit Ihrer Daten bestreiten, glauben, dass wir sie unrechtmäßig verarbeiten,
                        oder Sie der Verarbeitung widersprechen möchten, haben Sie das Recht, zur vorübergehenden
                        Forderung der Einstellung der Datenverarbeitung, um zu überprüfen, ob diese konsistent war. Dies
                        wird als Einschränkung der Verarbeitung bezeichnet. Wir verwenden Ihre Daten nicht mehr, bis wir
                        Ihnen den Nachweis der rechtmäßigen Verarbeitung erbringen können.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Löschung Ihrer personenbezogenen Daten.
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wenn wir nicht verpflichtet sind, die Daten zur Einhaltung gesetzlicher Vorschriften
                        aufzubewahren, und Ihre Daten nicht im Rahmen eines aktiven Vertrags oder Anspruchs benötigt
                        werden, werden wir Ihre Daten auf Ihre Anfrage hin entfernen.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Datenübertragbarkeit, sofern Sie in die Datenverarbeitung eingewilligt haben oder einen Vertrag
                        mit uns abgeschlossen haben
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wenn wir Ihre personenbezogenen Daten auf der Rechtsgrundlage einer von Ihnen erteilten
                        Einwilligung oder aufgrund der Notwendigkeit zur Vertragserfüllung verarbeiten, können wir Ihre
                        Daten auf Ihren Wunsch hin Ihnen oder einer Organisation Ihrer Wahl zur Verfügung stellen.
                    </p>
                </div>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[37px]">
                        Ihre Einwilligung widerrufen.
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wenn die Verarbeitung auf Ihrer Einwilligung beruht, können Sie Ihre Einwilligung jederzeit
                        widerrufen. Der Widerruf der Einwilligung berührt nicht die Gültigkeit unserer vorherigen
                        Verarbeitung Ihrer personenbezogenen Daten gemäß DSGVO Art. 7.3.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir sind verpflichtet innerhalb eines Monats auf Ihre Anfrage zu antworten, es sei denn, Ihre
                        Anfrage ist komplex, für diesen Fall können wir die Bearbeitung Ihrer auf bis zu drei Monate
                        verlängern. Sollte dies erforderlich sein, teilen wir Ihnen den Grund selbstverständlich mit.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Falls Sie der Meinung sind, dass unsere Verwendung personenbezogener Daten Ihre Rechte verletzt,
                        falls Sie mit einer Antwort, die Sie erhalten haben, unzufrieden sind oder wenn wir nicht
                        innerhalb eines Monats geantwortet haben, haben Sie das Recht, eine Beschwerde bei der
                        zuständigen Datenschutzbehörde einzureichen.
                    </p>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Verfügbare Behörden in Europa finden Sie hier:
                    </p>
                </div>

                <Link
                    href="https://edpb.europa.eu/about-edpb/board/members_en"
                    target="_blank"
                    className="mt-[16px] block text-base text-[#ea3b4a] hover:text-[#ea3b4a]"
                >
                    https://edpb.europa.eu/about-edpb/board/members_en
                </Link>

                <div>
                    <h1 className="font-Assistant mt-[48px] max-w-[450px] text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px]">
                        Änderung unserer Datenschutzbestimmungen
                    </h1>
                    <p className="mt-[16px] max-w-[440px] text-base font-normal leading-[24px] text-[#646464]">
                        Diese Datenschutzerklärung kann unter Berücksichtigung der Entwicklung unserer Prozesse, des
                        geltenden Rechts oder offizieller Richtlinien zum Datenschutz überprüft, ergänzt oder korrigiert
                        werden. Wir werden Sie nur proaktiv über wichtige relevante Änderungen informieren. Es gilt
                        immer die jeweils aktuelle Fassung unserer Datenschutzerklärung.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
