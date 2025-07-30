import Link from "next/link";

import {
    SectionParagraphType,
    SectionCardType,
    SectionInfoType,
    LeftBorderedSectionType,
    TherapistType,
    FormInputGroupType,
} from "@/interfaces";

import phoneIcon from "@/public/images/icons/phone-blue.svg";
import mailIcon from "@/public/images/icons/mail-blue.svg";
import aboutIcon from "@/public/images/icons/about-blue.svg";
import sabinaHaaseImg from "@/public/images/people/sabine-haase.png";
import demnächstImg from "@/public/images/people/demnachst.png";
import henrietteImg from "@/public/images/people/henriette-full.jpg";
import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import NavLink from "@/components/custom/NavLink";

export const heroSectionData = {
    title: "Bei uns sind Sie in guten Händen",
    text: "Systemica steht für eine evidenzbasierte und hochwertige Psychotherapie und Beratung. Unser Psychotherapie teamnimmt sich Zeit und passen die Behandlung Ihren individuellen Bedürfnissen und Herausforderungen an. Im Vordergrund steht dabei ein vertrauensvoller therapeutischer Rahmen, der es Ihnen ermöglicht neue Perspektiven und Lösungen für sich selbst zu entwickeln.",
    image: systemicaTrioImg,
};

export const gridSectionsData: (SectionParagraphType | LeftBorderedSectionType | SectionCardType | SectionInfoType)[] =
    [
        {
            type: "paragraph",
            title: "Unsere psychotherapeutische Ambulanz in Ulm, Stuttgart und Karlsruhe",
            paragraphs: [
                <>
                    Systemica ist ein staatlich anerkanntes{" "}
                    <Link href={"https://systemica-institut.de/"} target="_blank">
                        Aus-, Fort- und Weiterbildungsinstitut für Systemische Psychotherapie
                    </Link>
                    , das an den Standorten Ulm, Stuttgart und Karlsruhe über angeschlossene Institutsambulanzen
                    verfügt. Jede Ambulanz ist dabei gemäß § 117 SGB V für Systemische Therapie ermächtigt, sodass wir
                    mit allen gesetzlichen Krankenkassen abrechnen können und zur Behandlung aller psychischer Störungen
                    mit Krankheitswert zugelassen sind. Sie können unsere Leistungen grundsätzlich ohne Überweisung
                    durch ärztliche Kolleg:innen in Anspruch nehmen. Unser <Link href={"/team"}>Behandlungsteam</Link>{" "}
                    besteht aus Psycholog:innen, die sich nach Ihrem abgeschlossenem Studium dazu entschlossen haben
                    eine weitere postgraduale Ausbildung zur Psychotherapeut:in zu absolvieren. Alle unsere
                    Therapeut:innen verfügen über therapeutische Berufserfahrung im ambulanten und stationären Bereich.
                    Im Hintergrund sind weitere Mitarbeiter:innen sowie erfahrene und anleitende Psychotherapeut:innen
                    in unserer Ambulanz tätig, um Ihnen eine Psychotherapie oder Beratung auf dem neuesten
                    wissenschaftlichen Stand sicherzustellen. Zusätzlich werden alle Therapien durch erfahrene
                    Psychotherapeut:innen engmaschig supervidiert, sodass wir Ihnen eine hohe Behandlungsqualität
                    garantiert können.
                </>,
            ],
        },
        {
            type: "paragraph",
            title: "Therapie- und Beratungsangebot",
            paragraphs: [
                <>Systemisch erleben in Therapie und Beratung. Weil Klient:innen Ihre eigenen Experten sind.</>,
            ],
        },
        {
            type: "leftBorderedSection",
            title: "Psychotherapie für Erwachsene",
            paragraphs: [
                <>Ambulante psychotherapeutische Behandlung von Erwachsenen mit Systemischer Therapie.</>,
                <>
                    <NavLink
                        href="/psychotherapie-fur-erwachsene"
                        text="Psychotherapie für Erwachsene"
                        target="_self"
                        color="text-[#005859]"
                        inline
                    />
                </>,
            ],
        },
        {
            type: "leftBorderedSection",
            title: "Psychotherapie für Kinder und Jugendliche",
            paragraphs: [
                <>Ambulante psychotherapeutische Behandlung von Kindern und Jugendlichen mit Systemischer Therapie.</>,
                <>
                    <NavLink
                        href="/psychotherapie-fur-kinder-und-jugendliche"
                        text="Psychotherapie für Kinder und Jugendliche"
                        target="_self"
                        color="text-[#005859]"
                        inline
                    />
                </>,
            ],
        },
        {
            type: "leftBorderedSection",
            title: "Beratung und Therapie für Familien und Paare",
            paragraphs: [
                <>Beratung und Therapie für Paare und Familien auf Selbstzahlerbasis.</>,
                <>
                    <NavLink
                        href="/beratung-und-therapie-fur-paare-und-familien"
                        text="Beratung und Therapie für Paare und Familien"
                        target="_self"
                        color="text-[#005859]"
                        inline
                    />
                </>,
            ],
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
            unResponsive: true,
        },
        {
            type: "info",
            icon: aboutIcon,
            iconAlt: "info about",
            text: "Sie interessieren sich für eine Ausbildung oder Weiterbildung zur Psychotherapeut:in? Wir freuen uns darauf, Sie kennen zu lernen.",
            color: "text-[#1e9091]",
            bg: "bg-[#eff8f8]",
            border: "border-[#d0e9e9]",
        },
    ];

export const therapistsData: TherapistType[] = [
    {
        image: demnächstImg,
        name: "Demnächst",
        title: "Psychologische Psychotherapeutin",
        location: "Karlsruhe",
    },
    {
        image: henrietteImg,
        name: "Henriette Reincke",
        title: "PiA",
        location: "Karlsruhe",
    },
    {
        image: demnächstImg,
        name: "Demnächst",
        title: "Psychologische Psychotherapeutin",
        location: "Karlsruhe",
    },
    {
        image: henrietteImg,
        name: "Henriette Reincke",
        title: "PiA",
        location: "Karlsruhe",
    },
];

export const formInputGroups: FormInputGroupType[] = [
    {
        title: "Persönliche Angaben",
        fields: [
            {
                type: "select",
                name: "salutation",
                placeholder: "Anrede",
                value: "",
                classNames: "md:col-start-1 md:col-span-1",
            },
            {
                type: "text",
                name: "title",
                placeholder: "Titel",
                value: "",
                classNames: "md:col-start-2 md:col-span-1",
            },
            {
                type: "text",
                name: "fname",
                placeholder: "Vorname*",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
                required: true,
            },
            {
                type: "text",
                name: "lname",
                placeholder: "Nachname*",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
                required: true,
            },
            {
                type: "text",
                name: "phone",
                placeholder: "Telefon",
                value: "",
                classNames: "md:row-start-3 md:col-span-2",
            },
            {
                type: "email",
                name: "email",
                placeholder: "E-Mail Adresse*",
                value: "",
                classNames: "md:row-start-3 md:col-span-2",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4 md:grid-cols-4",
    },
    {
        title: "Nachricht",
        fields: [
            {
                type: "text",
                name: "message",
                placeholder: "Betreff*",
                value: "",
                classNames: "",
                required: true,
            },
            {
                type: "textarea",
                name: "message",
                placeholder: "Nachricht*",
                value: "",
                classNames: "",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4",
    },
];
