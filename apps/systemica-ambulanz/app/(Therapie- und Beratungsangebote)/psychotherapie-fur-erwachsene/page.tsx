import React from "react";
import Link from "next/link";

import { accordionData, gridSectionsData, heroSection } from "./data";
import MainSection from "@/components/custom/MainSection";
import { AccordionItem } from "@/components/custom/dataComponentMapper";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import PdfDownloadButton from "./PdfDownloadButton";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Psychotherapie Für Erwachsene | Systemica Ambulanz";
    const description =
        "Psychotherapie für Erwachsene ist eine Form der zwischenmenschlichen Arbeitsbeziehung, die der Behandlung psychischer Probleme dient.";

    return createPageMetadata(title, description);
}) as any;

const PsychotherapieFurErwachsene = () => {
    return (
        <div className="mb-10 bg-[#fff] md:mb-0">
            <MainSection section={heroSection} wide={2} index={0} customClass="mb-20 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <section className="mx-auto max-w-6xl p-4">
                <div className="-mt-10 mb-10 grid gap-10 md:grid-cols-5 md:gap-14">
                    {/* dokumente */}
                    <div className="col-span-3 -mt-10 md:col-start-1 md:-mt-20">
                        <h2 className="mb-6 text-2xl font-bold text-[#363f4a] md:text-3xl">Dokumente</h2>
                        <PdfDownloadButton />
                    </div>

                    <div className="col-span-3 grid gap-5 md:col-start-1">
                        <h2 className="mb-2 text-2xl font-bold text-[#363f4a] md:text-3xl">Häufig gestellte Fragen</h2>
                        {accordionData.map((accordion, index) => (
                            <AccordionItem key={index} accordion={accordion} />
                        ))}
                    </div>

                    {/* contact - visible only on desktop */}
                    <div className="col-span-3 hidden gap-2 rounded-xl bg-[#f8f9fa] p-4 md:col-start-1 md:mb-20 md:grid">
                        <h2 className="text-lg font-bold text-[#363f4a]">Wurden nicht alle Fragen beantwortet?</h2>
                        <span className="text-[#363f4a]">
                            Schreiben Sie uns gerne eine{" "}
                            <Link href={"mailto:kontakt@systemica-ambulanz.de"} className="font-[500] text-[#1e9091]">
                                E-Mail
                            </Link>{" "}
                            oder rufen Sie an unter
                            <Link href={"tel:0731 7188 6242"} className="font-[500] text-[#1e9091]">
                                {" "}
                                0731 7188 6242
                            </Link>
                            .
                        </span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PsychotherapieFurErwachsene;
