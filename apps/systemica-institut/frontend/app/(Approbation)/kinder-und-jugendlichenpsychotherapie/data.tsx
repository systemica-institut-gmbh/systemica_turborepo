import Link from "next/link";

import { GridSectionsDataType, HomeSectionType } from "@interfaces/index";

import trioPuppetsImg from "@/public/images/photos/trio-puppets.png";
import notebookClockImg from "@/public/images/photos/notebook-clock.png";

export const heroSection: HomeSectionType = {
    title: "Kinder- und Jugendlichentherapie",
    text: "Systemisch-integrative Ausbildung in Kinder- und Jugendlichentherapie, um mit Kindern, Jugendlichen und Familien zu arbeiten.",
    image: trioPuppetsImg,
    bgColor: "bg-[#F8F9FA]",
};

export const gridSectionsData: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Kinder- und Jugendlichentherapie",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die Ausbildung in systemisch-integrativer Kinder- und Jugendlichenpsychotherapie führt zur Approbation
                und kassenärztlich relevanten Fachkunde in Systemischer Therapie. Systemica bietet die Ausbildung sowohl
                in Vollzeit über mindestens drei sowie in Teilzeit über mindestens fünf Jahre an. Unsere Kurse in Ulm,
                Stuttgart oder Karlsruhe starten regulär im Oktober. Wobei ein ganzjähriger Einstieg grundsätzlich
                möglich ist.
            </>,
            <>
                Im Rahmen der Ausbildung erhalten Sie fundierte Einblicke in die Systemtheorie, die Systemische Therapie
                und familientherapeutische Ansätze. In wissenschaftlich fundierten und interaktiven Workshops lernen Sie
                die systemische Denk- und Handlungsweise kennen und entwickeln einen ressourcen- und lösungsorientierten
                Blick auf psychische Symptome, Diagnosen und Krankheiten von Kindern und Jugendlichen. Im Rahmen der
                Selbsterfahrungsseminare erstellen Sie eigene System- und Ressourcenanalysen, reflektieren den Einfluss
                Ihrer Ursprungsfamilie, erschließen sich neue Handlungsräume und entwickeln Ihre individuelle
                systemische Haltung. Im Rahmen der ambulanten Ausbildung unter Supervision behandeln Sie eigene junge
                Patient:innen und werden von erfahrenen Supervisor:innen unterstützt.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Ausbildungsinhalte und zeitlicher Ablauf",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die staatliche Ausbildung in Kinder- und Jugendlichenpsychotherapie hat einen Mindestumfang von 4.200
                Stunden und berücksichtigt, die durch die Ausbildungs- und Prüfungsverordnung für Kinder- und
                Jugendlichenpsychotherapeuten (KJPsychTh-APrV) vorgegebenen Bestandteile:
            </>,
            <>
                <ul className="list-disc p-4">
                    <li>Praktische Tätigkeit I und II</li>
                    <li>Theoretische Ausbildung</li>
                    <li>Selbsterfahrung</li>
                    <li>Praktische Ausbildung</li>
                    <li>Supervision</li>
                    <li>Freie Spitze</li>
                </ul>
            </>,
            <>
                Die Praktische Tätigkeit gliedert sich in zwei Teile und findet in der Regel an kooperierenden kinder-
                und jugendpsychiatrischen und -psychosomatischen Kliniken satt. Die Praktische Ausbildung unter
                Supervision wird im ambulanten kassenärztlichen System am Institut oder nach Möglichkeit in wohnortnahen
                Lehrpraxen erbracht. Die Theoretische Ausbildung und die Selbsterfahrung werden ebenfalls am Institut
                absolviert. Während die Theorie in Form von Wochenendseminaren stattfindet, wird die Selbsterfahrung in
                Form von dreitägigen Seminaren von Freitag bis Sonntag gestaltet. Die Freie Spitze stellt einen
                Wahlpflichtbereich dar, der aus der Übererfüllung aller zuvor genannten Ausbildungsbestandteile oder
                unter anderem durch eigenes Literaturstudium und der Vor- und Nachbereitung von Therapiestunden erbracht
                wird. Für die Erfüllung der Freien Spitze stehen Ihnen zahlreiche Möglichkeiten ohne zusätzliche Kosten
                zur Verfügung.
            </>,
            <>
                Die Ausbildung in Kinder- und Jugendlichenpsychotherapie findet in Vollzeit über sechs Semester verteilt
                statt und gliedert sich in zwei Abschnitte:
            </>,
            <>
                Im ersten Abschnitt liegt der Fokus auf der Praktischen Tätigkeit, womit Sie ca. eineinhalb Jahre im
                stationären Kontext tätig sind und begleitend Theorieseminare und Selbsterfahrung absolvieren. Im
                zweiten Abschnitt erbringen Sie die Praktische Ausbildung unter Supervision im ambulanten Kontext.
                Sollte sich Ihre Ausbildung zeitlich verzögern, ermöglichen wir Ihnen selbstverständlich eine
                Verlängerung derselben.
            </>,
            <>
                Für eine ausführliche Beschreibung der Ausbildungsinhalte und weiterer Infos, werfen Sie bitte einen
                Blick in unser{" "}
                <Link href={"/docs/Kinder- und Jugendlichenpsychotherapie.pdf"} target="_blank">
                    Ausbildungskompendium für Kinder und Jugendlichenpsychotherapie
                </Link>
                .
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Theoriecurriculum und Zusatzqualifikationen",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Unser{" "}
                <Link href={"/docs/Kinder- und Jugendlichenpsychotherapie Curriculum.pdf"} target="_blank">
                    Curriculum
                </Link>{" "}
                ist fundiert und praxiserprobt. Es berücksichtigt alle systemischen Strömungen und Richtungen.
                Schulenübergreifend berücksichtigen wir auch andere therapeutische Verfahren und Methoden, sodass eine
                systemische Psychotherapieausbildung mit integrativer Ausrichtung angeboten werden kann. Unser{" "}
                <Link href={"/docs/Kinder- und Jugendlichenpsychotherapie Curriculum.pdf"} target="_blank">
                    Curriculum
                </Link>{" "}
                wird laufend durch alle Teilnehmer:innen evaluiert und durch den Ausbildungsbeirat weiterentwickelt.
            </>,
            <>
                Um Sie breit zu qualifizieren sind im{" "}
                <Link href={"/docs/Kinder- und Jugendlichenpsychotherapie Curriculum.pdf"} target="_blank">
                    Curriculum
                </Link>{" "}
                zahlreiche Zusatzqualifikationen, wie übende und suggestive Verfahren, Hypnose und Gruppenpsychotherapie
                berücksichtigt.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Zielgruppe und Voraussetzungen",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Um die Ausbildung in Kinder- und Jugendlichenpsychotherapie zu absolvieren, wird ein Diplom oder ein
                Masterabschluss im Studiengang Psychologie, Pädagogik, Lehramt oder Sozialpädagogik vorausgesetzt.
                Abschlüsse von nicht deutschen Universitäten oder Hochschulen können ebenfalls anerkannt werden. Bei
                Fragen zur Anerkennung Ihres Abschlusses können Sie sich gerne unter{" "}
                <Link href={"mailto:ausbildung@systemica-institut.de"}>ausbildung@systemica-institut.de</Link> an uns
                wenden.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Ausbildungsgebühren und Vergütung",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Um Ihnen eine anspruchsvolle und hochwertige Ausbildung in Kinder- und Jugendlichenpsychotherapie zu
                ermöglichen, haben wir auf ein ausgewogenes Verhältnis zwischen Kosten und Einnahmen Wert gelegt. Für
                die Theoretische Ausbildung und die Selbsterfahrung fallen Kosten im Umfang von 12.720€ an. Die Kosten
                für Einzel- und Gruppensupervision sind an die Supervisor:innen direkt zu entrichten und bewegen sich je
                UE zwischen ca. 100-120€. Die Vergütung der praktischen Ausbildung erfolgt über dem vom Gesetzgeber
                definierten Niveau und entspricht derzeit 45-50€ je Therapiestunde.
            </>,
            <>
                Eine ausführliche Kostenübersicht mit zeitlicher Staffelung finden Sie in unserem{" "}
                <Link href={"/docs/Kinder- und Jugendlichenpsychotherapie.pdf"} target="_blank">
                    Ausbildungskompendium für Kinder und Jugendlichenpsychotherapie
                </Link>
                . Auf Anfrage finden wir mit Ihnen sicher auch eine individuelle Lösung.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Approbation und Abschluss der Ausbildung",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Nach Ableistung aller Ausbildungsbestandteile und bestandener staatlicher mündlicher und schriftlicher
                Prüfung kann die Approbation beim Regierungspräsidium Stuttgart beantragt werden.
            </>,
            <>
                Die schriftliche Prüfung dauert 120 Minuten und erstreckt sich auf die Grundkenntnisse in allen
                wissenschaftlich anerkannten Verfahren der Psychotherapie. Die mündliche Prüfung besteht aus zwei
                Teilen, einer Einzel- und einer Gruppenprüfung. In der Einzelprüfung sind anhand von zwei zuvor
                dokumentierten und zur Prüfung eingereichten Prüfungsfällen die Kenntnisse und Fähigkeiten zur
                Durchführung einer eigenständigen psychotherapeutischen Tätigkeit mit Kindern und Jugendlichen zu
                erbringen.
            </>,
        ],
    },
    {
        type: "accordion",
        title: "Häufig gestellte Fragen",
        accordionData: [
            {
                title: "Kann ich auch eine Doppelapprobation machen?",
                content:
                    "Für Psychologische Psychotherapeut:innen ist keine doppelte Approbation nötig, da die Approbation berufsrechtlich bereits für Kinder, Jugendliche und Erwachsene qualifiziert. Um auch psychotherapeutiche Leistungen ggü. der gesetzlichen Krankenkassen zu erbringen, ist eine Zusatzqualifizierung notwendig, die Sie auch am Systemica Institut erwerben können.",
            },
            {
                title: "Was für einen Studienabschluss benötige ich, um die Ausbildung zur Kinder- und Jugendpsychotherapeut:in zu absolvieren?",
                content:
                    "In der Regel benötigen Sie einen einschlägigen Studienabschluss in Psychologie, Pädagogik, Lehramt oder sozialer Arbeit. Mittlerweile gibt es auch einige andere zugelassene Abschlüsse. Fragen Sie uns daher gerne unter ausbildung@systemica-institut.de an, sodass wir Ihren Abschluss über das Landesprüfungsamt prüfen können.",
            },
            {
                title: "Kann ich die praktische Ausbildung in einer Lehrpraxis absolvieren?",
                content:
                    "Prinzipiell sind wir einer Erbringung der praktischen Ausbildung in Lehrpraxen aufgeschlossen. Wir können die externe Erbringung jedoch nicht garantieren, sondern müssen das immer separat über das Landesprüfungsamt und die jeweilige örtliche Kassenärztliche Vereinigung beantragen.",
            },
            {
                title: "Haben Sie auch Kooperationspartnerinnen für die praktische Tätigkeit?",
                content:
                    "Wir kooperieren mit einer Vielzahl von Kliniken und anderen stationär äquivalenten Einrichtungen im Kinder- und Jugendbereich. Gerne senden wir Ihnen die Übersicht unseres Kooperationsnetzwerks zu, wenn Sie es unter ausbildung@systemica-institut.de anfragen.",
            },
            {
                title: "Würden Sie auch mit meiner Klinik kooperieren?",
                content:
                    "Wir kooperieren mit jeder Einrichtung und Klinik, die die gesetzlichen Voraussetzungen für die Erbringung der praktischen Tätigkeit erfüllt.",
            },
        ],
    },
    {
        type: "shadedParagraph",
        title: "Wurden nicht alle Fragen beantwortet?",
        content: (
            <>
                Schreiben Sie uns gerne eine <Link href={"mailto:kontakt@systemica-institut.de"}>E-Mail</Link> oder
                rufen Sie an unter <Link href={"tel:073171886240"}>0731 718 862 40</Link>.
            </>
        ),
    },
    {
        type: "infoEvents",
        title: "Infoabende",
        categories: ["PP"],
    },
    {
        type: "simpleCard",
        title: "Kein passender Termin dabei?",
        text: "Wir ergänzen stetig weitere Termine.",
        image: notebookClockImg,
    },
    {
        type: "downloads",
        files: [
            {
                title: "KJP Ausbildungskompendium",
                link: "/docs/Kinder- und Jugendlichenpsychotherapie.pdf",
            },
            {
                title: "Curriculum",
                link: "/docs/Kinder- und Jugendlichenpsychotherapie Curriculum.pdf",
            },
        ],

        btn: {
            text: "Jetzt Bewerben",
            href: "#bewerbung",
        },
    },
];
