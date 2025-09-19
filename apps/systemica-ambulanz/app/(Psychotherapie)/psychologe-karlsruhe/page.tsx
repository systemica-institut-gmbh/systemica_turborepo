import MainSection from "@/components/custom/MainSection";
import { blueSectionData, gridSectionsData, gridSectionsData2, heroSection, sectionFooterData } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import MainBlueSection from "@/components/custom/MainBlueSection";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Psychologe Karlsruhe | Systemica Ambulanz";
    const description =
        "Unsere Ambulanz bietet Ihnen durch alle Kassen anerkannte systemische Behandlungen an. Psychologe Karlsruhe bietet spürbare erste Hilfe.";

    return createPageMetadata(title, description);
}) as any;

const PsychologeKarlsruhe = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} index={0} customClass="mb-16 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <div className="-mt-6 md:-mt-14">
                <MainBlueSection section={blueSectionData} />
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

            <div className="mt-10 md:mt-0">
                <SectionFooter {...sectionFooterData} />
            </div>
        </div>
    );
};

export default PsychologeKarlsruhe;
