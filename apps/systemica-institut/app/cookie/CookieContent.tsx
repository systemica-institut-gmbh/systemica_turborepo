"use client";

import Heading from "@components/custom/Heading";
import Paragraph from "@components/custom/Paragraph";
import { GridSectionsDataType } from "@interfaces/index";

const CookieContent = () => {
    const gridSectionsData: GridSectionsDataType = [
        {
            type: "paragraph",
            title: "Cookie-Übersicht",
            size: "md:text-lg",
            paragraphs: [
                <>
                    Unsere Website verwendet ausschließlich technisch notwendige Cookies, damit sicherheitsrelevante
                    Funktionen zuverlässig zur Verfügung stehen.
                </>,
                <>
                    Diese essenziellen Cookies speichern keine personenbezogenen Daten und werden nicht für Werbe- oder
                    Trackingzwecke eingesetzt.
                </>,
            ],
        },
        {
            type: "paragraph",
            title: "Analyse ohne Cookies",
            size: "md:text-lg",
            paragraphs: [
                <>
                    Für anonymisierte Statistiken setzen wir Plausible Analytics ein. Plausible arbeitet vollständig ohne
                    Cookies und erstellt keine Nutzerprofile.
                </>,
                <>
                    Sobald die finale Plausible-Domain hinterlegt ist, verarbeiten wir ausschließlich aggregierte,
                    nicht-personenbezogene Nutzungsdaten.
                </>,
            ],
        },
        {
            type: "paragraph",
            title: "Ihre Fragen",
            size: "md:text-lg",
            paragraphs: [
                <>
                    Bei Fragen zum Datenschutz oder zum Einsatz von Plausible Analytics steht Ihnen unser Team jederzeit
                    über die Kontaktdaten in der Datenschutzerklärung zur Verfügung.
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
