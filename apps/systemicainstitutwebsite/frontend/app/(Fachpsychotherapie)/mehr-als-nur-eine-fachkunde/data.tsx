import { CarouselImageCardType, HomeSectionType, GridSectionsDataType } from "@interfaces/index";

import scaleHeadWoodImg from "@/public/images/photos/scale-head-wood.png";
import notebookClockImg from "@/public/images/photos/notebook-clock.png";
import notebookCoffeeMiniImg from "@/public/images/photos/notebook-coffee-mini.png";
import trioPuppetsMiniImg from "@/public/images/photos/trio-puppets-mini.png";
import robotOpenDoorMiniImg from "@/public/images/photos/robot-open-door-mini.png";
import robotAidSmallImg from "@/public/images/photos/robot-aid-small.png";
import systemicaTrioSmallImg from "@/public/images/people/systemica-trio-small.png";
import phoneIcon from "@/public/images/icons/phone-green.svg";
import mailIcon from "@/public/images/icons/mail-green.svg";
import madlenRighiImg from "@/public/images/people/madlen-righi.png";
import sabinaHaaseImg from "@/public/images/people/sabina-haase.png";
import NavLink from "@components/custom/NavLink";

export const heroSection: HomeSectionType = {
    title: "Mehr als nur eine Fachkunde",
    text: "Verklammerte fachpsychotherapeutische Weiterbildung in mehr als nur einem Richtlinienverfahren.",
    image: scaleHeadWoodImg,
    bgColor: "bg-[#F8F9FA]",
};

export const carouselCards: CarouselImageCardType[] = [
    {
        type: "image",
        image: notebookCoffeeMiniImg,
        text: "Infoveranstaltungen",
        href: "veranstaltungen",
    },
    {
        type: "image",
        image: robotAidSmallImg,
        text: "Fachpsychotherapeutische Weiterbildung",
        href: "/fachpsychotherapeutische-weiterbildung",
    },
    {
        type: "image",
        image: systemicaTrioSmallImg,
        text: "Fachpsychotherapie - Erwachsene",
        href: "/fachpsychotherapie-fuer-erwachsene",
    },
    {
        type: "image",
        image: trioPuppetsMiniImg,
        text: "Fachpsychotherapie - Kinder und Jugendliche",
        href: "/fachpsychotherapie-fuer-kinder-und-jugendliche",
    },
    {
        type: "image",
        image: robotOpenDoorMiniImg,
        text: "Bewerbung",
        href: "/bewerbung-fachpsychotherapeutin",
    },
];

