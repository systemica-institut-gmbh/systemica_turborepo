import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import AccordionExpandIcon from "./AccordionExpandIcon";
import { AccordionDataType } from "@interfaces/index";

const AccordionItem = ({ accordion, isMobileMenu }: { accordion: AccordionDataType; isMobileMenu?: boolean }) => (
    <div className={`${isMobileMenu ? "" : "border border-[#d6d8dc]"} rounded-xl`}>
        <Accordion
            disableGutters
            className="border-none bg-transparent text-[#363f4a] shadow-none"
            sx={{
                "&:before": { display: "none" },
            }}
        >
            <AccordionSummary
                expandIcon={!isMobileMenu && <AccordionExpandIcon />}
                aria-controls={`${accordion.title} content`}
                sx={
                    isMobileMenu
                        ? {
                              minHeight: "fit-content",
                              padding: "0",
                              "& > div": { margin: "0" },
                          }
                        : {}
                }
            >
                <span className="pr-3 font-[500] leading-6 md:pr-5 md:text-lg">{accordion.title}</span>
            </AccordionSummary>
            <AccordionDetails className="">
                <ul className="flex flex-col items-start gap-[0.5rem] opacity-85">{accordion.content}</ul>
            </AccordionDetails>
        </Accordion>
    </div>
);

export default AccordionItem;
