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

    const allTreatments = [...treatmentsColumn1, ...treatmentsColumn2, ...treatmentsColumn3];
    const column1Treatments = [...treatmentsColumn1, ...treatmentsColumn2.slice(0, 2)];
    const column2Treatments = [...treatmentsColumn2.slice(2), ...treatmentsColumn3];

    const CheckmarkIcon = () => (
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
    );

    return (
        <section className="w-full bg-white py-24 lg:py-28">
            {/* Mobile: Single column layout with consistent gap-6 spacing */}
            <div className="flex flex-col gap-6 lg:mx-0 lg:hidden lg:px-4 xl:px-16 2xl:px-24">
                <Text variant="subtitle">Unser Behandlungsspektrum</Text>
                <Heading level="h1" className="text-hero text-primary-text">
                    Unser Behandlungsspektrum
                </Heading>
                <Text variant="body" weight="light" className="text-primary-text">
                    Ambulante Psychotherapie ist unsere Kernkompetenz – hier behandeln wir alle
                    psychischen Störungen mit Krankheitswert. Ergänzend bieten wir Ihnen
                    psychologisch fundierte Beratung und Paartherapie, sowie Coaching aus
                    psychotherapeutischer Hand. Sprechen Sie uns gerne darauf an, wir beraten Sie
                    gerne.
                </Text>
                <Link href="/leistungen" className="block">
                    <button className="bg-coral hover:bg-coral-dark font-poppins w-full px-8 py-2 font-light leading-[24px] text-white transition-colors">
                        <Text variant="body" weight="light" className="text-white">
                            Unsere Leistungen
                        </Text>
                    </button>
                </Link>
                {/* Mobile treatment list with uniform spacing */}
                <div className="space-y-2">
                    {allTreatments.map((treatment, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckmarkIcon />
                            <Text variant="body" className="text-primary-text">
                                {treatment}
                            </Text>
                        </div>
                    ))}
                </div>
            </div>

            {/* Desktop: Original layout with header and grid */}
            <div className="hidden lg:block">
                <div className="mb-16 flex flex-col gap-6 text-center lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    <Text variant="subtitle">Unser Behandlungsspektrum</Text>
                    <Heading level="h1" className="text-hero text-primary-text">
                        Unser Behandlungsspektrum
                    </Heading>
                </div>

                <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-12 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    {/* Left Column: Text and Button */}
                    <div className="flex flex-col justify-between">
                        <Text variant="body" weight="light" className="text-primary-text">
                            Ambulante Psychotherapie ist unsere Kernkompetenz – hier behandeln wir
                            alle psychischen Störungen mit Krankheitswert. Ergänzend bieten wir Ihnen
                            psychologisch fundierte Beratung und Paartherapie, sowie Coaching aus
                            psychotherapeutischer Hand. Sprechen Sie uns gerne darauf an, wir beraten
                            Sie gerne.
                        </Text>
                        <Link href="/leistungen" className="mt-auto inline-block w-fit">
                            <button className="bg-coral hover:bg-coral-dark font-poppins px-8 py-3 font-light text-white transition-colors">
                                <Text variant="body" weight="light" className="text-white">
                                    Unsere Leistungen
                                </Text>
                            </button>
                        </Link>
                    </div>

                    {/* Desktop: Two columns for treatments */}
                    <div className="col-span-2 grid grid-cols-2 gap-12">
                        {/* Middle Column: First Treatment List */}
                        <div className="space-y-4">
                            {column1Treatments.map((treatment, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <CheckmarkIcon />
                                    <Text variant="body" className="text-primary-text">
                                        {treatment}
                                    </Text>
                                </div>
                            ))}
                        </div>

                        {/* Right Column: Second Treatment List */}
                        <div className="space-y-4">
                            {column2Treatments.map((treatment, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <CheckmarkIcon />
                                    <Text variant="body" className="text-primary-text">
                                        {treatment}
                                    </Text>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { TreatmentsSection };
