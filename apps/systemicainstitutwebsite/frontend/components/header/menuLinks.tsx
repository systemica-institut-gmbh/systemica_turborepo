import Link from "next/link";
import Image from "next/image";

import NavLink from "../custom/NavLink";
import locationIcon from "@/public/images/icons/location.svg";
import timeIcon from "@/public/images/icons/time.svg";
import notebookCoffeeMiniImg from "@/public/images/photos/notebook-coffee-mini.png";
import robotBuildingBlocksImg from "@/public/images/photos/robot-building-blocks.png";
import eventsMegaMenu from "@/public/images/photos/systemica-veranstaltungen.png";
import robotAidImg from "@/public/images/photos/robot-aid.png";
import veranstaltungenImg from "@/public/images/photos/veranstaltungen.png";
import SystemicaLogoVideo from "@/components/custom/LogoVideo";

export const mobileMenuLinks = [
    {
        label: "Approbation",
        href: "/approbation",
        subLinks: [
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
                text: "Bewerbung",
                url: "/bewerbung",
            },
        ],
    },
    {
        label: "Fachpsychotherapie",
        href: "/fachpsychotherapie",
        subLinks: [
            {
                text: "Fachpsychotherapeutische Weiterbildung",
                url: "/fachpsychotherapeutische-weiterbildung",
            },
            {
                text: "Zusatzleistungen und Vorteile bei Systemica",
                url: "/zusatzleistungen-und-vorteile-bei-systemica",
            },
            {
                text: "Fachpsychotherapie für Erwachsene",
                url: "/fachpsychotherapie-fuer-erwachsene",
            },
            {
                text: "Kooperation bei externer Weiterbildungsstätte",
                url: "/kooperation-bei-externer-weiterbildungsstaette",
            },
            {
                text: "Fachpsychotherapie für Kinder und Jugendliche",
                url: "/fachpsychotherapie-fuer-kinder-und-jugendliche",
            },
            {
                text: "Bewerbung Fachpsychotherapeut:in",
                url: "/bewerbung-fachpsychotherapeutin",
            },
            {
                text: "Fachpsychotherapie für Neuropsychologie",
                url: "/fachpsychotherapie-fuer-neuropsychologie",
            },
        ],
    },
    {
        label: "Veranstaltungen",
        href: "/veranstaltungen",
    },
    {
        label: "Systemica",
        href: "/systemica",
        subLinks: [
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
        label: "Kalender",
        href: "/kalender",
    },
    {
        label: "Ambulanz",
        href: "https://systemica-ambulanz.de/",
        target: "_blank",
    },
];

