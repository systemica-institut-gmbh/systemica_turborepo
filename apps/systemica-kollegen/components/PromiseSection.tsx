import React from "react";
import { Heading, Text } from "./ui/typography";

function PromiseSection() {
    const promises = [
        {
            title: "Psychotherapie lege artis",
            description:
                "Fort- und Weiterbildung sind für uns selbstverständlich, nicht nur weil wir selbst ausbilden, sondern auch weil wir Ihnen evidenzbasierte Methoden und Techniken anbieten wollen.",
        },
        {
            title: "Nachhaltige Unterstützung",
            description:
                "Wir wollen nicht nur Symptome bekämpfen, sondern die Ursachen angehen. Wir werden alles tun, um unseren Patient:innen nachhaltig zu helfen.",
        },
        {
            title: "Ausreichend Zeit",
            description: "Wir legen sehr viel Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.",
        },
        {
            title: "Minimale Wartezeit",
            description:
                "Bei uns werden Sie nie lange im Wartezimmer sitzen. Ebenso ist uns wichtig, dass wir möglichst kurzfristig Termine für Sie finden.",
        },
        {
            title: "Vertrauensvoller Umgang",
            description:
                "Empathie und therapeutisches Wissen ergänzen sich bei uns, sodass Sie sich bei uns immer gut aufgehoben fühlen können.",
        },
        {
            title: "Fachlich qualifiziert",
            description:
                "Mit Systemica im Rücken und dank hervorragender Aus- und Weiterbildung unserer Mitarbeiter:innen sind Sie bei uns ganz sicher gut aufgehoben.",
        },
    ];

    return (
        <section className="w-full bg-white py-12 md:py-16 lg:py-20">
            {/* Section Header */}
            <div className="mb-8 text-left md:mb-10 lg:mx-0 lg:px-4 lg:text-center xl:px-16 2xl:px-24">
                <Text variant="subtitle" className="mb-3 md:mb-4">
                    Unser Versprechen an sie
                </Text>
                <Heading level="h1" className="text-primary-text font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl">
                    Ihre Vorteile bei Systemica & Kolleg:innen
                </Heading>
            </div>

            {/* Grid of 6 Promise Boxes - 3 rows x 2 columns */}
            <div className="grid-rows-auto grid grid-cols-1 gap-3.5 md:grid-cols-2 md:grid-rows-3 md:gap-5 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                {promises.map((promise, index) => (
                    <div
                        key={index}
                        className="bg-light-teal flex min-h-[180px] flex-col items-start gap-3 p-6 transition-shadow duration-300 hover:shadow-lg md:min-h-[200px] md:p-8 lg:gap-4"
                    >
                        {/* Title */}
                        <Heading
                            level="h3"
                            weight="semibold"
                            className="text-primary-text text-base leading-snug md:text-lg md:leading-normal lg:text-xl lg:leading-relaxed"
                        >
                            {promise.title}
                        </Heading>

                        {/* Description */}
                        <Text
                            variant="body"
                            weight="light"
                            className="font-poppins text-sm leading-relaxed text-primary-text md:text-[15px] md:leading-normal"
                        >
                            {promise.description}
                        </Text>
                    </div>
                ))}
            </div>
        </section>
    );
}

export { PromiseSection };
