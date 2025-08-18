import Image from 'next/image';
import Link from 'next/link';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';

import downArrow from '@/public/images/icons/down-icon.svg';
import { accordionItems } from './accordionData';

const ExpandIcon = () => <Image src={downArrow} alt='up-arrow' />;

const FooterAccordion = () => {
  return (
    <div className='w-screen sm:w-full max-w-6xl lg:mx-auto'>
      {/* accordion for smaller screens */}
      <div className='md:hidden'>
        {accordionItems.map((item, index) => (
          <Accordion
            key={index}
            disableGutters
            className='border-none shadow-none bg-transparent'
            sx={{
              '&:before': { display: 'none' },
              transition: 'height 1s ease-in-out',
              color: 'inherit',
              '& .MuiAccordionSummary-content.Mui-expanded': {
                color: '#363f4a',
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandIcon />}
              aria-controls={`panel${index + 1}a-content`}
              className='-mb-2'
            >
              <h5 className='text-[16px] font-[500]'>{item.title}</h5>
            </AccordionSummary>
            <AccordionDetails className=''>
              <ul className='flex flex-col items-start gap-[0.5rem]'>
                {item.links.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className='text-[#6f7680] text-[0.86rem]'
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>

      {/* no accordion for larger screens */}
      <div className='px-2 lg:px-4 pt-2 md:pt-4 md:pb-2 gap-2 hidden md:grid grid-cols-3'>
        {accordionItems.map((item, accIndex) => (
          <div key={accIndex} className='my-2'>
            <div className='flex items-center justify-between mb-3'>
              <span className='text-[#363f4a] text-sm font-semibold'>
                {item.title}
              </span>
            </div>

            <ul className='flex flex-col items-start gap-[0.6rem] mb-5'>
              {item.links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className='text-[#6f7680] text-sm'
                  >
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FooterAccordion;
