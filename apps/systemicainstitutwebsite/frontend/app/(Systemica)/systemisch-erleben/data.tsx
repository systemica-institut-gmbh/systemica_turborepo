import { CarouselCustomCardType, HomeSectionType, VideoCardType } from "@interfaces/index";

export const heroSection: HomeSectionType = {
    title: "Systemisch Erleben",
    text: "Unsere Videobeiträge geben Ihnen Einblicke in unsere systemische Denk- und Arbeitsweise. Praktikant:innen sind gerne willkommen.",
    bgColor: "bg-[#F8F9FA]",
};

export const cardsOnBlueBg: CarouselCustomCardType[] = [
    {
        type: "custom",
        title: "Infoveranstaltungen",
        content: [
            <>
                An unseren Infoveranstaltungen stellen wir Ihnen neben unseren systemischen-integrativen Aus-, Fort- und
                Weiterbildungsangeboten auch unser Institut näher vor.
            </>,
            <>
                Selbstverständlich haben Sie auch die Möglichkeit alle für Sie relevanten Fragen zu stellen und sich mit
                anderen Teilnehmer:innen auszutauschen.
            </>,
            <>
                Sollten Sie an unseren Infoveranstaltungen zeitlich verhindert sein, können Sie gerne auch auf unsere
                aufgezeichnete Infoveranstaltung zurückgreifen.
            </>,
        ],
        links: [
            {
                text: "Zu unseren Live-Terminen",
                href: "/infoveranstaltugen",
            },
        ],
    },
    {
        type: "custom",
        title: "Fachvorträge",
        content: [
            <>
                In Kooperation mit Universitäten, Hochschulen oder Kliniken und anderen Bildungseinrichtungen bieten wir
                regelmäßig Fachvorträge zu verschiedenen Themen an.
            </>,
            <>
                Gegenwärtig haben wir mit den folgenden Fachvorträgen, die wir auch als Aufzeichnungen zur Verfügung
                stellen, gute Erfahrungen gemacht:
            </>,
            <>
                <ul className="list-disc p-4">
                    <li>Systemische Therapie im Kontext der anderen Richtlinienverfahren</li>
                    <li>Systemisch-integrative Fallkonzeption</li>
                    <li>Systemisches Denken in therapeutischen Kontexten</li>
                </ul>
            </>,
            <>Alle Fachvorträge dauern ca. 90 Minuten und bieten ausreichende Möglichkeiten Fragen zu stellen.</>,
        ],
        links: [
            {
                text: "Kostenfreien Vortrag anfragen",
                href: "/kontakt",
            },
        ],
    },
    {
        type: "custom",
        title: "Praktika",
        content: [
            <>
                Selbstverständlich bieten wir Interessent:innen, die sich noch im Studium befinden, die Möglichkeit bei
                uns zu hospitieren oder Ihr Praktikum zu absolvieren.
            </>,
            <>
                Während des Praktikums bearbeiten Sie in der Regel ein eigenes Projekt und erhalten einen fundierten
                Einblick in den Instituts- und Ambulanzbetrieb. Insofern Patient:innen ihr Einverständnis geben, ist
                selbstverständlich auch eine Teilnahme an den psychotherapeutischen Einzel- und Gruppensitzungen
                möglich.
            </>,
            <>
                Für Ihre Bewerbung brauchen wir Ihren Lebenslauf und eine aktuelle Leistungsübersicht sowie Angaben zur
                zeitlichen Dauer und Ihrem gewünschten Start.
            </>,
        ],
        links: [
            {
                text: "Praktikumsplatz anfragen",
                href: "/kontakt",
            },
        ],
    },
];

export const videoCards: VideoCardType[] = [
    {
        type: "video",
        title: "Aus-, Fort- und Weiterbildung zur Psychotherapeut:in am Systemica Institut",
        speaker: "Dominik Rotter",
        duration: "45:03",
        targetGrp:
            "Für alle, die sich für die Aus- und Weiterbildung zur Psychotherapeut:in am Systemica Institut interessieren.",
        description:
            "Der Vortrag stellt neben einer kurzen Vorstellung der Systemischen Therapie, den Aufbau der Ausbildung zur Psychologischen Psychotherapeut:in sowie die Besonderheiten in der Aus- und Weiterbildung am Systemica Institut vor.",
    },
    {
        type: "video",
        title: "Systemische Therapie im Kontext der anderen Richtlinienverfahren",
        speaker: "Dominik Rotter",
        duration: "45:03",
        targetGrp:
            "Für alle, die mehr über die Gemeinsamkeiten und Unterschiede zwischen Systemischer Therapie, Verhaltenstherapie und den psychodynamischen Verfahren erfahren möchten.",
        description:
            "Der Vortrag vergleicht die verschiedenen Richtlinienverfahren auf 12 Dimensionen und gibt einen guten Überblick über die individuelle Passung zum jeweiligen Richtlinienverfahren. Die systemische Denkweise in Bezug auf psychisches Erleben und Verhalten wird ausführlich dargestellt.",
    },
    // {
    //   type: 'video',
    //   title: 'Systemisch-integrative Fallkonzeption',
    //   speaker: 'Dominik Rotter',
    //   duration: '45:03',
    //   targetGrp:
    //     'Für alle, die sich für die Fallkonzeption eines Störungsbildes aus Sicht der verschiedenen psychotherapeutischen Schulen interessieren.',
    //   description:
    //     'Der Vortrag stellt anhand einer Kasuistik/ eines Falles die psychotherapeutische Fallkonzeptualisierung dar und geht insbesondere auf das jeweilige schulenspezifische Erklärungsmodell und den daraus resultierenden Behandlungsplan, einschließlich spezieller Techniken und Methoden ein.',
    // },
    // {
    //   type: 'video',
    //   title: 'Systemisches Denken in therapeutischen Kontexten',
    //   speaker: 'Dominik Rotter',
    //   duration: '45:03',
    //   targetGrp:
    //     'Für alle, die sich für die systemische Sicht auf Symptome, Diagnosen und Krankheiten interessieren.',
    //   description:
    //     'Der Vortrag macht die systemische Sichtweise und Philosophie für den medizinischen Krankheitskontext sichtbar und beleuchtet systemische Prinzipien in der psychotherapeutischen Haltung und Arbeit mit Klient:innen mit psychischem Störungswert.',
    // },
];
