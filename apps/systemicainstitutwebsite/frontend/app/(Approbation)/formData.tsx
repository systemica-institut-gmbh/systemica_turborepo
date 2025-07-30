import { FormInputGroupType, SectionCardType } from "@interfaces/index";

import phoneIcon from "@/public/images/icons/phone.svg";
import mailIcon from "@/public/images/icons/mail.svg";
import sabinaHaaseImg from "@/public/images/people/sabina-haase.png";

export const formInputGroups: FormInputGroupType[] = [
    {
        title: "Persönliche Angaben",
        fields: [
            {
                type: "select",
                options: ["", "Herr", "Frau", "Divers"],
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
                placeholder: "Vorname *",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
                required: true,
            },
            {
                type: "text",
                name: "lname",
                placeholder: "Nachname *",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
                required: true,
            },
            {
                type: "number",
                name: "phone",
                placeholder: "Telefon *",
                value: "",
                classNames: "md:row-start-3 md:col-span-2",
                required: true,
            },
            {
                type: "email",
                name: "email",
                placeholder: "E-Mail *",
                value: "",
                classNames: "md:row-start-3 md:col-span-2",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4 md:grid-cols-4",
    },

    {
        title: "Angaben zur Ausbildung",
        fields: [
            {
                type: "text",
                name: "studiengang",
                placeholder: "Studiengang",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
            },
            {
                type: "text",
                name: "universität",
                placeholder: "Universität",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
            },
        ],
        classNames: "grid gap-8 mb-4 md:grid-cols-4",
    },

    {
        title: "Ich interessiere mich für folgende Ausbildung",
        fields: [
            {
                type: "select",
                options: ["", "Psychologische Psychotherapie", "Kinder- und Jugendlichenpsychotherapie"],
                name: "bitte-wählen",
                placeholder: "Bitte wählen",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
            },
            {
                type: "date",
                name: "ausbildungsbeginn",
                placeholder: "Ausbildungsbeginn *",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4 md:grid-cols-4",
    },
    {
        title: "Nachricht und Anlagen",
        fields: [
            {
                type: "text",
                name: "message",
                placeholder: "Betreff *",
                value: "",
                classNames: "",
                required: true,
            },
            {
                type: "textarea",
                name: "message",
                placeholder: "Nachricht *",
                value: "",
                classNames: "",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4",
    },
];

export const sectionCardData: SectionCardType = {
    type: "card",
    personName: "Frau Haase.",
    text: "Auf Ihre Bewerbung oder Fragen zur Ausbildung freut sich",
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
