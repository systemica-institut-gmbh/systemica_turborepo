import React from "react";
import { ServicesHero } from "@/components/services-page/ServicesHero";
import { CostSection } from "@/components/services-page/CostSection";
import { TreatmentsSection } from "@/components/TreatmentsSection";

export default function ServicesPage() {
    return (
        <main className="min-h-screen">
            <ServicesHero />
            <CostSection />
            <TreatmentsSection />
        </main>
    );
}
