import { SiteLinkGroup } from "@interfaces/index";
import { getAllBlogData } from "@utils/lib";

export const siteLinks: SiteLinkGroup[] = [
    {
        title: "Approbation",
        titleUrl: "/approbation",
        links: [
            {
                text: "Approbationsausbildung",
                url: "/approbationsausbildung",
            },
            {
                text: "Psychologische Psychotherapie",
                url: "/psychologische-psychotherapie",
            },
            {
                text: "Kinder- und Jugendlichentherapie",
                url: "/kinder-und-jugendlichenpsychotherapie",
            },
            {
                text: "Zusatzqualifizierungen unseres Curriculums",
                url: "/zusatzqualifikationen",
            },
            {
                text: "Ihre Bewerbung bei Systemica",
                url: "/bewerbung",
            },
        ],
    },
    {
        title: "Systemica",
        titleUrl: "/systemica",
        links: [
            {
                text: "Team",
                url: "/team",
            },
            {
                text: "Systemisch Erleben",
                url: "/systemisch-erleben",
            },
            {
                text: "Institutsbeschreibung",
                url: "/institutsbeschreibung",
            },
            {
                text: "Systemische Psychotherapie",
                url: "/systemische-psychotherapie",
            },
            {
                text: "Philosophie und Werte",
                url: "/philosophie-und-werte",
            },
            {
                text: "Kooperationseinrichtungen",
                url: "/kooperationspartner",
            },
            {
                text: "Standorte",
                url: "/standorte",
            },
        ],
    },
    {
        title: "Fachpsychotherapie",
        titleUrl: "/fachpsychotherapie",
        links: [
            {
                text: "Fachpsychotherapeutische Weiterbildung",
                url: "/fachpsychotherapeutische-weiterbildung",
            },
            {
                text: "Fachpsychotherapie für Erwachsene",
                url: "/fachpsychotherapie-fuer-erwachsene",
            },
            {
                text: "Fachpsychotherapie für Kinder und Jugendliche",
                url: "/fachpsychotherapie-fuer-kinder-und-jugendliche",
            },
            {
                text: "Fachpsychotherapie für Neuropsychologie",
                url: "/fachpsychotherapie-fuer-neuropsychologie",
            },
            {
                text: "Fachpsychotherapeutische Einzelseminare",
                url: "/fachpsychotherapeutische-einzelseminare",
            },
            {
                text: "Mehr als nur eine Fachkunde",
                url: "/mehr-als-nur-eine-fachkunde",
            },
            {
                text: "Kooperation bei externer Weiterbildungsstätte",
                url: "/kooperation-bei-externer-weiterbildungsstaette",
            },
            {
                text: "Bewerbung Fachpsychotherapie",
                url: "/bewerbung-fachpsychotherapeutin",
            },
        ],
    },
    {
        title: "Kooperationen",
        titleUrl: "/kooperationspartner",
        links: [
            {
                text: "psychofy®",
                url: "https://psychofy.de",
                target: "_blank",
            },
        ],
    },
    {
        title: "Veranstaltungen",
        titleUrl: "/veranstaltungen",
        links: [
            {
                text: "Veranstaltungsüberblick",
                url: "/veranstaltungen",
            },
        ],
    },
    {
        title: "Mehr von Systemica",
        titleUrl: "/systemica",
        links: [
            {
                text: "Kalender",
                url: "/kalender",
            },
            {
                text: "Ambulanz",
                url: "/ambulanz",
            },
            {
                text: "Karriere",
                url: "/karriere",
            },
            // {
            //   text: 'Seminarraum',
            //   url: '/seminarraum',
            // },
            {
                text: "Aktuelles",
                url: "/aktuelles",
            },
            {
                text: "Forum",
                url: "https://meta.systemica-institut.de",
                target: "_blank",
            },
            {
                text: "Kontakt",
                url: "/kontakt",
            },
            {
                text: "Impressum",
                url: "/impressum",
            },
            {
                text: "Datenschutz",
                url: "/datenschutz",
            },
            {
                text: "AGB",
                url: "/agb",
            },
        ],
    },
];

export const blogs: SiteLinkGroup[] = [
    {
        title: "Blog",
        titleUrl: "/aktuelles",
        links: getAllBlogData().map(({ blog, url }) => ({
            text: blog.title,
            url,
        })),
    },
];
