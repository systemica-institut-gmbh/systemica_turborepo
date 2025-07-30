import { GridSectionsDataType, HomeSectionType } from "@interfaces/index";
import Link from "next/link";

export const heroSection: HomeSectionType = {
    title: "Fachpsychotherapeutische Einzelseminare",
    text: "Theorie und Selbsterfahrung für externe Teilnehmer:innen anderer und kooperierender Weiterbildungsstätten.",
    bgColor: "bg-[#f8f9fa]",
};

export const gridSectionsData: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Theorie und Selbsterfahrung für externe Psychotherapeut:innen",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Da wir über mehrjährige Erfahrungen mit der systemisch-integrativen Psychotherapieausbildung zur
                Psychologischen Psychotherapeut:in oder zur Kinder- und Jugendlichenpsychotherapeut:in verfügen, können
                wir auf ein praxisnahes und theoretisch gut fundiertes Curriculum für die theoretische und
                selbsterfahrungsbasierte Veranstaltungen zurückgreifen.
            </>,
            <>
                Zusätzlich bieten wir verfahrensoffene fundierte Einblicke in andere psychotherapeutische Verfahren.
                Kontaktieren Sie uns unter{" "}
                <Link href={"mailto:kontakt@systemica-institut.de"}>kontakt@systemica-institut.de</Link> für ein
                unverbindliches Angebot für alle Weiterbildungsbestandteile der fachpsychotherapeutischen Weiterbildung.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Unsere Curricula und Seminare",
        size: "text-2xl md:text-3xl",
        paragraphs: [],
    },
];
