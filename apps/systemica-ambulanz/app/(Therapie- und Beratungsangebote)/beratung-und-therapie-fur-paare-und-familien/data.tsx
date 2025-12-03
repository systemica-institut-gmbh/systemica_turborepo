import { SectionParagraphType, SectionCardType, SectionInfoType, HomeSectionType } from "@/interfaces";

import cubicleBondImg from "@/public/images/photos/cubicle.png";
import patientPortalImg from "@/public/images/photos/patient-portal.png";
import phoneIcon from "@/public/images/icons/phone-blue.svg";
import radioTerminalIcon from "@/public/images/icons/radio-terminal.svg";
import mailIcon from "@/public/images/icons/mail-blue.svg";
import aboutIcon from "@/public/images/icons/about.svg";
import rightArrow from "@/public/images/icons/right-arrow-blue-obtuse.svg";
import sabinaHaaseImg from "@/public/images/people/sabine-haase.png";
import NavLink from "@/components/custom/NavLink";

export const heroSection: HomeSectionType = {
    title: "Beratung und Therapie für Paare und Familien",
    text: "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichenpsychohterapie",
    links: [],
    image: cubicleBondImg,
    bgColor: "bg-[#F8F9Fa]",
};

export const gridSectionsData: (SectionParagraphType | SectionCardType | SectionInfoType)[] = [
    {
        type: "info",
        icon: aboutIcon,
        iconAlt: "info about",
        text: "Die hier vorgestellten Therapie- und Beratungsangebote richten sich nur an Selbstzahler:innen.",
        color: "text-[#fff]",
        bg: "bg-[#005859]",
        border: "border-[#005859]",
    },
    {
        type: "paragraph",
        title: "Beratung und Therapie für Paare",
        paragraphs: [
            <>
                Paarberatung und -therapie konzentrieren sich auf die Fühl-, Denk- und Verhaltensmuster in
                partnerschaftlichen Lebensmodellen. Häufig führen wiederkehrende problematische Kommunikations- und
                Interaktionsmuster dazu, dass Liebe, Intimität und gegenseitiges Vertrauen untergraben werden und
                weitere Schwierigkeiten entstehen. Während der Beratung und Therapie wird daran gearbeitet, den
                Paarcharakter wiederzuentdecken und konfliktbehaftete Beziehungsmuster aufzulösen. Dazu können auch
                Einzelsitzungen ergänzend zu den gemeinsamen Paarsitzungen notwendig sein.
            </>,
            <>
                Bitte beachten Sie, dass Beratung und Therapie für Paare keine Leistung der gesetzlichen und privaten
                Krankenkassen darstellen.
            </>,
            <>
                <NavLink
                    href={"/patientinnenportal"}
                    text="Zur Aufnahme"
                    icon={rightArrow}
                    color="text-[#005859]"
                    target="_self"
                    inline
                />
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Beratung und Therapie für Familien",
        paragraphs: [
            <>
                Familienberatung und -therapie berücksichtigen die Leidenden im familiären Kontext. Daher wird
                typischerweise die ganze Familie eingeladen und Einzelsitzungen durch Bezugspersonen ergänzt.
                Insbesondere Kommunikations- und Interaktionsmuster in einer Familie, aber auch deren Regeln, Grenzen
                und Strukturen sowie transgenerationale Einflüsse sind zentral für die Entwicklung schwierigen
                psychischen Erlebens und Verhaltens. Rückfälle von Einzelpersonen können beispielsweise von kritischen
                und feindseligen Kommentaren, aber auch von Überengagement in der Familie geprägt sein. In
                familientherapeutischen Sitzungen lenkt das Ziel die Aufmerksamkeit auf wichtige Themen und
                Leidensbereiche von anderen Familienmitgliedern, um zu einem günstigeren Verhalten miteinander zu
                kommen.
            </>,
            <>
                Bitte beachten Sie, dass Beratung und Therapie für Familien keine Leistung der gesetzlichen und privaten
                Krankenkassen darstellen
            </>,
            <>
                <NavLink
                    href={"/patientinnenportal"}
                    text="Zur Aufnahme"
                    icon={rightArrow}
                    color="text-[#005859]"
                    target="_self"
                    inline
                />
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Individuelle Anfragen",
        paragraphs: [
            <>
                Falls Sie individuelle und auf Ihre Bedürfnisse zugeschnittene Angebote wie betriebspsychotherapeutische
                Gespräche oder Interventionen im Bereich der Notfallpsychologie nach Betriebsunfällen suchen, können Sie
                uns gerne kontaktieren. Wir helfen Ihnen gerne weiter.
            </>,
            <>
                <NavLink
                    href={"/kontaktaufnahme-fur-uberweiserinnen"}
                    text="Unverbindlich anfragen"
                    icon={rightArrow}
                    color="text-[#005859]"
                    target="_self"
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
        type: "card",
        title: "Terminvereinbarung",
        text: "Um als Neupatient:in aufgenommen werden zu werden, können Sie uns telefonisch kontaktieren oder eine Anfrage über unser digitales Patient:innenportal stellen.",
        links: [
            {
                icon: radioTerminalIcon,
                text: "Termin online vereinbaren",
                href: "/patientinnenportal",
                altText: "Terminal icon",
            },
            {
                icon: phoneIcon,
                text: "0731 718 862 42",
                href: "tel:073171886242",
                altText: "Phone icon",
            },
        ],
        image: patientPortalImg,
        imgAltText: "Patient portal",
        imgClasses: "my-5",
    },
];
