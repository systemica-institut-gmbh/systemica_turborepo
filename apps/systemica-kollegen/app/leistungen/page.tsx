import React from "react";
import { ServicesHero } from "@/components/services-page/ServicesHero";
import { ServicesGrid } from "@/components/services-page/ServicesGrid";
import { CostSection } from "@/components/services-page/CostSection";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { BackgroundBox } from "@/components/BackgroundBox";

export default function ServicesPage() {
    return (
        <main className="min-h-screen">
            <ServicesHero />
            <ServicesGrid />
            <CostSection />
            <TreatmentsSection />
            <BackgroundBox />
        </main>
    );
}
