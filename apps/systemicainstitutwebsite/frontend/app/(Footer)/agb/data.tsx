import Link from "next/link";

import { GridSectionsDataType } from "@interfaces/index";

export const gridSectionsData: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "1. Allgemeines, Geltungsbereich",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                Diese Allgemeinen Geschäftsbedingungen gelten für alle Leistungsangebote der Systemica Institut GmbH (im
                Folgenden „Systemica“, „wir“, „uns“). Sollten für einzelne Leistungsangebote von uns individuelle
                Verträge oder ergänzende Allgemeine Geschäftsbedingungen durch uns definiert worden sein, so gelten
                diese individuellen Verträge oder ergänzenden Allgemeinen Geschäftsbedingungen stets vorrangig.
            </>,
            <>
                Von Ihnen in Bezug genommene abweichende entgegenstehende oder ergänzende Allgemeine
                Geschäftsbedingungen werden selbst bei Kenntnis nicht Vertragsbestandteil, es sei denn, Systemica hätte
                ihrer Geltung ausdrücklich schriftlich zugestimmt.
            </>,
            <>
                Soweit möglich verwenden wir eine geschlechterneutrale Sprache. Falls dies nicht möglich ist oder
                sinnvoll erscheint verwenden wir die weibliche und männliche Form. Es ist unser Anliegen, dass alle
                Texte verständlich und flüssig lesbar sind, daher bleibt eine geschlechterneutrale Sprache ein
                wachsender Prozess.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "2. Anmeldung",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Erst Ihre Online-Anmeldung stellt ein verbindliches Angebot auf Abschluss eines
                            Dienstleistungsvertrages mit uns dar. Mit dem Klick auf die Schaltfläche „Buchen“ erklären
                            Sie verbindlich, die gewählte Veranstaltung zu den dort genannten Konditionen buchen zu
                            wollen. Bei Buchungen auf elektronischem Weg wird Systemica den Zugang der Buchungsanfrage
                            unverzüglich bestätigen. Die automatische Zugangsbestätigung stellt bereits die verbindliche
                            Annahme der Buchung dar. Der Vertrag kommt damit zustande.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p className="">
                            Die vorstehende Regelung gilt nicht für eine Teilnahme an der Approbationsausbildung. Für
                            diese Ausbildung müssen Sie sich gesondert bewerben, was ebenfalls über unsere Homepage
                            möglich ist.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "3. Teilnahmevoraussetzungen",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                Für unsere Veranstaltungen können Teilnahmevoraussetzungen bestehen. Diese sind aus der Beschreibung des
                Veranstaltungsangebots auf unserer Homepage ersichtlich. Sie sind verpflichtet, vor Anmeldung zu einer
                Veranstaltung zu prüfen, ob Sie die Teilnahmevoraussetzungen erfüllen. Ist dies nicht der Fall, und
                melden Sie sich gleichwohl zur Veranstaltung an, sind die Teilnahmegebühren nach Maßgabe dieser
                Allgemeinen Geschäftsbedingungen zu bezahlen. Einen Anspruch auf Erhalt einer Teilnahmebescheinigung
                haben Sie in einem derartigen Fall nur dann, wenn die Erteilung der Bescheinigung an Voraussetzungen
                geknüpft ist, die Sie erfüllen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "4. Zahlungsbedingungen",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Die beim Anmeldevorgang vereinbarte und in der Rechnung ausgewiesene Teilnahmegebühr
                            versteht sich pro Person und - soweit nicht anders angegeben - inklusive etwa anfallender
                            Umsatzsteuer. Sie ist vorab zu bezahlen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Teilnahmegebühren werden 7 Tage nach Rechnungsdatum fällig und müssen spätestens 3 Tage vor
                            Beginn der Veranstaltung bei uns eingegangen sein. Soweit diese Fristen aufgrund einer
                            kurzfristigen Anmeldung nicht eingehalten werden können, ist die Teilnahmegebühr sofort nach
                            Erhalt der Zahlungsaufforderung fällig. Sie kommen bei Nichtzahlung mit Eintritt der
                            Fälligkeit ohne Mahnung in Verzug.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            Ist die Zahlung der Teilnahmegebühr bei Veranstaltungsbeginn nicht bei uns eingegangen, sind
                            wir berechtigt, Ihnen die Teilnahme an der Veranstaltung zu untersagen.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "5. Aufrechnung/Zurückbehaltung",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Die Aufrechnung mit Gegenforderungen Ihrerseits ist nur dann und insoweit zulässig, als
                            diese Forderungen von uns als bestehend und fällig anerkannt sind oder ihre Berechtigung
                            rechtskräftig festgestellt wurde.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Zur Ausübung eines Zurückbehaltungsrechts sind Sie nur dann und insoweit befugt, als dass
                            Ihr Gegenanspruch auf demselben Vertragsverhältnis beruht.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "6. Stornierung/Nichterscheinen",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>Sie können Buchungen jederzeit stornieren. Dies ist jedoch nur schriftlich möglich.</p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <div>
                            Folgende Stornierungsgebühren werden erhoben (maßgeblich ist das Datum des Eingangs der
                            Stornierungsnachricht bei uns):
                            <ul className="mt-5 list-disc pl-5">
                                <li>Stornierung bis 4 Wochen vor Veranstaltungsbeginn: € 50,00 Bearbeitungsgebühr</li>
                                <li>
                                    Stornierung danach: 100 % der vereinbarten Teilnahmegebühr zuzüglich Umsatzsteuer
                                </li>
                            </ul>
                            Stornierungsgebühren werden nicht erhoben, wenn Sie einen Ersatzteilnehmenden stellen.
                        </div>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            Bei Nichterscheinen oder nur teilweiser Teilnahme an einer Veranstaltung ohne Stornierung
                            sind 100 % der Teilnahmegebühr zuzüglich etwa anfallender Umsatzsteuer zu bezahlen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(4)</span>
                        <p>
                            Ihnen ist jeweils der Nachweis gestattet, dass im konkreten Fall kein Schaden entstanden
                            oder der entstandene Schaden wesentlich niedriger als die genannte Stornierungspauschale
                            ist.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(5)</span>
                        <p>
                            Ein Ihnen etwa zustehendes gesetzliches Widerrufsrecht bleibt von den vorstehenden
                            Regelungen unberührt.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "7. Sonderregelungen für die Approbationsausbildung (Bearbeitungsgebühr bei Nichtzustandekommen des Ausbildungsvertrags, Stornierung, Nichterscheinen, An- & Abmeldung zu Veranstaltungen)",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Wenn Sie uns gegenüber in Textform erklären, einen Ausbildungsplatz anzunehmen, nachfolgend
                            jedoch den Ausbildungsvertrag nicht unterzeichnen, entstehen Systemica nicht unerhebliche
                            Aufwendungen. Wir sind in einem derartigen Fall berechtigt, von Ihnen eine
                            Bearbeitungsgebühr in Höhe von 150,00 € zu verlangen. Dies gilt nicht, wenn die
                            Nichtunterzeichnung des Ausbildungsvertrags durch Sie auf einen Umstand zurückgeht, der
                            zwischen Ihrer Erklärung zur Annahme des Ausbildungsplatzes und der Unterzeichnung des
                            Ausbildungsvertrags eingetreten ist, dessen Eintritt Sie nicht zu vertreten haben und der
                            die Teilnahme an der Ausbildung für Sie unzumutbar macht. Ein derartiger Umstand liegt nicht
                            vor, wenn die Nichtunterzeichnung des Ausbildungsvertrags durch Sie darauf zurückgeht, dass
                            Sie einen Ausbildungsvertrag bei einer anderen Ausbildungsstätte unterzeichnen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <div>
                            Zur Ausübung eines Für Stornierung/Nichterscheinen oder eine teilweise Teilnahme von/bei
                            Veranstaltungen, im Rahmen der Approbationsausbildung gilt abweichend von Ziff. 6 (1) bis
                            (3) Folgendes;
                            <ul className="mt-5 list-disc pl-5">
                                <li>
                                    Sie erhalten im Rahmen der Approbationsausbildung Zugriff auf ein bestimmtes
                                    Veranstaltungskontingent für Ihre jeweilige Kohorte/ das Ihnen zugehörige
                                    Curriculum. Die Inanspruchnahme dieses Veranstaltungskontingents ist grundsätzlich
                                    mit Zahlung der Ausbildungsgebühren abgegolten. Die Teilnahme an diesen
                                    Veranstaltungen ist daher nicht gesondert zu bezahlen. Alle Veranstaltungen werden
                                    unabhängig von Ihrer Teilnahme auf Ihr Veranstaltungskontigent angerechnet und
                                    gewertet als wenn Sie an diesen teilgenommen hätten.
                                </li>
                                <li>
                                    Wir sind bemüht, Ihnen die kostenfreie Teilnahme an gleichwertigen Veranstaltungen
                                    anderer Kohorten außerhalb Ihres Veranstaltungskontigents zu ermöglichen. Ein
                                    Rechtsanspruch auf Teilnahme an einer gleichwertigen Veranstaltung besteht jedoch
                                    nicht.
                                </li>
                            </ul>
                            Die Regelungen unter Ziff. 6 (4) und (5) bleiben unberührt.
                        </div>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            Die Anmeldung und Teilnahme an Veranstaltungen außerhalb Ihrer Kohorte/ des Ihnen
                            zugehörigen Curriculums kann jederzeit durch uns untersagt werden. In einem derartigen Fall
                            gilt Ziff. 8 (3) entsprechend.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(4)</span>
                        <p>
                            Für die Anmeldung und Teilnahme an Selbsterfahrungsgruppen anderer Kohorten/ Curricula ist
                            eine zusätzliche vorherige Abstimmung mit uns verpflichtend. Dies gilt unabhängig von einer
                            technisch möglichen oder bereits erfolgten Anmeldung.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "8. Absage/Ausfall von Veranstaltungen",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Wir behalten uns vor, Veranstaltungen wegen zu geringer Nachfrage oder wenn sich sonstige,
                            für die Veranstaltungsdurchführung wesentliche Bedingungen, ohne dass dies durch uns zu
                            vertreten wäre, ändern und die Durchführung der Veranstaltung dadurch für uns unzumutbar
                            wird, abzusagen. Bereits entrichtete Teilnahmegebühren werden in einem derartigen Fall
                            vollständig erstattet.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Kann eine Veranstaltung, aus Gründen, die wir nicht zu vertreten haben (Ausfall der
                            Referentin, Fälle höherer Gewalt), ganz oder teilweise nicht stattfinden, können wir vom
                            Vertrag zurücktreten oder diesen, wenn bereits Teile einer Veranstaltung stattgefunden
                            haben, kündigen. In diesem Fall haben Sie nur die Teilnahmegebühren für den bereits
                            stattgefundenen Teil der Veranstaltung zu bezahlen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            Weitergehende Haftungs- und Schadensersatzansprüche, die nicht die Verletzung von Leben,
                            Körper oder Gesundheit betreffen, sind soweit nicht Vorsatz oder grobe Fahrlässigkeit von
                            unserer Seite vorliegen, ausgeschlossen. Dies gilt auch für Schäden durch bereits von Ihnen
                            gebuchte Hotelzimmer sowie Kosten für die An- und Abreise.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "9. Änderungsvorbehalte",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Wir sind berechtigt, notwendige inhaltliche, methodische oder organisatorische Änderungen
                            oder Abweichungen (z.B. aufgrund von Rechtsänderungen) vor oder während einer Veranstaltung
                            vorzunehmen, soweit diese den Nutzen der Veranstaltung für die Teilnehmenden nicht
                            wesentlich verändern. Wir sind ebenfalls berechtigt, die vorgesehenen Referentinnen und
                            Referenten im Bedarfsfall (z.B. Krankheit, Unfall o.ä.) durch andere hinsichtlich des
                            angekündigten Themas gleichermaßen qualifizierte Personen zu ersetzen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Ein Anspruch darauf, dass eine Veranstaltung durch einen bestimmten Referenten durchgeführt
                            wird, besteht nicht. Dies gilt selbst dann, wenn die Veranstaltung mit dem Namen einer
                            bestimmten Referentin angekündigt wurde.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            Wir behalten uns das Recht zu einer zeitlichen Verschiebung einer Veranstaltung aus
                            wichtigem Grund vor. In einem derartigen Fall gilt Ziff. 6 (3) entsprechend.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "10. Fristlose Kündigung aus wichtigem Grund/Ausschluss von der Veranstaltung",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                Wir können den Vertrag mit Ihnen aus wichtigem Grund fristlos kündigen und/oder Sie mit sofortiger
                Wirkung von der weiteren Teilnahme ausschließen, insbesondere bei
            </>,
            <>
                <ul className="mt-5 list-disc pl-5">
                    <li>Verstößen gegen die am Veranstaltungsort geltende Hausordnung,</li>
                    <li>
                        Beleidigungen und Tätlichkeiten aller Art gegenüber Referierenden, Moderierenden, anderen
                        Teilnehmenden und Personal von Systemica oder des Veranstaltungsortes,
                    </li>
                    <li>
                        Störungen der Veranstaltung, die dazu führen, dass eine ordnungsgemäße Durchführung der
                        Veranstaltung nicht mehr gewährleistet ist,
                    </li>
                    <li>
                        anderen Verhaltensweisen, die zu einer Gefährdung der eigenen Person, anderen Teilnehmenden oder
                        Dritten führen oder führen können.
                    </li>
                </ul>
            </>,
            <>
                Unser Anspruch auf Zahlung der Teilnahmegebühren wird durch eine Kündigung oder den Ausschluss von der
                Veranstaltung nach dieser Regelung nicht berührt. In einem derartigen Fall gilt Ziff. 7 (2)
                entsprechend.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "11. Technische Voraussetzungen für die Teilnahme an Online-Veranstaltungen",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Bei der Teilnahme an einer Online-Veranstaltung sind Sie verpflichtet, die
                            Mindestvoraussetzungen (Internetverbindung, aktuelle Browserversion, ggf. das Herunterladen
                            eines Programms der Veranstaltungs-Plattform, Lautsprecher oder Headset) zu erfüllen und vor
                            Beginn der Veranstaltung zu testen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Der Ausfall der von Ihnen zu verantwortenden technischen Voraussetzungen entbindet Sie nicht
                            von Ihrer vertraglichen Zahlungspflicht. Wenn und soweit Sie während einer
                            Online-Veranstaltung keine technischen Probleme mitteilen, gilt die Teilnahme als
                            ordnungsgemäß erfolgt und unsere Leistung als ordnungsgemäß erbracht.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            Sollten Online-Veranstaltungen im Nachgang als Aufzeichnung angeboten werden, schulden wir
                            keine jederzeitige Verfügbarkeit derartiger Aufzeichnungen.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "12. Haftung für Schulungsinhalte und Schulungsunterlagen",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                Trotz größtmöglicher Sorgfalt bei der Auswahl des Schulungspersonals können wir keine Haftung für
                Veranstaltungsinhalte oder Schulungsunterlagen übernehmen. Die im Rahmen der Veranstaltungen zur
                Verfügung gestellten Dokumente werden nach bestem Wissen und Kenntnisstand erstellt. Haftung und Gewähr
                für die Korrektheit, Aktualität, Vollständigkeit und Qualität der Inhalte durch uns ist ausgeschlossen
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "13. Haftungsbeschränkung und Haftungsausschluss",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Systemica haftet uneingeschränkt nur für Vorsatz und grobe Fahrlässigkeit ihrerseits sowie
                            ihrer gesetzlichen Vertreter und Erfüllungsgehilfen sowie für Schäden aus der Verletzung des
                            Lebens, des Körpers oder der Gesundheit, die auf einer vorsätzlichen oder fahrlässigen
                            Pflichtverletzung ihrerseits oder eines ihrer gesetzlichen Vertreter oder Erfüllungsgehilfen
                            beruhen. Ebenso uneingeschränkt haftet sie bei der Abgabe von Garantien und Zusicherungen,
                            falls gerade ein davon umfasster Mangel ihre Haftung auslöst. Keine Beschränkung besteht
                            auch bei der Haftung aus Gefährdungstatbeständen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Bei der sonstigen schuldhaften Verletzung wesentlicher Vertragspflichten (Kardinalpflichten)
                            ist unsere verbleibende Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt.
                            Kardinalpflichten sind wesentliche Vertragspflichten, also solche Pflichten, die dem Vertrag
                            sein Gepräge geben und auf die der Vertragspartner vertrauen darf; es handelt sich um die
                            wesentlichen Rechte und Pflichten, die die Voraussetzung für die Vertragserfüllung schaffen
                            und für die Erreichung des Vertragszwecks unentbehrlich sind.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            {" "}
                            Im Übrigen ist die Haftung - gleich aus welchem Grund, insbesondere wegen Ansprüchen aus der
                            Verletzung von vertraglichen Haupt- und Nebenpflichten, unerlaubter Handlung sowie sonstiger
                            deliktischer Haftung - ausgeschlossen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(4)</span>
                        <p>
                            Gleiches (Ausschlüsse, Begrenzungen und Ausnahmen davon) gilt für Ansprüche aus Verschulden
                            bei Vertragsschluss.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(5)</span>
                        <p>Für den Fall des Aufwendungsersatzes gelten die vorstehenden Regelungen entsprechend.</p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(6)</span>
                        <p>
                            Ein Ausschluss oder eine Begrenzung der Haftung wirkt auch für unsere gesetzlichen Vertreter
                            oder Erfüllungsgehilfen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(7)</span>
                        <p>
                            Mit keiner der vorstehenden Klauseln ist eine Änderung der gesetzlichen oder richterlichen
                            Beweislastverteilung bezweckt.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "14. Urheber- und Nutzungsrechte",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Die Inhalte aller Veranstaltungen sowie alle Materialien (Seminarunterlagen,
                            Veranstaltungsinhalte, Veranstaltungsunterlagen, zur Verfügung gestellte Aufzeichnungen
                            etc.) sind geistiges Eigentum von Systemica bzw. der jeweiligen Referierenden und
                            urheberrechtlich geschützt. Sie dürfen ausschließlich durch angemeldete Teilnehmende genutzt
                            werden, denen sie zur Verfügung gestellt wurden.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Nicht erlaubt sind insbesondere die vollständige oder teilweise Veröffentlichung,
                            Vervielfältigung, Weitergabe und Bearbeitung sowie die Aufzeichnung einer Veranstaltung in
                            Audio, Video oder sonstigen Speichermedien. Jeder Missbrauch kann rechtlich verfolgt werden.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            Sie sind verpflichtet, die Urheberrechte zu wahren und insbesondere auch die
                            Online-Veranstaltungen nur im Rahmen der vertraglichen Vereinbarung zum eigenen Gebrauch
                            individuell zu nutzen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(4)</span>
                        <p>
                            Soll im Ausnahmefall eine darüberhinausgehende Nutzung erfolgen, bedarf dies unserer
                            vorherigen schriftlichen Zustimmung. In diesem Fall gilt eine etwa erteilte Zustimmung
                            ausschließlich für eigene Schulungszwecke des Teilnehmenden, nicht jedoch für eine irgend
                            geartete Weitergabe an oder Nutzung durch Dritte.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "15. Foto-, Audio- und Filmaufnahmen",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Foto-, Audio- und Filmaufnahmen durch Teilnehmende während der Veranstaltungen sind generell
                            verboten und nur nach Absprache und Genehmigung durch uns und mit Zustimmung der
                            abgebildeten Personen zugelassen.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Wir behalten uns vor, während der Veranstaltungen Fotografien und Audio-/ Videoaufnahmen der
                            Teilnehmenden anzufertigen. Diese können für unsere Website, für Ausbildungsunterlagen,
                            Lehrgangsbeschreibungen oder sonst im Zusammenhang mit unseren anderen
                            Veranstaltungsangeboten Verwendung finden. Sie erklären hiermit Ihre Einwilligung zur
                            Verwendung des Materials im Sinne von § 22 Kunsturhebergesetz. Wenn und soweit Sie mit einer
                            Verwendung des Materials im oben genannten Sinn nicht einverstanden sind, können Sie dieser
                            schriftlich widersprechen. In diesem Fall wird eine Verwendung unterbleiben.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "16. Auszug Datenschutz",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                Der Schutz Ihrer Daten ist uns sehr wichtig. Die mit Ihrer Registrierung übermittelten Daten dienen
                ausschließlich der Organisation unserer Veranstaltung und zu Ihrer Information über weitere
                Veranstaltungen. Ihre Daten werden nicht an Dritte außerhalb von Systemica weitergegeben. Wenn Sie keine
                weiteren Veranstaltungshinweise wünschen, bitten wir um entsprechende Mitteilung. Zu weiteren
                Einzelheiten verweisen wir auf unsere Datenschutzerklärung, die unter{" "}
                <Link href={"/datenschutz"}>www.systemica-institut.de/datenschutz</Link> einsehbar ist.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "17. Verschwiegenheitsverpflichtung",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Sie verpflichten sich, über unsere Ihnen im Rahmen unserer Veranstaltungen bekannt
                            gewordenen betrieblichen Abläufe und über Ihnen etwa bekanntwerdende Geschäftsgeheimnisse
                            oder andere schützenwerte Daten und Informationen Stillschweigen zu bewahren.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Sie verpflichten sich, insbesondere persönliche Informationen von Teilnehmenden,
                            Referierenden, sowie von Klienten und Patientinnen, die Ihnen im Rahmen unserer
                            Veranstaltungen bekannt werden, insbesondere solche, die die Persönlichkeitssphäre der
                            betreffenden Personen betreffen, Stillschweigen zu bewahren. Die Art der durch uns
                            durchgeführten Veranstaltungen bringt es mit sich, dass im Rahmen der Veranstaltungen
                            persönliche Informationen offengelegt werden, die nicht zur Kenntnisnahme durch Dritte
                            bestimmt sind.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(3)</span>
                        <p>
                            Sie erkennen an, dass Ihre Verschwiegenheitsverpflichtungen auch nach Beendigung der
                            Veranstaltungen fortbestehen.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "18. Schriftform",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                Nebenabreden und Änderungen eines Vertrags bedürfen zu ihrer Wirksamkeit der Schriftform. Auf dieses
                Erfordernis kann nur schriftlich verzichtet werden.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "19. Erfüllungsort/Gerichtsstand",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>Erfüllungsort für alle beiderseitigen Verpflichtungen ist Ulm.</p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Ausschließlicher Gerichtsstand für alle Streitigkeiten ist bei Vollkaufleuten Ulm,
                            Deutschland. Wir sind berechtigt, den Vertragspartner auch an seinem gesetzlichen
                            Gerichtsstand zu verklagen.
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "20. Anwendbares Recht / Salvatorische Klausel",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                <ul className="flex list-none flex-col gap-4 pl-5">
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(1)</span>
                        <p>
                            Es gilt ausschließlich deutsches Recht unter Ausschluss der Regelungen des internationalen
                            Privatrechts.
                        </p>
                    </li>
                    <li className="flex gap-2">
                        <span className="whitespace-nowrap">(2)</span>
                        <p>
                            Sollten eine oder mehrere Bestimmungen dieser Allgemeinen Geschäftsbedingungen unwirksam
                            sein oder werden, wird dadurch die Wirksamkeit der übrigen Bestimmungen nicht berührt. Die
                            ganz oder teilweise unwirksame Regelung soll durch eine Regelung ersetzt werden, deren
                            wirtschaftlicher Erfolg dem der unwirksamen Regelung möglichst nahekommt. Das Gleiche gilt
                            für den Fall des Auftretens von Regelungslücken
                        </p>
                    </li>
                </ul>
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "21. Nur für Verbraucher gilt: Widerrufsbelehrung Widerrufsrecht",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                Sie haben das Recht diesen Vertrag, binnen 14 Tagen ohne Angabe von Gründen zu widerrufen. Die
                Widerrufsfrist beträgt 14 Tage ab dem Tag des Vertragsabschlusses.
            </>,
            <>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns</>,
            <>
                Systemica Institut GmbH
                <br />
                Einsteinstraße 35
                <br />
                89077
            </>,
            <>
                Ulm
                <br />
                E-Mail: <Link href={"mailto:kontakt@systemica-institut.de"}>kontakt@systemica-institut.de</Link>
            </>,
            <>
                mittels einer eindeutigen Erklärung (z.B. ein mit der Post versandter Brief, Telefax oder E-Mail) über
                Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte
                Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.
            </>,
            <>
                Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des
                Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.
            </>,
            <>
                Folgen des Widerrufs Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von
                Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich
                daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste
                Standard-Lieferung gewählt haben), unverzüglich und spätestens binnen 14 Tagen ab dem Tag
                zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrages bei uns eingegangen ist. Für
                diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion
                eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall
                werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.
            </>,
            <>
                Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie
                uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der
                Ausübung des Widerrufsrechts hinsichtlich dieses Vertrages unterrichtet haben, bereits erbrachten
                Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Muster-Widerrufsformular",
        size: "text-lg md:text-2xl",
        paragraphs: [
            <>
                (Hinweis: Wenn Sie den Vertrag widerrufen wollen, dann können Sie dieses Formular nutzen, indem Sie es
                ausfüllen und an uns senden.)
            </>,
            <>An</>,
            <>
                Systemica Institut GmbH
                <br />
                Einsteinstraße 35
                <br />
                89077 Ulm
                <br />
                E-Mail: <Link href={"mailto:kontakt@systemica-institut.de"}>kontakt@systemica-institut.de</Link>
            </>,
            <>
                Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Buchung der
                folgenden Veranstaltung:
            </>,
            <>
                Veranstaltungs-Nr.:
                <br />
                Anmeldung am (*) / Bestätigung am (*):
                <br />
                Name des / der Verbraucher(s):
                <br />
                Anschrift des / der Verbraucher(s):
                <br />
                Datum:
            </>,
            <>
                ........................................................
                <br />
                Unterschrift des / der Verbraucher(s) (nur bei Mitteilung auf Papier)
            </>,
            <>(*) Unzutreffendes bitte streichen</>,
        ],
    },
];
