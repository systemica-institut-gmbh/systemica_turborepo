import Link from "next/link";
import mailIcon from "@/public/images/icons/mail.svg";
import phoneIcon from "@/public/images/icons/phone.svg";
import faxIcon from "@/public/images/icons/fax.svg";
import externalLinkIcon from "@/public/images/icons/external-link.svg";

import { GridSectionsDataType } from "@interfaces/index";
import NavLink from "@components/custom/NavLink";
import IconLink from "@components/custom/IconLink";

export const gridSectionsData: GridSectionsDataType = [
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
        title: "Zentrales Postfach",
        size: "md:text-lg",
        paragraphs: [
            <>
                <span className="flex flex-col gap-1">
                    <span>Systemica Institut</span>
                    <span>Postfach 2123</span>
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
                <div className="grid gap-2">
                    <div className="grid gap-1 [&_a]:text-[#005859]">
                        <a href="tel:+4973171886242" style={{ fontWeight: 400 }}>
                            +49 731 718 862 42
                        </a>
                        <a href="mailto:kontakt@systemica-institut.de" style={{ fontWeight: 400 }}>
                            kontakt@systemica-institut.de
                        </a>
                        <NavLink
                            href="/kontakt"
                            target="_self"
                            text="Kontaktformular"
                            inline
                            style={{ fontWeight: 400 }}
                        />
                    </div>
                </div>
            </>,
            <>
                Systemica ist eine staatlich anerkannte Ausbildungsstätte nach § 6 des Psychotherapeutengesetzes
                (PsychThG) zur Approbationsausbildung in Psychologischer Psychotherapie und bietet psychologische und
                psychotherapeutische Aus-, Fort- und Weiterbildung an.
            </>,
            <>
                Handelsregister Ulm, HRB: 739461 <br />
                Umsatzsteuer-Identifikationsnummer: DE328932264 <br />
                Geschäftsführung: Patrick Rotter <br />
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Bankverbindung",
        size: "md:text-lg",
        paragraphs: [
            <>
                <div className="flex flex-col gap-1">
                    <span>Systemica Institut GmbH</span>
                    <span>IBAN DE36 1001 0123 6698 6915 65</span>
                    <span>BIC/SWIFT QNTODEB2XXX</span>
                </div>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Aufsichtsbehörden",
        size: "md:text-lg",
        paragraphs: [
            <>
                <div className="flex flex-col gap-1">
                    <span>Staatlich anerkannt durch das</span>
                    <span>Regierungspräsidium Stuttgart</span>
                    <span>Landesprüfungsamt für Medizin und Pharmazie</span>
                    <span>Referat 95</span>
                </div>
            </>,
            <>
                <div className="flex flex-col gap-1">
                    <span>Ruppmannstr. 21</span>
                    <span>70565 Stuttgart</span>
                </div>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Berufskammer",
        size: "md:text-lg",
        paragraphs: [
            <>
                Landeskammer für Psychologische Psychotherapeuten und Kinder- und Jugendlichenpsychotherapeuten
                (Landespsychotherapeutenkammer) Baden-Württemberg
            </>,
            <>
                <div className="flex flex-col gap-1">
                    <span>Körperschaft des öffentlichen Rechts</span>
                    <span>Jägerstr. 40</span>
                    <span>70174 Stuttgart</span>
                </div>
            </>,
            <>
                <div className="grid gap-1 [&_a]:text-[#005859]">
                    <a href="tel:+497116744700" style={{ fontWeight: 400 }}>
                        +49 711 67 44 70 0
                    </a>
                    <a href="tel:+4971167447015" style={{ fontWeight: 400 }}>
                        +49 711 67 44 70 15
                    </a>
                    <a href="mailto:info@lpk-bw.de" style={{ fontWeight: 400 }}>
                        info@lpk-bw.de
                    </a>
                </div>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Kassenärztliche Vereinigung ",
        size: "md:text-lg",
        paragraphs: [
            <>Kassenärztliche Vereinigung Baden-Württemberg Körperschaft des öffentlichen Rechts</>,
            <>
                <div className="flex flex-col gap-1">
                    <span>Albstadtweg 11</span>
                    <span>70567 Stuttgart </span>
                </div>
            </>,
            <>
                <div className="grid gap-1 [&_a]:text-[#005859]">
                    <a href="tel:+4971178750" style={{ fontWeight: 400 }}>
                        +49 711 7875 0
                    </a>
                    <a href="tel:+4971178753274" style={{ fontWeight: 400 }}>
                        +49 711 7875 3274
                    </a>
                    <a href="mailto:info@lpk-bw.de" style={{ fontWeight: 400 }}>
                        info@lpk-bw.de
                    </a>
                </div>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Berufsbezeichnung",
        size: "md:text-lg",
        paragraphs: [
            <>
                In unseren Institutsambulanzen arbeiten Psycholog:innen (Diplom/Master) in Ausbildung sowie
                Psychotherapeut:innen in fachpsychotherapeutischer Weiterbildung unter Supervision von approbierten
                Psychologischen und Ärztlichen Psychotherapeut:innen. Titel anerkannt oder verliehen in der
                Bundesrepublik Deutschland.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Bankverbindung",
        size: "md:text-lg",
        paragraphs: [
            <>
                <div className="flex flex-col gap-1">
                    <span>Systemica Institut GmbH</span>
                    <span>IBAN DE36 1001 0123 6698 6915 65</span>
                    <span>BIC/SWIFT QNTODEB2XXX</span>
                </div>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Aufsichtsbehörden",
        size: "md:text-lg",
        paragraphs: [
            <>
                <div className="flex flex-col gap-1">
                    <span>Staatlich anerkannt durch das</span>
                    <span>Regierungspräsidium Stuttgart</span>
                    <span>Landesprüfungsamt für Medizin und Pharmazie</span>
                    <span>Referat 95</span>
                </div>
            </>,
            <>
                <div className="flex flex-col gap-1">
                    <span>Ruppmannstr. 21</span>
                    <span>70565 Stuttgart</span>
                </div>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Kassenärztliche Vereinigung",
        size: "md:text-lg",
        paragraphs: [
            <>Kassenärztliche Vereinigung Baden-Württemberg Körperschaft des öffentlichen Rechts</>,
            <>
                <div className="flex flex-col gap-1">
                    <span>Albstadtweg 11</span>
                    <span>70565 Stuttgart</span>
                </div>
            </>,
            <>
                <div className="grid gap-1 [&_a]:text-[#005859]">
                    <a href="tel:+4971178750" style={{ fontWeight: 400 }}>
                        +49 711 7875 0
                    </a>
                    <a href="tel:+4971178753274" style={{ fontWeight: 400 }}>
                        +49 711 7875 3274
                    </a>
                    <a href="mailto:info@lpk-bw.de" style={{ fontWeight: 400 }}>
                        info@lpk-bw.de
                    </a>
                </div>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Berufsrechtliche Regelungen",
        size: "md:text-lg",
        paragraphs: [
            <>
                <NavLink
                    href="https://www.lpk-bw.de/sites/default/files/kammer/satzungen/berufsordnung-lpk-bw.pdf"
                    icon={externalLinkIcon}
                    text="Berufsordnung der Landespsychotherapeutenkammer Baden- Württemberg"
                    color="text-[#1e9091]"
                />
            </>,
            <>
                <NavLink
                    href="https://www.landesrecht-bw.de/jportal/?quelle=jlink&query=HeilBKG+BW+%C2%A7+32&psml=bsbawueprod.psml&max=true"
                    icon={externalLinkIcon}
                    text="Heilberufe-Kammergesetz Baden-Württemberg"
                    color="text-[#1e9091]"
                />
            </>,
            <>
                <NavLink
                    href="https://www.gesetze-im-internet.de/psychthg_2020/BJNR160410019.html"
                    icon={externalLinkIcon}
                    text="Psychotherapeutengesetz (PsychThG)"
                    color="text-[#1e9091]"
                />
            </>,
            <>
                <NavLink
                    href="http://www.gesetze-im-internet.de/psychthappro/BJNR044800020.html"
                    icon={externalLinkIcon}
                    text="Approbationsordnung für Psychotherapeut:innen (PsychThApprO)"
                    color="text-[#1e9091]"
                />
            </>,
            <>
                <NavLink
                    href="https://www.brd.nrw.de/gesundheit_soziales/LPA-Psychotherapie/pdf-Psychotherapie/PsychTh-APrV.pdf"
                    icon={externalLinkIcon}
                    text="Ausbildungs- und Prüfungsverordnung für Psychologische Psychotherapeut:innen (PsychTh-APrV)"
                    color="text-[#1e9091]"
                />
            </>,
            <>
                <NavLink
                    href="https://www.brd.nrw.de/gesundheit_soziales/LPA-Psychotherapie/pdf-Psychotherapie/KJPsychTh-APrV.pdf"
                    icon={externalLinkIcon}
                    text="Ausbildungs- und Prüfungsverordnung für Kinder- und Jugendlichenpsychotherapeut:innen (KJPsychTh-APrV)"
                    color="text-[#1e9091]"
                />
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Streitschlichtung",
        size: "md:text-lg",
        paragraphs: [
            <>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit:{" "}
                <Link href={"https://ec.europa.eu/consumers/odr"}>https://ec.europa.eu/consumers/odr</Link>
            </>,
            <>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Haftung für Inhalte",
        size: "md:text-lg",
        paragraphs: [
            <>
                Als Diensteanbieter sind wir gemäss § 7 Abs. 1 TMG für eigene Inhalte auf dieser Website nach den
                allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
                verpflichtet, übermittelte oder gespeicherte Informationen zu überwachen oder Ursachenforschung
                bezüglich potentiell rechtswidriger Tätigkeiten zu betreiben. Etwaige Verpflichtungen zur Entfernung
                oder Aufhebung der Nutzung von Informationen nach allgemeinen Gesetzen bleiben hiervon unberührt. Eine
                diesbezügliche Haftung kann jedoch erst ab Kenntnisnahme einer konkreten Verletzung geltenden Rechts
                vorliegen, weshalb mit dem Zeitpunkt des Bekanntwerdens entsprechender Verletzungen geltenden Rechts
                alle Inhalte umgehend entfernt werden.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Haftung für Links",
        size: "md:text-lg",
        paragraphs: [
            <>
                Unser Angebot enthält Links zu externen Websiten Dritter, auf deren jeweilige Inhalte wir keinen
                Einfluss haben. Entsprechend übernehmen wir für jegliche Inhalte, die über einen Link zu einer anderen
                Website geöffnet werden, keinerlei Haftung oder Gewähr. Deshalb können wir für diese Inhalte auch keine
                Gewähr übernehmen. Für jegliche Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
                Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum jeweiligen Zeitpunkt der
                Verlinkung auf potentielle Verstösse hin überprüft, worauf keine rechtswidrigen Inhalte erkennbar waren.
                Da eine fortwährende Kontrolle unzumutbar wäre, wird auf diese verzichtet. Sollte jedoch ein
                entsprechendes rechtliches Vergehen bekannt werden, werden entsprechende Links umgehend entfernt.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Urheberrecht",
        size: "md:text-lg",
        paragraphs: [
            <>
                Alle Inhalte und Werke dieser Website unterliegen dem deutschen Urheberrecht. Die Vervielfältigung,
                Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen
                der schriftlichen Zustimmung. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden,
                werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
                gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um
                einen entsprechenden Hinweis um derartige Inhalte umgehend entfernen zu können.
            </>,
        ],
    },
];
