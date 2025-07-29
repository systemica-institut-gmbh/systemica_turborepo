import { GridSectionsDataType } from "@interfaces/index";
import {
    DownloadsCard,
    InfoEventsSection,
    LeftBorderSection,
    SectionCard,
    SectionInfo,
    SectionParagraph,
    ShadedParagraph,
    SimpleCard,
    TimeLocationCard,
} from "./dataComponentMapper";
import PdfDownloadButton from "./PDFDownloadButton";
import CustomAccordion from "./accordion/CustomAccordion";

const SectionComponentSwitch = ({
    gridSectionsData,
    biggerMainColSpan = false,
}: {
    gridSectionsData: GridSectionsDataType;
    biggerMainColSpan?: boolean;
}) => {
    return (
        <section className="mx-auto mt-5 max-w-6xl px-[4vw] pb-12 sm:p-4 lg:pb-32">
            <div className="md:hidden">
                {gridSectionsData.map((section, index) => {
                    switch (section.type) {
                        case "paragraph":
                            return <SectionParagraph key={index} section={section} />;
                        case "pdfDownloadButton":
                            return <PdfDownloadButton key={index} {...section} />;
                        case "leftBorderedSection":
                            return <LeftBorderSection key={index} section={section} />;
                        case "card":
                            return <SectionCard key={index} card={section} />;
                        case "info":
                            return <SectionInfo key={index} info={section} />;
                        case "timeLocationSection":
                            return <TimeLocationCard key={index} section={section} />;
                        case "simpleCard":
                            return <SimpleCard key={index} card={section} />;
                        case "accordion":
                            return <CustomAccordion key={index} data={section} />;
                        case "shadedParagraph":
                            return <ShadedParagraph key={index} section={section} />;
                        case "downloads":
                            return <DownloadsCard key={index} section={section} />;
                        case "infoEvents":
                            return <InfoEventsSection key={index} section={section} />;
                        default:
                            break;
                    }
                })}
            </div>

            <div
                className={`hidden md:grid ${
                    biggerMainColSpan ? "md:grid-cols-6" : "md:grid-cols-5"
                } gap-x-10 lg:gap-x-16`}
            >
                <div className={`${biggerMainColSpan ? "col-span-4" : "col-span-3"} pr-6`}>
                    {gridSectionsData.map((section, index) => {
                        switch (section.type) {
                            case "paragraph":
                                return (
                                    <SectionParagraph
                                        key={index}
                                        section={section}
                                        biggerMainColSpan={biggerMainColSpan}
                                    />
                                );
                            case "pdfDownloadButton":
                                return <PdfDownloadButton key={index} {...section} />;
                            case "leftBorderedSection":
                                return <LeftBorderSection key={index} section={section} />;
                            case "accordion":
                                return <CustomAccordion key={index} data={section} />;
                            case "shadedParagraph":
                                return <ShadedParagraph key={index} section={section} />;
                            case "infoEvents":
                                return <InfoEventsSection key={index} section={section} />;
                            default:
                                break;
                        }
                    })}
                </div>
                <div className="col-span-2 flex flex-col gap-6">
                    {gridSectionsData.map((section, index) => {
                        switch (section.type) {
                            case "card":
                                return <SectionCard key={index} card={section} />;
                            case "info":
                                return <SectionInfo key={index} info={section} />;
                            case "timeLocationSection":
                                return <TimeLocationCard key={index} section={section} />;
                            case "simpleCard":
                                return <SimpleCard key={index} card={section} />;
                            case "downloads":
                                return <DownloadsCard key={index} section={section} />;
                            case "infoEvents":
                                return <InfoEventsSection key={index} section={section} />;
                            default:
                                break;
                        }
                    })}
                </div>
            </div>
        </section>
    );
};

export default SectionComponentSwitch;
