import IconLink from "@components/custom/IconLink";
import { HomeSectionType } from "@interfaces/index";

import trioMapImg from "@/public/images/photos/trio-map.png";
import greenPhoneIcon from "@/public/images/icons//phone-green.svg";
import greenMailIcon from "@/public/images/icons/mail-green.svg";
import NavLink from "@components/custom/NavLink";

export const heroSection: HomeSectionType = {
    title: "Systemica in Ulm, Stuttgart und Karlsruhe",
    text: "Bei unserer Standortauswahl haben wir auf eine nachhaltige und gute Erreichbarkeit mit öffentlichen Verkehrsmitteln großen Wert gelegt.",
    image: trioMapImg,
    links: [],
    bgColor: "bg-[#F8F9FA]",
};

export const infoGroup1 = [
    {
        title: "Zentrale Postanschrift",
        content: [
            <>
                Systemica Institut GmbH
                <br />
                CAYA Postbox 772836
                <br />
                96035 Bamberg
            </>,
            <>Die oben genannte Anschrift befindet sich in Bamberg, da wir mit einem Dienstleister kooperieren.</>,
        ],
    },
    {
        title: "Zentrale Kontaktdaten",
        content: [
            <>
                <IconLink icon={greenPhoneIcon} text="0731 718 862 40" href="tel:073171886240" color="text-[#1e9091]" />
            </>,
            <>
                <IconLink
                    icon={greenMailIcon}
                    text="kontakt@systemica-institut.de"
                    href="mailto:kontakt@systemica-institut.de"
                    color="text-[#1e9091]"
                />
            </>,
        ],
    },
];

export const infoGroup2 = [
    {
        title: "Systemica Ulm",
        content: [
            <>
                Systemica Institut & Ambulanz
                <br />
                Einsteinstraße 35
                <br />
                89077 Ulm
            </>,
            <>
                Systemica Ambulanz
                <br />
                Münsterplatz 40
                <br />
                89073 Ulm
            </>,
            <>
                <NavLink text="Systemica Ulm" href="/ulm" target="_self" />
            </>,
        ],
    },
    {
        title: "Systemica Stuttgart",
        content: [
            <>
                Systemica Institut
                <br />
                Martin-Luther-Straße 22
                <br />
                70372 Stuttgart
            </>,
            <>
                <NavLink text="Systemica Stuttgart" href="/stuttgart" target="_self" />
            </>,
        ],
    },
    {
        title: "Systemica Karlsruhe",
        content: [
            <>
                Systemica Institut & Ambulanz
                <br />
                Ettlingerstraße 59
                <br />
                71637 Karlsruhe
            </>,
            <>
                <NavLink text="Systemica Karlsruhe" href="/karlsruhe" target="_self" />
            </>,
        ],
    },
];