export const gridSectionsData: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Systemisch-integrative Ausrichtung",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Unser Aus-, Fort- und Weiterbildungsangebot ist grundsätzlich systemisch-integrativ ausgerichtet, sodass
                wir immer wieder Einblicke in andere psychotherapeutische Verfahren, Methoden und Techniken geben und
                diese in den allgemeineren systemischen Kontext einordnen. Der Erwerb einer zusätzlichen Fachkunde ist
                zwar immer mit zusätzlichem Aufwand aber auch mit einem großen Mehrwert verbunden. So ist die Passung
                zwischen Therapeut:in und Patient:in ein wesentlicher Faktor für die therapeutisch positiv induzierte
                Veränderung und damit für den Behandlungserfolg. Bei Systemica glauben wir daran, dass durch das
                Erlernen eines weiteren Verfahrens auch eine Haltungsänderung eintritt und schwieriges Erleben und
                Verhalten in einem breiteren Kontext gesehen werden kann. So kann zum Beispiel, wenn eine Patient:in für
                sich Erklärungen sucht oder spezifisch ein Symptom bearbeiten möchte, ein verhaltenstherapeutisches
                Behandlungskonzept dem systemischen überlegen sein. Tiefenpsychologisch therapeutische Konzepte können
                ihre Vorteile dabei ausspielen, wenn Patient:innen eine längerfristige Begleitung wünschen und die
                Deutungshoheit und Fähigkeit zur selben bei der Therapeut:in sehen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Gemeinsamkeiten und Unterschiede zwischen ST und TP",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die prägendste Gemeinsamkeit zwischen tiefenpsychologisch fundierter Psychotherapie und systemischer
                Therapie liegt darin, dass beide die Geschlichtlichkeit und damit die individuelle und einzigartige
                Biographie als einen wesentlichen Faktor für psychische Krankheit und Gesundheit identifizieren.
                Psychodynamisch gesehen sind frühkindliche Familienerfahrungen und die familiäre Atmosphäre prägend für
                die Ausprägung einer dispositionalen Neurosenstruktur, die auch bevorzugte Abwehrmechanismen bedingt.
                Systemisch gesehen spielt die Familienhistorie eine große Rolle bei der transgenerationalen Weitergabe
                von Aufträgen und Lebensmottos, aber auch in Strukturen und Grenzen von Familien, durch die sie sich
                beispielsweise von anderen abgrenzen. Beide Verfahren konzeptualisieren die psychische Symptomatik nicht
                als unidirektionale Wirkung eines einzelnen Ereignisses oder Problems, sondern als Konsequenz oder Folge
                der versuchten Lösung eines schwierigen Problems. Das erklärt auch die größere Distanz zur
                Instruktionalität und Manualisierung von therapeutischen Strategien, da unterschiedliche Probleme zu
                einem unterschiedlichem Bewältigungs- oder Lösungsverhalten führen können. Unterschiede zeigen sich im
                Sprachgebrauch und der Interpretation patienteneigener Reaktionen, sodass systemische Therapeut:innen
                wohlwollende und positiv umschriebene nicht defizitäre Begriffe verwenden, während Psychodynamiker:innen
                zu dispositionalen Charakterbeschreibungen neigen.
            </>,
            <>
                <NavLink
                    href="/mehr-als-nur-eine-fachkunde"
                    target="_self"
                    text="Mehr zur Systemisch-psychodynamischen Therapie erfahren"
                    inline
                />
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Gemeinsamkeiten und Unterschiede zwischen ST und VT",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Gemeinsamkeiten und Unterschiede zwischen systemischer und Verhaltenstherapie sind vielfältig. So sind
                beide Verfahren von der Ausrichtung stark ziel- und veränderungsorientiert. Dazu ist in beiden Fällen
                die Operationalisierung des Problems notwendig. Während die systemische Therapie jedoch die Lösung des
                Problems nicht in der exakten Erkundung von schwierigem Erleben und Verhalten sieht und eher
                transdiagnostisch arbeitet, orientiert sich die Verhaltenstherapie präzise an der Symptomlage und den
                daraus resultierenden Behandlungstechniken. Nichtsdestotrotz sehen beide Verfahren Grundannahmen und
                Lebensprägung als einen wesentlichen Bestandteil von Problemkonstruktionen oder Dysfunktionalität.
                Realitätstesten und Infragestellen sind somit in beiden Verfahren repräsentierte Techniken. Hinsichtlich
                der Störungskonzepte bedienen sich Systemiker:innen der Zirkularität im Gegensatz zur linealen
                verhaltenstherapeutischen Ursache-Wirkungs-Konzeptualisierung. So wird davon ausgegangen, dass es keine
                Verhaltenskette gibt, die nicht wieder auf den Ausgangspunkt zurückwirkt. Im therapeutischen
                Sprachgebrauch ist die Verhaltenstherapie gemäß ihres Störungsmodells defizitorientiert, aber auch
                sachlich beschreibender als die systemische Therapie.
            </>,
            <>
                <NavLink
                    href="/mehr-als-nur-eine-fachkunde"
                    target="_self"
                    text="Mehr zur Systemisch-behavioralen Therapie erfahren"
                    inline
                />
            </>,
        ],
    },
    {
        type: "infoEvents",
        title: "Infoabende",
        categories: ["FP"],
    },
    {
        type: "simpleCard",
        title: "Kein passender Termin dabei?",
        text: "Wir ergänzen stetig weitere Termine.",
        image: notebookClockImg,
    },
    {
        type: "card",
        text: "Bei Fragen kontaktieren Sie bitte ",
        personName: "Frau Haase.",
        links: [
            {
                icon: phoneIcon,
                text: "0731 718 862 42",
                href: "tel:073171886242",
                altText: "Phone icon",
            },
            {
                icon: mailIcon,
                text: "E-Mail schreiben",
                href: "mailto:kontakt@systemica-institut.de",
                altText: "Terminal icon",
            },
        ],
        image: sabinaHaaseImg,
        imgAltText: "Sabina Haase portrait",
        dynamicContent: true,

        mediaQueryCard: {
            type: "card",
            text: "Bei Fragen kontaktieren Sie bitte ",
            personName: "Frau Haase.",
            links: [
                {
                    icon: phoneIcon,
                    text: "0731 718 862 42",
                    href: "tel:073171886242",
                    altText: "Phone icon",
                },
                {
                    icon: mailIcon,
                    text: "E-Mail schreiben",
                    href: "mailto:kontakt@systemica-institut.de",
                    altText: "Terminal icon",
                },
            ],
            image: sabinaHaaseImg,
            imgAltText: "Sabina Haase portrait",
            absoluteImg: true,
        },
    },
];
