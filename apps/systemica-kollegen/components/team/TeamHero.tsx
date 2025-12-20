import React from "react";
import { Heading, Text } from "@/components/ui/typography";

interface TeamInfoCardProps {
    title: string;
    description: string | React.ReactNode;
    subtitle?: string;
    isFirst?: boolean;
}

function TeamInfoCard({ title, description, subtitle, isFirst = false }: TeamInfoCardProps) {
    return (
        <div className={`bg-white p-8 lg:p-10 ${isFirst ? "lg:col-span-2" : ""}`}>
            {subtitle && (
                <Text variant="accent" className="mb-6">
                    {subtitle}
                </Text>
            )}
            <Heading
                level="h3"
                className={`font-playfair text-primary-text mb-4 lg:mb-6 ${isFirst ? "text-[36px] leading-[43px]" : "text-heading-md text-primary-text"}`}
            >
                {title}
            </Heading>
            {typeof description === "string" ? (
                <Text variant="body" className="text-primary-text">
                    {description}
                </Text>
            ) : (
                description
            )}
        </div>
    );
}

export function TeamHero() {
    const teamInfo = [
        {
            subtitle: "Wer sind wir eigentlich?",
            title: "Systemica & Kolleg:innen",
            description: (
                <>
                    <Text variant="body" className="text-primary-text">
                        Uns verbindet die Liebe zur Psychotherapie sowohl in der Praxis als auch der Lehre. Wir sind ein
                        Team von Psychotherapeut:innen, das Menschen auf ihrem Weg zu mehr Klarheit, Handlungsfähigkeit
                        und innerer Verbundenheit begleitet. Unsere Arbeit ist fachlich fundiert und zugleich menschlich
                        und zugewandt. Wir begegnen Ihnen mit Respekt, Transparenz und echter Neugier. Therapie
                        verstehen wir als gemeinsame Arbeit auf Augenhöhe. Wir achten auf das Tempo, das zu Ihnen passt,
                        und treffen Entscheidungen nachvollziehbar und gemeinsam. Wir berücksichtigen stets den ganzen
                        Menschen: Gedanken, Gefühle, Körperempfinden, Verhalten und Beziehungen.
                    </Text>
                    <Text variant="body" className="text-primary-text mt-4">
                        Bei uns bekommen Sie Psychotherapeut:innen, die methodenintegrativ arbeiten, mit dem obersten
                        Ziel: Ihrem Heilerfolg.
                    </Text>
                </>
            ),
            isFirst: true,
        },
        {
            subtitle: "Gemeinsam Psychotherapie gestalten",
            title: "Unser Einsatz für Ihren Heilerfolg",
            description:
                "Bei uns erleben Sie eine Symbiose aus wissenschaftlich und evidenzbasierter Psychotherapie in Verbindung mit methodenintegrativem therapeutischem Handeln. Wir arbeiten eng mit dem Systemica Institut, einer Aus-, Fort- und Weiterbildungsstätte für systemisch-integrative Psychotherapie, zusammen. So sind wir alle als Ambulanzleitung am Systemica Institut tätig und verbinden dabei Praxis mit Theorie. Das ist unsere Garantie für beste Fachlichkeit.",
            isFirst: true,
        },
    ];

    return (
        <section
            className="relative px-6 pb-16 pt-12 md:pb-24 md:pt-16 lg:px-[calc(50vw-50%+6rem)] lg:pb-32"
            style={{
                background:
                    "linear-gradient(to bottom, hsl(180 38% 92%) 0%, hsl(180 38% 88%) 20%, hsl(180 38% 90%) 40%, hsl(180 38% 91%) 60%, hsl(180 38% 93%) 75%, hsl(180 38% 95%) 88%, white 100%)",
                marginLeft: "calc(-50vw + 50%)",
                marginRight: "calc(-50vw + 50%)",
                width: "100vw",
                boxShadow: "inset 0 8px 12px -8px rgba(0, 0, 0, 0.15)",
            }}
        >
            <Heading level="h1" className="text-hero font-playfair text-primary-text mb-12 text-center lg:mb-16">
                Ambulanz & Team
            </Heading>
            <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-6">
                {teamInfo.map((info, index) => (
                    <TeamInfoCard
                        key={index}
                        title={info.title}
                        description={info.description}
                        subtitle={info.subtitle}
                        isFirst={info.isFirst}
                    />
                ))}
            </div>
        </section>
    );
}
