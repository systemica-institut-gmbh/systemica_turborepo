import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Psychotherapieambulanz Karlsruhe | Einzel Und Gruppen";
    const description =
        "Unsere Psychotherapieambulanz Karlsruhe bietet Ihnen durch die Krankenkasse anerkannte systemisch fundierte Einzel- und Gruppentherapie.";

    return createPageMetadata(title, description);
}) as any;

const AmbulanzUlmKarlsruhe = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} customClass="md:[&_.image-div]:mt-2 md:mb-3" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <div className="mt-10 md:mt-32">
                <SectionFooter />
            </div>
        </div>
    );
};

export default AmbulanzUlmKarlsruhe;
