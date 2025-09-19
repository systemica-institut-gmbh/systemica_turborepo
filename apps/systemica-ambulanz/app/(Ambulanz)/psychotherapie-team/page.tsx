import Image from "next/image";

import Heading from "@/components/custom/Heading";
import { heroSectionData } from "./data";

import PsychotherapieTeamTabSections from "./TabSections";
import MenuCTA from "@/components/header/menuCta";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

const currYear = new Date().getFullYear();

export const generateMetadata = generateMetadataFactory(async () => {
    const title = `Best Psychotherapie Team | Systemica Ambulanz ${currYear}`;
    const description =
        "Unser Psychotherapie Team für Ihre psychotherapeutische Behandlung umfasst Psychologische Psychotherapeut:innen in Aus- und Weiterbildung.";

    return createPageMetadata(title, description);
}) as any;

const PsychotherapieTeam = () => {
    return (
        <div>
            <MenuCTA />

            <section className={`bg-[#f8f9fa] px-4 md:-mt-8 md:pt-6`}>
                <div className="mx-auto grid gap-4 md:flex md:max-w-6xl md:justify-start md:pl-4">
                    <div className="mx-auto ml-auto max-w-4xl text-center md:w-[40%] md:text-left">
                        <Heading text={heroSectionData.title} />

                        <p className="mb-4 leading-[1.6] md:mb-6 md:pb-10 lg:text-lg">{heroSectionData.text}</p>
                    </div>

                    <div className="grid items-end justify-end">
                        <Image src={heroSectionData.image} alt="systemica trio" className="w-full" />
                    </div>
                </div>
            </section>

            <div className="bg-[#fff]">
                <PsychotherapieTeamTabSections />
            </div>
        </div>
    );
};

export default PsychotherapieTeam;
