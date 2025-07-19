import React from "react";

import { Banner } from "@repo/ui-shadcnblocks/common";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";

import { sections } from "@/config/sections";

import Content from "../../../components/shared/content";

export default function BeratungKarlsruhe() {
    return (
        <>
            <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                    {sections.slice(0, 4).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <div className={"bg-[--accent]"}>
                <div className={"container mx-auto px-0 sm:px-6 lg:px-20"}>
                    <Banner
                        title={"Beratung in Ulm, Stuttgart und Karlsruhe"}
                        subtitle={"Beratung gemeinsam gestalten"}
                        description={
                            "Unser Team aus Psycholog:innen und Psychotherapeut:innen bietet passgenaue und individuell auf Sie zugeschnittene psychologische Beratung."
                        }
                        activeButton={"Zur Terminvereinbarung"}
                        secondaryButton={"Zu Psydot®"}
                    />
                </div>
            </div>
            <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                    {sections.slice(4).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <FooterBanner
                title={"Sie haben Fragen? Nutzen Sie unser Kontaktformular orden rufen Sie uns an."}
                boosterKeywords={["Kontaktformular", "rufen"]}
                links={["Ambulanz", "Psychotherapie", "Therapie-und Beratungsangebote"]}
            />
        </>
    );
}