export const desktopLinks = [
    {
        label: "Approbation",
        href: "/approbation",
        hoverContent: [
            <>
                <Link href={"/approbationsausbildung"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Approbationsausbildung</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und
                        Jugendlichentherapie.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/zusatzqualifikationen"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Zusatzqualifikationen unseres Curriculums
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Übende und suggestive Verfahren, Hypnose, Gruppenpsychotherapie und EMDR sind Teil des
                        Grundcurriculums.
                    </span>
                </Link>
            </>,
            <>
                {/* @ts-ignore */}
                <systemica-next-event-widget class="-mt-4" />
            </>,
            <>
                <Link href={"/psychologische-psychotherapie"} className="group -translate-y-2">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Psychologische Psychotherapie
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Approbation in Psychologischer Psychotherapie, um mit Erwachsenen, Kindern und Jugendlichen zu
                        arbeiten.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/bewerbung"} className="group -translate-y-2">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Bewerbung</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemisches Denken in therapeutischen Kontexten wissenschaftlich fundiert und praxisnah
                        erleben.
                    </span>
                </Link>
            </>,
            <>
                <div className="row-span-2 grid h-full items-center">
                    <Image src={notebookCoffeeMiniImg} alt="notebook and coffee cup" />
                </div>
            </>,
            <>
                <Link href={"/kinder-und-jugendlichenpsychotherapie"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Kinder- und Jugendlichentherapie
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Approbation in Kinder- und Jugendlichentherapie, um mit Kindern, Jugendlichen und Familien zu
                        arbeiten.
                    </span>
                </Link>
            </>,
        ],
    },
    {
        label: "Fachpsychotherapie",
        href: "/fachpsychotherapie",
        hoverContent: [
            <>
                <Link href={"/fachpsychotherapeutische-weiterbildung"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Fachpsychotherapeutische Weiterbildung
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemisch-integrative fachpsychotherapeutische Weiterbildung.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/zusatzleistungen-und-vorteile-bei-systemica"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Zusatzleistungen und Vorteile bei Systemica
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemica bietet zahlreiche relevante Zusatzqualifikationen, Bonis und Extras.
                    </span>
                </Link>
            </>,
            <>
                <div className="row-span-2 -mt-4 flex flex-col gap-4 rounded-xl bg-[#e2f2f2] p-4">
                    <h5 className="font-[500]">
                        Unser Angebot für Fachpsychotherapeut:innen in externer Weiterbildungsstätte
                    </h5>

                    <div>
                        <p className="mb-2 pr-2 text-[1rem] font-semibold">Theorie und Selbsterfahrung</p>

                        <NavLink text="Jetzt entdecken" href="/veranstaltungen" target="_self" inline />
                    </div>
                </div>
            </>,
            <>
                <Link href={"/fachpsychotherapie-fuer-erwachsene"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Fachpsychotherapie für Erwachsene
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemisch-integrative Weiterbildung im Gebiet Fachpsychotherapie für Erwachsene.
                    </span>
                </Link>
            </>,
            // <>
            //   <Link href={'/mehr-als-nur-eine-fachkunde'} className='group'>
            //     <h6 className='text-[#363f4a] font-[500] group-hover:text-[#1e9091]'>
            //       Mehr als nur eine Fachkunde
            //     </h6>
            //     <span className='text-[#6f7680] group-hover:text-[#1e9091]'>
            //       Verklammerte fachpsychotherapeutische Weiterbildung in
            //       mehr als nur einem Richtlinienverfahren.
            //     </span>
            //   </Link>
            // </>,
            <>
                <Link href={"/kooperation-bei-externer-weiterbildungsstaette"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Kooperation bei externer Weiterbildungsstätte
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Kooperation mit Systemica für externe Weiterbildungsstätten, um alle Bestandteile der
                        fachpsychotherapeutischen Weiterbildung anbieten zu können.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/fachpsychotherapie-fuer-kinder-und-jugendliche"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Fachpsychotherapie für Kinder und Jugendliche
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemisch-integrative Weiterbildung im Gebiet Fachpsychotherapie für Kinder und Jugendliche.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/bewerbung-fachpsychotherapeutin"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Bewerbung Fachpsychotherapeut:in
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Fachpsychotherapie mit zahlreichen Gestaltungsspielräumen praxisnah und fundiert erleben und
                        gestalten.
                    </span>
                </Link>
            </>,
            <>
                <div className="row-span-2 grid h-full items-center">
                    <Image src={robotAidImg} alt="robot aid" />
                </div>
            </>,
            <>
                <Link href={"/fachpsychotherapie-fuer-neuropsychologie"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">
                        Fachpsychotherapie für Neuropsychologie
                    </h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Anerkennungsfähiges Jahr in der systemischen Therapie im Gebiet für Erwachsene oder Kinder und
                        Jugendliche.
                    </span>
                </Link>
            </>,
        ],
    },
    {
        label: "Veranstaltungen",
        href: "/veranstaltungen",
        hoverContent: [
            <>
                <section className="col-span-2">
                    {/* @ts-ignore */}
                    <systemica-highlights />
                </section>
            </>,
            <>
                <div className="flex flex-col justify-between gap-4">
                    <div className="row-span-2 -mt-4 flex flex-col gap-4 rounded-xl bg-[#e2f2f2] p-4">
                        <h5 className="font-[500]">Alle Veranstaltungen auf einen Blick</h5>

                        <div>
                            <p className="mb-2 pr-2 text-[1rem] font-semibold">
                                Fort- und Weiterbildung rund um die Systemische Therapie
                            </p>

                            <NavLink text="Jetzt entdecken" href="/veranstaltungen" target="_self" inline />
                        </div>
                    </div>
                </div>
            </>,
            <>
                <div className="col-start-3 row-span-2 mt-4 grid h-full items-center">
                    <Image src={veranstaltungenImg} alt="events calendar" />
                </div>
            </>,
        ],
    },
    {
        label: "Systemica",
        href: "/systemica",
        hoverContent: [
            <>
                <Link href={"/institutsbeschreibung"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Institutsbeschreibung</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemica ist ein Aus-, Fort- und Weiterbildungs- institut mit systemisch-integrativem Fokus.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/team"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Team</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Unser Lehrkörper für unsere systemisch-integrative Aus-, Fort- und Weiterbildung.
                    </span>
                </Link>
            </>,
            <>
                <Image src={robotBuildingBlocksImg} alt="robots organizing block cubes" className="row-span-4" />
            </>,
            <>
                <Link href={"/systemisch-erleben"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Systemisch erleben</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Unsere Videobeiträge geben Ihnen Einblicke in unsere systemische Denk- und Arbeitsweise.
                        Praktikant:innen sind gerne willkommen.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/systemische-psychotherapie"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Systemische Psychotherapie</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemische Psychotherapie ist die Anwendung systemischen Denkens auf therapeutische Kontexte.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/philosophie-und-werte"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Philosophie und Werte</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemica lebt Gleichberechtigung, Diversität, dialogorientierte Lehre, Fairness und
                        Transparenz.
                    </span>
                </Link>
            </>,

            <>
                <Link href={"/kooperationspartner"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Kooperationspartner</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Mit uns kooperierende Kliniken, Einrichtungen, Partnerinstitute und Lehrpraxen.
                    </span>
                </Link>
            </>,
            <>
                <Link href={"/standorte"} className="group">
                    <h6 className="font-[500] text-[#363f4a] group-hover:text-[#1e9091]">Standorte</h6>
                    <span className="text-[#6f7680] group-hover:text-[#1e9091]">
                        Systemica finden Sie in Ulm, Stuttgart und Karlsruhe.
                    </span>
                </Link>
            </>,
        ],
    },
    {
        label: "Kalender",
        href: "/kalender",
    },
    {
        label: "Ambulanz",
        href: "https://systemica-ambulanz.de/",
        target: "_blank",
    },
];
