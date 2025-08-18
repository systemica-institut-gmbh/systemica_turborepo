import Image from 'next/image';
import Link from 'next/link';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';

import downArrowIcon from '@/public/images/icons/down-chevron.svg';
import externalLinkIcon from '@/public/images/icons/external-link-gray.svg';
import { accordionItems } from './accordionData';

const ExpandIcon = () => <Image src={downArrowIcon} alt='up-arrow' />;

const FooterAccordion = () => {
  return (
    <div className='w-screen sm:w-full max-w-6xl lg:mx-auto grid gap-2 md:gap-4'>
      <p className='p-4 text-[0.75rem] md:text-sm max-w-3xl md:leading-7'>
        Systemica ist eine anerkannte Ausbildungsstätte nach § 6 des 
        Psychotherapeutengesetzes und Mitglied der Deutschen Gesellschaft
        für Systemische Therapie, Beratung und Familientherapie (DGSF).
      </p>

      {/* line divider */}
      <div className='max-w-6xl mx-4 bg-[#6f7680] h-px opacity-40 md:opacity-20'></div>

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
            <AccordionDetails>
              <ul className='flex flex-col items-start gap-[0.5rem]'>
                {item.links.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className='text-[#6f7680] text-[0.86rem] font-normal flex items-center'
                    >
                      {link.text}

                      {link.isExternal && (
                        <Image
                          src={externalLinkIcon}
                          alt='external-link'
                          className='inline-block w-3 ml-1'
                        />
                      )}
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
                {item.titleLink ? (
                  <Link
                    href={item.titleLink}
                    className='text-[#363f4a]'
                  >
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
              </span>
            </div>

            <ul className='flex flex-col items-start gap-[0.6rem] mb-5'>
              {item.links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className='text-[#6f7680] text-sm text-center font-normal flex items-center'
                    target={link.isExternal ? '_blank' : '_self'}
                  >
                    {link.text}

                    {link.isExternal && (
                      <Image
                        src={externalLinkIcon}
                        alt='external-link'
                        className='inline-block w-3 ml-1'
                      />
                    )}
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
