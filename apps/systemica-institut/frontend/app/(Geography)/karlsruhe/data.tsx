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
        title: "Systemica in Karlsruhe",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Systemica in Karlsruhe finden Sie in unmittelbarer Zentrums- und Bahnhofsnähe. So erreichen Sie uns
                fußläufig vom Hauptbahnhof Karlsruhe in weniger als fünf Gehminuten. Das denkmalgeschützte Gebäude in
                der Ettlingerstraße 59 wurde 1899 erbaut und vom Architekten Camill Frei für A. Lacroix konstruiert.
                Unsere kombinierten Instituts- und Ambulanzräume im 3. Stock sind großzügig und modern eingerichtet und
                für psychotherapeutische Einzel- und Gruppenbehandlungen ausgestattet. Von den Räumlichkeiten aus haben
                Sie einen direkten Blick auf den Zoologischen Stadtgarten Karlsruhe, der auch zu achtsamen Spaziergängen
                einlädt. Bei unserer Ausstattung legen wir auf gesundheits- und rückenschonende Büromöbel größten Wert.
                Der Küchenbereich bietet Heiß- und Kaltgetränkte und lädt zu Gesprächen mit Kolleg:innen ein.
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
                            <span>Systemica Institut & Ambulanz</span>
                            <span>Ettlingerstraße 59</span>
                            <span>71637 Karlsruhe</span>
                        </div>

                        <NavLink href="https://maps.app.goo.gl/FGgQTWRPSzEA7sEn9" inline />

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
