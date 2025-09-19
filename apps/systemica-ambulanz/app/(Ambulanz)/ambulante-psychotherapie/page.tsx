import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Ambulante Psychotherapie | Psychischen Problemen Begegnen";
    const description =
        "Ambulante Psychotherapie ist eine besondere Form der zwischenmenschlichen Arbeitsbeziehung zur Behandlung psychischer Probleme.";

    return createPageMetadata(title, description);
}) as any;

const AmbulantePsychotherapie = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} ctaType={2} customClass="md:mb-3" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />
        </div>
    );
};

export default AmbulantePsychotherapie;
