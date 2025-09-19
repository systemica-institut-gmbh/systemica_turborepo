import Heading from "@components/custom/Heading";
import IconLink from "@components/custom/IconLink";
import NavLink from "@components/custom/NavLink";
import { GridSectionsDataType } from "@interfaces/index";
import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import greenPhoneIcon from "@/public/images/icons//phone-green.svg";
import greenMailIcon from "@/public/images/icons/mail-green.svg";

const workingHours = [
    {
        day: "Montag",
        hours: "07:00 - 20:00 Uhr",
    },
    {
        day: "Dienstag",
        hours: "07:00 - 20:00 Uhr",
    },
    {
        day: "Mittwoch",
        hours: "07:00 - 20:00 Uhr",
    },
    {
        day: "Donnerstag",
        hours: "07:00 - 20:00 Uhr",
    },
    {
        day: "Freitag",
        hours: "07:00 - 20:00 Uhr",
    },
    {
        day: "Samstag",
        hours: "nach Absprache",
    },
];

export const gridSectionsData: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Systemica in Ulm",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                <p className="md:mr-8">
                    Unsere Räume für die theoretischen Aus-, Fort- und Weiterbildungsbestandteile befinden sich in der
                    Einsteinstraße 35 im schönen Stadtteil Söflingen in Ulm. Die Räumlichkeiten sind hell und freundlich
                    und bieten kostenfreie Parkmöglichkeiten. Um ein ideales und günstiges Lern- und Arbeitsumfeld zu
                    ermöglichen, sind die Räumlichkeiten auf dem aktuellen Stand der Technik mit Hochkontrastleinwand
                    und Nahdistanzbeamer eingerichtet. Der Foyerbereich bietet Sitzmöglichkeiten sowie die Versorgung
                    mit Heiß- und Kaltgetränken. In fußläufiger Reichweite befindet sich der Park mit dem Fluss Blau,
                    der sowohl zur Sommer- als auch zur Winterzeit zu Spaziergängen einlädt. Restaurants und andere
                    Einkaufsmärkte sind in der unmittelbaren Umgebung. Neben der Nutzung als Seminarraum werden auch
                    Gruppentherapien im Seminarraum angeboten. Zusätzlich haben wir Gartenstühle und Sitzkissen die die
                    Verlagerung von Theorie und Selbstreflexion in den Außenbereich ermöglichen.
                </p>
                <p className="md:mr-8">
                    Die Ambulanzräulichkeiten befinden sich am Münsterplatz 40 und bieten mehrere Therapieräume, die
                    über höhenverstellbare Schreibtische und Stühle sowie aktuelle Therapiematerialien verfügen.
                </p>
            </>,
        ],
    },
    {
        type: "simpleCard",
        heading: "Unser Angebot",
        title: "Approbationsausbildung",
        boldTitle: true,
        link: {
            text: "Approbationsausbildung",
            href: "/approbationsausbildung",
        },
        text: "Systemisch-integrative Psychologische Psychotherapie",
        image: systemicaTrioImg,
    },
    {
        type: "paragraph",
        title: "",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                <section className="flex flex-col gap-y-8 md:flex-row">
                    <div className="flex w-full flex-col items-start gap-5 md:text-lg">
                        <Heading text={"Psychotherapie Ulm"} size="text-lg" mdSize="md:text-xl" />

                        <div className="-mt-8 grid md:gap-1">
                            <span>Systemica Institut & Ambulanz</span>
                            <span>Einsteinstraße 35</span>
                            <span>89077 Ulm</span>
                        </div>

                        <NavLink href="https://maps.app.goo.gl/Y8qo2D9K3rgV1Ziu8" inline />

                        <div className="mt-3 grid md:gap-1">
                            <span>Systemica Ambulanz</span>
                            <span>Münsterplatz 40</span>
                            <span> 89073 Ulm</span>
                        </div>

                        <NavLink href="https://maps.app.goo.gl/ue7L8apUP4eibJEw8" inline />

                        <Heading text={"Kontaktdaten"} size="text-lg" mdSize="md:text-xl mt-8 md:mt-0" />

                        <div className="-mt-8 grid gap-2 font-semibold">
                            <IconLink
                                href="tel:073171886240"
                                text="0731 718 862 40"
                                icon={greenPhoneIcon}
                                color="text-[#1e9091]"
                            />
                            <IconLink
                                href="mailto:kontakt@systemica-institut.de"
                                text="kontakt@systemica-institut.de"
                                icon={greenMailIcon}
                                color="text-[#1e9091]"
                            />
                        </div>
                    </div>

                    <div className="mt-4 flex w-full flex-col items-start gap-5 md:mt-0 md:text-lg">
                        <Heading text={"Öffnungszeiten"} size="text-lg" mdSize="md:text-xl" />

                        <div className="-mt-8 flex w-full flex-col gap-1">
                            {workingHours.map((time, index) => (
                                <div key={index} className="flex w-full items-center justify-between text-left">
                                    <span>{time.day}</span>
                                    <span className="w-[60%]">{time.hours}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </>,
        ],
    },
];
