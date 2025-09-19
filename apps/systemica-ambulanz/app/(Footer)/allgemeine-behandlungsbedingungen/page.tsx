import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Allgemeine Behandlungsbedingungen | Systemica Ambulanz";
    const description = "Allgemeine Behandlungsbedingungen";

    return createPageMetadata(title, description);
}) as any;

const AllgemeineBehandlungsbedingungen = () => {
    return (
        <div className="bg-[#fff] md:-mt-20 md:pt-20">
            <div className="mx-auto mt-8 w-screen max-w-6xl px-4 pt-2 md:mt-5">
                <div className="mb-16 max-w-xl md:mb-0">
                    <Heading
                        text={"Allgemeine Behandlungsbedingungen"}
                        size="text-2xl"
                        mdSize="md:text-[2.6rem] md:leading-[3rem]"
                    />
                </div>
            </div>

            <div className="-mt-10 [&_h2]:mb-3 md:[&_h2]:leading-[2rem]">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </div>
    );
};

export default AllgemeineBehandlungsbedingungen;
