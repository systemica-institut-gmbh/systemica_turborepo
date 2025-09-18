import { HomeSectionType, OpenPositionType, SectionCardType } from "@interfaces/index";

import sparkleIcon from "@/public/images/icons/sparkle.svg";
import dashBorderedSquareIcon from "@/public/images/icons/dash-bordered-square.svg";
import chatIcon from "@/public/images/icons/chat.svg";
import handshakeIcon from "@/public/images/icons/handshake.svg";
import scanDocumentsIcon from "@/public/images/icons/scan-documents.svg";
import personChatIcon from "@/public/images/icons/person-chat.svg";
import feedbackIcon from "@/public/images/icons/feedback.svg";
import phoneIcon from "@/public/images/icons/phone.svg";
import mailIcon from "@/public/images/icons/mail.svg";
import sabinaHaaseImg from "@/public/images/people/sabina-haase.png";

export const heroSection: HomeSectionType = {
    title: "Arbeiten bei Systemica",
    text: "Systemica steht für gegenseitige Wertschätzung, flache Hierarchien, große Gestaltungsfreiräume und flexible Arbeitszeitmodelle.",
    links: [
        {
            text: "Offene Stellen ansehen",
            href: "/karriere#stellen",
            target: "_self",
        },
    ],
    bgColor: "bg-[#f8f9fa]",
};

export const iconData = [
    {
        icon: sparkleIcon,
        title: "Gegenseitige Wertschätzung",
        text: "Arbeit sollte Spaß machen. Wir fördern den Austausch untereinander über Teamevents und schaffen individuelle Fördermöglichkeiten, um Ihr Profil zu schärfen.",
    },
    {
        icon: dashBorderedSquareIcon,
        title: "Große Gestaltungsfreiräume",
        text: "Wir denken nicht in rigiden und starren Mustern. Wir möchten uns weiterentwickeln. Innovationen und Ideen stehen wir offen und interessiert gegenüber.",
    },
    {
        icon: chatIcon,
        title: "Flache Hierarchien",
        text: "Flache Hierarchien und eine Du-Kultur stehen für uns an der Tagesordnung. Wir wollen wechselseitig voneinander lernen und gemeinsam wachsen.",
    },
    {
        icon: handshakeIcon,
        title: "Flexible Arbeitszeitmodelle",
        text: "Wir bewerten Leistung statt Sitzfleisch. Selbstverständlich steht unseren Mitarbeiter:innen das Home-Office zur Verfügung.",
    },
];

export const checkedText = [
    "HMöglichkeit zur Mitarbeit im Home-Office.",
    "Regelmäßige kostenlose Fort- und Weiterbildungsmöglichkeiten.",
    "Kostenfreie Heiß- und Kaltgetränke in unseren Räumlichkeiten.",
    "Attraktive Vergütung mit überdurchschnittlich vielen Urlaubstagen.",
    "Ausstattung mit technischen Arbeitsmitteln, wie Smartphone und Laptop.",
    "Individuelle Gesundheitsförderung durch rückenschonende Arbeitsmöbel.",
];

export const interviewProcessData = [
    {
        title: "Prüfung Ihrer Unterlagen",
        text: "Nach Eingang Ihrer Unterlagen erhalten Sie eine Eingangsbestätigung. Anschließend benötigen wir zwei bis drei Wochen um Ihre Bewerbungsunterlagen zu prüfen.",
        icon: scanDocumentsIcon,
    },
    {
        title: "Persönliche Kennenlerngespräche",
        text: "In einem oder mehreren gemeinsamen Gesprächen lernen wir einander kennen und haben die Möglichkeit uns gegenseitig Fragen zu stellen. Gerne bieten wir Ihnen auch ein digitales Gespräch an.",
        icon: personChatIcon,
    },
    {
        title: "Persönliches Feedback",
        text: "Spätestens eine Woche nach dem gemeinsamen Kennenlernen bekommen Sie von uns eine Rückmeldung zu Ihrer Bewerbung. Auf Wunsch geben wir Ihnen auch ein persönliches Feedback.",
        icon: feedbackIcon,
    },
];

export const openPositions: OpenPositionType[] = [
    {
        type: "career",
        id: "initiativbewerbung-m-w-d",
        title: "Initiativbewerbung (m/w/d)",
        location: "Ulm, Karslruhe & Stuttgart",
        date: "flexibel",
        positionType: "Voll- & Teilzeit",
        description: "Wir freuen uns auf Ihre Initiativbewerbung",
    },
    {
        type: "career",
        id: "psychotherapeutischer-fachdienst-m-w-d",
        title: "Psychotherapeutischer Fachdienst (m/w/d)",
        location: "Ulm, Karslruhe & Stuttgart",
        date: "flexibel",
        positionType: "Voll- und Teilzeit",
        description: "Unterstützung für unsere psychotherapeutischen Institutsambulanzen.",
    },
    {
        type: "career",
        id: "psychotherapeut-m-w-d",
        title: "Psychotherapeut (m/w/d)",
        location: "Ulm, Karslruhe & Stuttgart",
        date: "flexibel",
        positionType: "Voll- & Teilzeit",
        description: "Recherche, Konzeptarbeit und Gestaltung von digitalen Behandlungsangeboten.",
    },
];

export const sectionCardData: SectionCardType = {
    type: "card",
    personName: "Frau Haase.",
    text: "Auf Ihre Fragen zur Bewerbung freut sich",
    links: [
        {
            icon: phoneIcon,
            text: "0731 718 862 40",
            href: "tel:073171886240",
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
    unResponsive: true,
};
