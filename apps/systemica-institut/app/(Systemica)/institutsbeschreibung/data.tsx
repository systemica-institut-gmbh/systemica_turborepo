import { FormInputGroupType, HomeSectionType } from "@interfaces/index";

import systemicaSackImg from "@/public/images/photos/systemica-sack.png";
import greenBrownKnotImg from "@/public/images/photos/green-brown-note.png";

export const heroSection: HomeSectionType = {
    title: "Herzlich willkommen bei Systemica",
    text: "Bei unserem Aus-, Fort- und Weiterbildungsangebot legen wir auf die fachliche und persönliche Entwicklung unserer Teilnehmer:innen größten Wert. Dazu sind unsere Seminare für die psychotherapeutische und ärztliche Aus-, Fort- und Weiterbildung praxisnah, erfahrungsorientiert und mit starkem theoretischem und evidenzbasiertem Hintergrund aufgebaut. Wir fördern die Entwicklung einer konstruktiven systemischen Haltung verbunden mit einer offenen und kreativen Denk- und Arbeitsweise.",
    links: [
        {
            text: "Unsere Philosophie und Werte",
            href: "/philosophie-und-werte",
        },
    ],
    bgColor: "bg-[#F8F9FA]",
};

export const alternatingGridSection = [
    {
        title: "Qualitätssicherung in der Lehre",
        text: "Unsere Aus-, Fort- und Weiterbildungsangebote orientierten sich an den aktuellen wissenschaftlichen und fachlichen Inhalten, beziehen innovative Ideen und Konzepte mit ein und sind mit der wissenschaftlichen Forschung verzahnt. Alle von Systemica angebotenen Veranstaltungen, Seminare und Curricula werden kontinuierlich evaluiert und laufend fortentwickelt. Evaluationsergebnisse werden transparent besprochen und reflektiert. Wir leben ein lebendiges Lehrangebot, das sich auf der Basis der Rückmeldungen der Teilnehmer:innen weiterentwickelt.",
        image: systemicaSackImg,
        customClasses: "",
        bg: "bg-[#fff]",
    },
    {
        title: "Nutzenstiftende Kooperation",
        text: "Durch einen offenen Austausch und der daraus resultierenden Vernetzung versprechen wir uns Integration und kontinuierliche Neuerfindung. Wir schließen uns mit anderen Instituten, Kliniken und klinischen Einrichtungen sowie Universitäten zusammen, um gemeinsam etwas Neues zu erschaffen und voneinander zu lernen.",
        image: greenBrownKnotImg,
        customClasses: "md:flex-row-reverse",
        link: {
            text: "Unsere Kooperationen ansehen",
            href: "/kooperationspartner",
        },
        bg: "bg-[#fff]",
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
        title: "Nachricht",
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
