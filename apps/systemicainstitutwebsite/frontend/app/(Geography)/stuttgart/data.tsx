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
        title: "Systemica in Stuttgart",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Unsere einladenden Räumlichkeiten in der Martin-Luther-Straße 22 in Stuttgart in Bad Canstatt sind ein
                Ort, an dem systemische Psychotherapie lebendig wird. Ideal an den öffentlichen Nahverkehr angebunden,
                schaffen die Räumlichkeiten im Jahrhunderthaus Atmosphäre, die Begegnung und Gemeinschaft fördert. Die
                Ausstattung ist modern und hochwertig: Ein interaktiver Hochleistungsmonitor für Seminare und
                ergonomisch einstellbare Schreibtische, Stühle und eine bequeme Sitzecke für die Behandlungstätigkeit
                sorgen für maximalen Komfort. Nur wenige Gehminuten entfernt lädt der malerische Kurpark Bad Cannstatt
                zum Entspannen ein. Zahlreiche Restaurants und Einkaufsmöglichkeiten in der Umgebung bieten
                Versorgungsmöglichkeiten für unsere Seminarteilnehmer:innen. Unsere Räumlichkeiten eignen sich neben
                unseren Lehrveranstaltungen auch für Einzel- und Gruppentherapien mit Patient:innen.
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

                        <div className="-mt-5 grid md:gap-1">
                            <span>Systemica Institut</span>
                            <span>Martin-Luther-Straße 22</span>
                            <span>70372 Stuttgart</span>
                        </div>

                        <NavLink href="https://maps.app.goo.gl/ivw8L8xKMw77y4zV6" inline />

                        <Heading text={"Kontaktdaten"} size="text-lg" mdSize="md:text-xl mt-4" />

                        <div className="-mt-6 grid gap-2 font-semibold">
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

                    <div className="flex w-full flex-col items-start gap-5 md:text-lg">
                        <Heading text={"Öffnungszeiten"} size="text-lg" mdSize="md:text-xl" />

                        <div className="-mt-5 flex w-full flex-col gap-1">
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
