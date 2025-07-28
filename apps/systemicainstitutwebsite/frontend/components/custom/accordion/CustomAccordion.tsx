import { AccordionType } from "@interfaces/index";
import AccordionItem from "./AccordionItem";

const CustomAccordion = ({ data }: { data: AccordionType }) => {
    return (
        <div className="col-span-3 grid gap-5 md:col-start-1 md:pt-8">
            {data.title && <h2 className="mb-2 text-2xl font-bold text-[#363f4a] md:text-3xl">{data.title}</h2>}
            {data.accordionData.map((accordion, index) => (
                <AccordionItem key={index} accordion={accordion} isMobileMenu={data.isMobileMenu} />
            ))}
        </div>
    );
};

export default CustomAccordion;
