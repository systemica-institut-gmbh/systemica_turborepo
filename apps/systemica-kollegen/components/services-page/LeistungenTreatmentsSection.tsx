import React from "react";
import Link from "next/link";
import { Heading, Text } from "../ui/typography";

function LeistungenTreatmentsSection() {
    const treatments = [
        "Affektive Störungen (z. B. depressive und bipolare Störungen, Dysthymie, Niedergeschlagenheit und Trauer)",
        "Essstörungen (z. B. Anorexie, Bulimie, Binge-Eating-Störung, Adipositas)",
        "Angststörungen, Panikattacken und dauerhafte Sorgen",
        "Zwangsstörungen",
        "Belastungs- und Anpassungsstörungen (z. B. nach Trennung oder Verlust sowie veränderten Lebensumständen)",
        "Posttraumatische Belastungsstörungen und Trauma",
        "Persönlichkeitsstörungen und Schwierigkeiten in der Interaktion mit anderen",
        "Somatoforme Störungen und chronische Schmerzen",
        "Psychosomatische Beschwerden (z. B. Reizdarm)",
        "Schlafstörungen",
        "Stoffgebundene (z. B. Alkohol oder Nikotin) und nicht stoffgebundene Abhängigkeit und Sucht (z. B. Glücksspiel, Smartphonesucht)",
        "Konzentrations- und Aufmerksamkeitsstörungen (z. B. ADHS)",
        "Sexuelle Funktionsstörungen (z. B. Vaginismus, Erektionsstörungen, Libidoverlust)",
        "Schwieriger Umgang mit Emotionen",
        "Selbstunsicherheit, reduzierter Selbstwert",
    ];

    // Split treatments into two columns
    const midpoint = Math.ceil(treatments.length / 2);
    const leftColumnTreatments = treatments.slice(0, midpoint);
    const rightColumnTreatments = treatments.slice(midpoint);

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
                    Durch unseren methodenintegrativen und evidenzbasierten Behandlungsansatz
                    können wir Ihnen in unseren Praxen, unter anderem, bei den folgenden
                    psychischen Schwierigkeiten und Problemen angemessen weiterhelfen:
                </Text>
                <Link href="/kontakt#terminvereinbarung" className="block">
                    <button className="bg-coral hover:bg-coral-dark font-poppins w-full px-8 py-2 font-light leading-[24px] text-white transition-colors">
                        <Text variant="body" weight="light" className="text-white">
                            Erstgespräch vereinbaren
                        </Text>
                    </button>
                </Link>
                {/* Mobile treatment list with uniform spacing */}
                <div className="space-y-2">
                    {treatments.map((treatment, index) => (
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

                <div className="grid grid-cols-[1fr_1fr_1fr] gap-12 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    {/* Left Column: Text and Button */}
                    <div className="flex flex-col gap-6">
                        <Text variant="body" weight="light" className="text-primary-text">
                            Durch unseren methodenintegrativen und evidenzbasierten
                            Behandlungsansatz können wir Ihnen in unseren Praxen, unter anderem, bei
                            den folgenden psychischen Schwierigkeiten und Problemen angemessen
                            weiterhelfen:
                        </Text>
                        <Link href="/kontakt#terminvereinbarung" className="inline-block w-fit">
                            <button className="bg-coral hover:bg-coral-dark font-poppins px-8 py-3 font-light text-white transition-colors">
                                <Text variant="body" weight="light" className="text-white">
                                    Erstgespräch vereinbaren
                                </Text>
                            </button>
                        </Link>
                    </div>

                    {/* Desktop: Two columns for treatments flowing naturally */}
                    <div className="col-span-2 grid grid-cols-2 gap-x-12">
                        {/* Left Column */}
                        <div className="space-y-2">
                            {leftColumnTreatments.map((treatment, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <CheckmarkIcon />
                                    <Text variant="body" className="text-primary-text">
                                        {treatment}
                                    </Text>
                                </div>
                            ))}
                        </div>

                        {/* Right Column */}
                        <div className="space-y-2">
                            {rightColumnTreatments.map((treatment, index) => (
                                <div key={`right-${index}`} className="flex items-start gap-4">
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

export { LeistungenTreatmentsSection };
