import React from "react";
import Link from "next/link";
import { Heading, Text } from "./ui/typography";

function TreatmentsSection() {
    const treatmentsColumn1 = [
        "Depressive Störungen",
        "Angststörungen",
        "Zwangsstörungen",
        "Posttraumatische Belastungsstörungen",
    ];

    const treatmentsColumn2 = [
        "Anpassungsstörungen",
        "Essstörungen",
        "Persönlichkeitsstörungen",
        "Burnout und Stressbewältigung",
    ];

    const treatmentsColumn3 = [
        "Schlafstörungen",
        "Psychosomatische Beschwerden",
        "Selbstwertproblematiken",
        "Beziehungsprobleme",
    ];

    return (
        <section className="w-full bg-white py-24 lg:py-28">
            {/* Section Header */}
            <div className="mb-16 text-left md:text-center lg:mx-0 lg:px-4 lg:text-center xl:px-16 2xl:px-24">
                <Text variant="subtitle" className="mb-6">
                    Unser Behandlungsspektrum
                </Text>
                <Heading level="h1" className="text-hero text-dark-teal">
                    Unser Behandlungsspektrum
                </Heading>
            </div>

            {/* Three Column Layout: Text/Button + Two Treatment Columns */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                {/* Left Column: Text and Button */}
                <div className="flex flex-col justify-between">
                    <Text variant="body" weight="light" className="mb-8 text-gray-700">
                        Ambulante Psychotherapie ist unsere Kernkompetenz – hier behandeln wir alle
                        psychischen Störungen mit Krankheitswert. Ergänzend bieten wir Ihnen
                        psychologisch fundierte Beratung und Paartherapie, sowie Coaching aus
                        psychotherapeutischer Hand. Sprechen Sie uns gerne darauf an, wir beraten
                        Sie gerne.
                    </Text>
                    <Link href="/leistungen" className="w-fit">
                        <button className="bg-coral hover:bg-coral-dark font-poppins px-8 py-3 font-light text-white transition-colors">
                            Unsere Leistungen
                        </button>
                    </Link>
                </div>

                {/* Middle Column: First Treatment List */}
                <div className="space-y-4">
                    {[...treatmentsColumn1, ...treatmentsColumn2.slice(0, 2)].map((treatment, index) => (
                        <div key={index} className="flex items-start gap-4">
                            {/* Checkmark Icon */}
                            <div className="text-orange-accent flex-shrink-0">
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M20 6L9 17L4 12"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            {/* Treatment Text */}
                            <Text variant="body" className="text-dark-teal">
                                {treatment}
                            </Text>
                        </div>
                    ))}
                </div>

                {/* Right Column: Second Treatment List */}
                <div className="space-y-4">
                    {[...treatmentsColumn2.slice(2), ...treatmentsColumn3].map((treatment, index) => (
                        <div key={index} className="flex items-start gap-4">
                            {/* Checkmark Icon */}
                            <div className="text-orange-accent flex-shrink-0">
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M20 6L9 17L4 12"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            {/* Treatment Text */}
                            <Text variant="body" className="text-dark-teal">
                                {treatment}
                            </Text>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export { TreatmentsSection };
