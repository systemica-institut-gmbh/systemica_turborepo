import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
} from '@mui/material';
import AccordionExpandIcon from './AccordionExpandIcon';
import { AccordionDataType } from '@/interfaces';

const AccordionItem = ({
  accordion,
  isMobileMenu,
}: {
  accordion: AccordionDataType;
  isMobileMenu?: boolean;
}) => (
  <div
    className={`${
      isMobileMenu ? '' : 'border border-[#d6d8dc]'
    } rounded-xl`}
  >
    <Accordion
      disableGutters
      className='border-none text-[#363f4a] shadow-none bg-transparent'
      sx={{
        '&:before': { display: 'none' },
      }}
    >
      <AccordionSummary
        expandIcon={!isMobileMenu && <AccordionExpandIcon />}
        aria-controls={`${accordion.title} content`}
        sx={
          isMobileMenu
            ? {
                minHeight: 'fit-content',
                padding: '0',
                '& > div': { margin: '0' },
              }
            : {}
        }
      >
        <span className='font-[500] md:text-lg leading-6 pr-3 md:pr-5'>
          {accordion.title}
        </span>
      </AccordionSummary>
      <AccordionDetails className=''>
        <ul className='flex flex-col items-start gap-[0.5rem] opacity-85'>
          {accordion.content}
        </ul>
      </AccordionDetails>
    </Accordion>
  </div>
);

export default AccordionItem;
