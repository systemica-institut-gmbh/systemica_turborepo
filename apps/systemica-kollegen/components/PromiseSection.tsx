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
            <div className="mb-8 flex flex-col gap-6 text-left md:mb-10 lg:mx-0 lg:mb-16 lg:px-4 lg:text-center xl:px-16 2xl:px-24">
                <Text variant="subtitle">Unser Versprechen an sie</Text>
                <Heading
                    level="h1"
                    className="text-primary-text font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl"
                >
                    Ihre Vorteile bei Systemica & Kolleg:innen
                </Heading>
            </div>

            {/* Grid of 6 Promise Boxes - 3 rows x 2 columns */}
            <div className="grid-rows-auto grid grid-cols-1 gap-3.5 md:grid-cols-2 md:grid-rows-3 md:gap-5 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                {promises.map((promise, index) => (
                    <div
                        key={index}
                        className="bg-light-teal relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] flex w-screen flex-col items-start gap-3 px-8 py-6 md:left-0 md:right-0 md:ml-0 md:mr-0 md:w-auto md:p-8 lg:gap-4"
                    >
                        {/* Title */}
                        <Heading level="h3" weight="semibold" className="text-primary-text">
                            {promise.title}
                        </Heading>

                        {/* Description */}
                        <Text variant="body" weight="light" className="font-poppins text-primary-text">
                            {promise.description}
                        </Text>
                    </div>
                ))}
            </div>
        </section>
    );
}

export { PromiseSection };
