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
        <section className="w-full bg-white py-24 lg:py-28">
            <div className="container">
                {/* Section Header */}
                <div className="mb-16 text-left mx-6 sm:mx-8 lg:text-center lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    <Text variant="subtitle" className="mb-6">
                        Unser Versprechen an sie
                    </Text>
                    <Heading level="h1" className="text-hero text-dark-teal font-[family-name:var(--font-playfair)]">
                        Ihre Vorteile bei Systemica & Kolleg:innen
                    </Heading>
                </div>

                {/* Grid of 6 Promise Boxes - 3 rows x 2 columns */}
                <div className="grid-rows-auto grid grid-cols-1 gap-4 mx-6 sm:mx-8 md:grid-cols-2 md:grid-rows-3 md:gap-6 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    {promises.map((promise, index) => (
                        <div
                            key={index}
                            className="bg-light-teal flex min-h-[300px] flex-col items-start gap-4 p-12 transition-shadow duration-300 hover:shadow-lg lg:gap-8"
                        >
                            {/* Title */}
                            <Heading
                                level="h3"
                                weight="semibold"
                                className="text-dark-teal text-[18px] leading-[24px] lg:text-[32px] lg:leading-[42px]"
                            >
                                {promise.title}
                            </Heading>

                            {/* Description */}
                            <Text
                                variant="body"
                                weight="light"
                                className="font-poppins text-[14px] leading-[21px] text-gray-700 lg:text-[16px] lg:leading-[24px]"
                            >
                                {promise.description}
                            </Text>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export { PromiseSection };
