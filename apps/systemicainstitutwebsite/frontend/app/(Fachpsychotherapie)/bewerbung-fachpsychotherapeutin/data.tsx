import { HomeSectionType } from "@interfaces/index";

import { FormInputGroupType } from "@interfaces/index";
import robotOpenDoorImg from "@/public/images/photos/robot-open-door.png";

export const heroSection: HomeSectionType = {
    title: "Ihre Bewerbung bei Systemica",
    text: "Ihre Bewerbung zur Fachpsychotherapeut:in ist ganzjährig möglich. Im Anschluss an die positive Prüfung Ihrer Unterlagen laden wir Sie in der Regel zeitnah zu einem Vorstellungsgespräch ein.",
    image: robotOpenDoorImg,
    bgColor: "bg-[#F8F9FA]",
};

export const checkedText = [
    {
        title: "Integrativer Fokus",
        content: "Verfahrensübergreifende systemisch-integrative Theorie und Praxis.",
    },
    {
        title: "Faire Vergütung",
        content: "Sozialrechtliche Anstellung mit fairer Vergütung.",
    },
    {
        title: "Unterstützendes Team",
        content: "Schnelle Hilfe und Unterstützung bei jedem Anliegen.",
    },
    {
        title: "Zahlreiche Zusatzqualifikationen",
        content: "PMR, AT, Hypnose, EMDR und Gruppenpsychotherapie erlernen.",
    },
    {
        title: "Digital und modern",
        content: "Unsere Plattformen unterstützen Sie bei Dokumentation und Therapie.",
    },
    {
        title: "Optimale Lernbedingungen",
        content: "Theorie und Selbsterfahrung mit kleinen Gruppen.",
    },
];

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
        title: "Angaben zur Weiterbildung",
        fields: [
            {
                type: "select",
                options: [
                    "",
                    "Systemische Therapie Erwachsene",
                    "Systemische Therapie Kinder und Jugendliche",
                    "Systemische Therapie im Rahmen der Neuropsychologischen Psychotherapie",
                ],
                name: "bitte-auswählen",
                placeholder: "Ich interessiere mich für das folgende Gebiet *",
                value: "",
                classNames: "md:row-start-2 md:col-span-4",
                required: true,
            },
            {
                type: "select",
                multipleSelect: true,
                options: [
                    "Spezielle Schmerzpsychotherapie",
                    "Systemische Therapie Erwachsene",
                    "Systemische Therapie Kinder und Jugendliche",
                ],
                name: "spezielle-schmerzpsychotherapie",
                placeholder: "Ich interessiere mich für die folgenden Bereiche *",
                value: "",
                classNames: "md:row-start-3 md:col-span-4",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4 md:grid-cols-4",
    },
    {
        title: "Nachricht und Anlagen",
        fields: [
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
