import NavLink from "@components/custom/NavLink";
import { GridSectionsDataType, HomeSectionType } from "@interfaces/index";
import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import notebookClockImg from "@/public/images/photos/notebook-clock.png";

export const heroSection: HomeSectionType = {
    title: "Approbationsausbildung in Systemisch-integrativer Therapie",
    text: "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichentherapie.",
    image: systemicaTrioImg,
    bgColor: "bg-[#F8F9FA]",
};

export const heroSubSection = [
    {
        title: "Ausrichtung",
        text: "systemisch-integrativ",
    },
    {
        title: "Standorte",
        text: "Ulm, Stuttgart oder Karlsruhe",
    },
    {
        title: "Flexibilität",
        text: "in Voll- oder Teilzeit",
    },
    {
        title: "Extras",
        text: "zahlreiche Zusatzqualifikationen",
    },
];

export const gridSectionsData: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Die psychotherapeutische Approbationsausbildung",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die Approbationsausbildung am Systemica Institut ist 2018 im Anschluss an die sozialrechtliche
                Anerkennung der Systemischen Therapie durch den Gemeinsamen Bundesausschuss möglich geworden. Mit dem
                Ziel Psychotherapeut:innen in Ausbildung (PiA) eine offene, dynamische und innovierende Atmosphäre zu
                ermöglichen, begann unter der Leitung von Prof. Dr. Hrabal die Aufbauarbeit für eine
                systemisch-integrative Approbationsausbildung. Das von Systemica entwickelte PiA-faire
                Ausbildungskonzept überzeugte Studierende, Lehrtherapeut:innen und Klinikpartner:innen gleichermaßen.
                Bereits 2021 konnte Systemica durch das überwältigende Interesse und die große Unterstützung unseres
                Lehrkörpers mit Karlsruhe und Stuttgart neben Ulm zwei weitere Standorte für die Approbationsausbildung
                anbieten. Im Jahr 2024 hat Systemica die Weiterbildungsgenehmigung für die neue fachpsychotherapeutische
                Weiterbildung bei der Landespsychotherapeutenkammer Baden-Württemberg beantragt. Mittlerweile steht
                Systemica bei Studierenden und Psychotherapeut:innen gleichermaßen für eine systemisch-integrative Aus-,
                Fort- und Weiterbildung, die fachlich aktuell, evidenzbasiert sowie erlebnis- und praxisnah vermittelt
                wird.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Systemisch-integratives Curriculum",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Unsere Dozent:innen und Supervisor:innen verfügen über langjährige Praxis und Erfahrung auf dem Gebiet
                der Systemischen Therapie. Der Großteil von ihnen besitzt neben ihrer Expertise in systemischer Therapie
                zusätzlich über eine weitere Fachkunde in einem anderen Richtlinienverfahren, sodass eine systemische
                Psychotherapieausbildung mit integrativer Ausrichtung angeboten werden kann. Neben systemischen Inhalten
                erhalten Sie fundierte Kenntnisse und praxisorientierte Einblicke in Gesprächspsychotherapie,
                Hypnotherapie, hypnosystemische Therapie, sowie tiefenpsychologische Therapie und Verhaltenstherapie.
                Der Einbezug innovativer Techniken und Methoden ist für uns selbstverständlich, sodass wir Ihnen auch
                neuere Ansätze der Psychotherapie, wie die Arbeit mit Anteilen oder Schemata vermitteln und unter
                anderem Achtsamkeit, emotionsfokussierte Ansätze und Diversität im psychotherapeutischen Setting
                berücksichtigen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Psychotherapieausbildung bei Systemica",
        size: "text-2xl md:text-3xl",
        titleTag: "h3",
        paragraphs: [
            <>
                Systemica ist ein innovatives, junges und dynamisches Aus- und Weiterbildungsinstitut mit
                systemisch-integrativem Fokus. Schulenübergreifend stellen wir Ansätze anderer therapeutischer
                Grundorientierungen utilisierend in den systemischen Kontext. Bei unserem Aus-, Fort- und
                Weiterbildungsangebot legen wir auf die fachliche und persönliche Entwicklung unserer Teilnehmer:innen
                größten Wert. Dazu sind unsere Seminare praxisnah, erfahrungsorientiert und mit starkem theoretischem
                und evidenzbasiertem Hintergrund aufgebaut. Da wir mit den Herausforderungen der Ausbildung zur
                Psychotherapeut:in vertraut sind, haben wir auf faire und würdevolle Ausbildungsbedingungen geachtet.
                Durch unser einzigartiges Kursleiter:innensystem, erhalten Sie unabhängig vom Ausbildungsabschnitt immer
                zeitnah Hilfe und Unterstützung. Neben einem individuellem jährlichen Fort- und Weiterbildungsbudget
                bieten wir Ihnen eine, über dem vom Gesetzgeber definierten Niveau, liegende Vergütung Ihrer
                Ambulanzstunden an. Auch bei Ihrer Familienplanung oder unvorhergesehenen Ereignissen möchten wir Sie
                unterstützen, sodass Sie Ihre Ausbildung kostenfrei pausieren oder verlängern können.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Bei uns haben Sie die Wahl",
        size: "text-2xl md:text-3xl",
        titleTag: "h3",
        paragraphs: [
            <>
                Systemisch-integrative Approbationsausbildung für Psychologische Psychotherapeut:innen und Kinder- und
                Jugendlichenpsychotherapeut:innen.
            </>,
        ],
    },
    {
        type: "leftBorderedSection",
        title: "Psychologische Psychotherapie",
        paragraphs: [
            <>
                Systemisch-integrative Therapie für Erwachsene, Kinder und Jugendliche wissenschaftlich fundiert und
                praxisnah erlernen.
            </>,
            <>
                <NavLink
                    href="/psychologische-psychotherapie"
                    text="Psychologische Psychotherapie"
                    target="_self"
                    color="text-[#005859]"
                />
            </>,
        ],
    },
    {
        type: "leftBorderedSection",
        title: "Kinder- und Jugendlichentherapie",
        paragraphs: [
            <>
                Systemisch-integrative Therapie für Kinder, Jugendliche und Familien wissenschaftlich fundiert und
                praxisnah erlernen.
            </>,
            <>
                <NavLink
                    href="/kinder-und-jugendlichenpsychotherapie"
                    text="Kinder- und Jugendlichentherapie"
                    target="_self"
                    color="text-[#005859]"
                />
            </>,
        ],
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
];
