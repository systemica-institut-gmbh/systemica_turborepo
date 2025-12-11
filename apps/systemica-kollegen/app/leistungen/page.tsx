import React from "react";
import Image from "next/image";
import { ServicesHero } from "@/components/services-page/ServicesHero";
import { QuoteSection } from "@/components/services-page/QuoteSection";
import { CostSection } from "@/components/services-page/CostSection";
import { LeistungenTreatmentsSection } from "@/components/services-page/LeistungenTreatmentsSection";

export default function ServicesPage() {
    return (
        <main className="min-h-screen">
            <ServicesHero />
            <QuoteSection />
            <CostSection />
            <LeistungenTreatmentsSection />

            {/* Full Width Photo Section */}
            <section className="w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] h-[400px] md:h-[500px] lg:h-[600px] -mb-64 md:-mb-80">
                <Image
                    src="/home/home.jpg"
                    alt="Systemica Kollegen"
                    fill
                    className="object-cover block"
                    priority={false}
                />
            </section>
        </main>
    );
}
