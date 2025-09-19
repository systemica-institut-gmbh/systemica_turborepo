import MainSection from "@/components/custom/MainSection";
import { blueSectionData, gridSectionsData, gridSectionsData2, heroSection, sectionFooterData } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import MainBlueSection from "@/components/custom/MainBlueSection";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Psychotherapie Stuttgart | Systemica Ambulanz";
    const description =
        "Psychotherapie Stuttgart | Wir bieten eine evidenzbasierte und effiziente Psychotherapie in Ulm, um Veränderungen gezielt und schnell zu erzielen.";

    return createPageMetadata(title, description);
}) as any;

const PsychotherapieUlm = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} customClass="mb-16 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <MainBlueSection section={blueSectionData} customClass="md:-mt-20" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

            <div className="mt-10 md:mt-0">
                <SectionFooter {...sectionFooterData} />
            </div>
        </div>
    );
};

export default PsychotherapieUlm;
