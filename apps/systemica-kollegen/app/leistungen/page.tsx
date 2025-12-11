import React from "react";
import { ServicesHero } from "@/components/services-page/ServicesHero";
import { QuoteSection } from "@/components/services-page/QuoteSection";
import { CostSection } from "@/components/services-page/CostSection";
import { TreatmentsSection } from "@/components/TreatmentsSection";

export default function ServicesPage() {
    return (
        <main className="min-h-screen">
            <ServicesHero />
            <QuoteSection />
            <CostSection />
            <TreatmentsSection />
        </main>
    );
}
