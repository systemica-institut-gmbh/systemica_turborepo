import { AccordionType } from '@/interfaces';
import AccordionItem from './AccordionItem';

const CustomAccordion = ({ data }: { data: AccordionType }) => {
  return (
    <div className='grid gap-5 md:col-start-1 col-span-3 md:pt-8'>
      {data.title && (
        <h2 className='text-[#363f4a] font-bold text-2xl md:text-3xl mb-2'>
          {data.title}
        </h2>
      )}
      {data.accordionData.map((accordion, index) => (
        <AccordionItem
          key={index}
          accordion={accordion}
          isMobileMenu={data.isMobileMenu}
        />
      ))}
    </div>
  );
};

export default CustomAccordion;
