import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Kosten Einer Psychotherapie | Systemica Ambulanz";
    const description =
        "Die Kosten einer Psychotherapie wird bei psychischem Krankheitswert durch alle gesetzlichen und privaten Krankenkassen getragen.";

    return createPageMetadata(title, description);
}) as any;

const KostenEinerPsychotherapie = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection
                section={heroSection}
                wide={2}
                index={0}
                customClass="md:[&_.image-div]:mt-2 pb-6 md:pb-5 md:mb-2"
            />

            <div className="-mt-4 md:mt-0">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>

            <div className="mt-10 md:mt-32">
                <SectionFooter />
            </div>
        </div>
    );
};

export default KostenEinerPsychotherapie;
