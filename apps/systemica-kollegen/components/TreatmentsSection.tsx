import React from "react";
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
            <div className="container">
                {/* Section Header */}
                <div className="mx-6 mb-16 text-center sm:mx-8 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    <Text variant="subtitle" className="mb-6">
                        Unser Behandlungsspektrum
                    </Text>
                    <Heading level="h1" className="text-hero text-dark-teal">
                        Unser Behandlungsspektrum
                    </Heading>
                </div>

                {/* Three Column List with Checkmarks */}
                <div className="mx-6 grid max-w-6xl grid-cols-1 gap-x-12 gap-y-6 sm:mx-8 md:grid-cols-2 lg:mx-0 lg:grid-cols-3 lg:px-4 xl:px-16 2xl:px-24">
                    {/* Column 1 */}
                    <div className="space-y-6">
                        {treatmentsColumn1.map((treatment, index) => (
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

                    {/* Column 2 */}
                    <div className="space-y-6">
                        {treatmentsColumn2.map((treatment, index) => (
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

                    {/* Column 3 */}
                    <div className="space-y-6">
                        {treatmentsColumn3.map((treatment, index) => (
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
            </div>
        </section>
    );
}

export { TreatmentsSection };
