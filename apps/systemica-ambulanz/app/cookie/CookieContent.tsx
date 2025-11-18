import Heading from "@/components/custom/Heading";
import Paragraph from "@/components/custom/Paragraph";
import { GridSectionsDataType } from "@/interfaces";

const CookieContent = () => {
    const gridSectionsData: GridSectionsDataType = [
        {
            type: "paragraph",
            title: "Cookie-Übersicht",
            size: "md:text-lg",
            paragraphs: [
                <>
                    Unsere Website setzt nur technisch notwendige Cookies ein, damit sicherheitsrelevante Funktionen wie
                    das Sitzungs-Management zuverlässig arbeiten können.
                </>,
                <>
                    Diese essenziellen Cookies speichern keine personenbezogenen Daten und werden nicht für Werbe- oder
                    Tracking-Zwecke genutzt.
                </>,
            ],
        },
        {
            type: "paragraph",
            title: "Analyse ohne Cookies",
            size: "md:text-lg",
            paragraphs: [
                <>
                    Für anonyme Besuchsstatistiken verwenden wir Plausible Analytics. Plausible arbeitet ohne Cookies
                    und erstellt keine Nutzerprofile.
                </>,
                <>
                    Sobald die finale Plausible-Domain konfiguriert ist, werden nur aggregierte Nutzungsdaten
                    verarbeitet, ohne einzelne Besucher:innen identifizierbar zu machen.
                </>,
            ],
        },
        {
            type: "paragraph",
            title: "Ihre Fragen",
            size: "md:text-lg",
            paragraphs: [
                <>
                    Wenn Sie Fragen zum Datenschutz oder zum Einsatz von Plausible Analytics haben, erreichen Sie uns
                    jederzeit über die Kontaktdaten in der Datenschutzerklärung.
                </>,
            ],
        },
    ];

    return (
        <div>
            <div className="mx-auto mt-10 w-screen max-w-6xl px-4 pt-2 md:mt-5">
                <div className="mb-10 max-w-xl md:px-2">
                    <Heading text={"Cookies"} size="text-3xl" mdSize="md:text-5xl md:leading-[4rem]" />

                    <p className="">Wir schätzen Ihre Privatsphäre.</p>
                </div>
            </div>

            <div className="mx-auto max-w-6xl pb-12 lg:pb-32">
                {gridSectionsData.map((section, index) => {
                    switch (section.type) {
                        case "paragraph":
                            return (
                                <div
                                    key={index}
                                    className="mb-5 max-w-3xl px-4 md:px-6 [&_h2]:-mt-2 [&_h2]:mb-3 md:[&_h2]:mb-4 md:[&_h2]:pt-6 md:[&_h2]:leading-7 lg:[&_h2]:mb-4"
                                >
                                    <Heading text={section.title} size="text-lg md:text-xl" tag="h2" />

                                    <div className="flex flex-col gap-3">
                                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                                            <Paragraph key={paragraphIndex} text={paragraph} />
                                        ))}
                                    </div>
                                </div>
                            );
                        default:
                            return null;
                    }
                })}
            </div>
        </div>
    );
};

export default CookieContent;
