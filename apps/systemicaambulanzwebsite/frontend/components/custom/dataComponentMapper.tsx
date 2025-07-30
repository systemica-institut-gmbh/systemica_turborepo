import Link from 'next/link';
import Image from 'next/image';

import { metroFont } from '@/utils/fonts';

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';

import Paragraph from '@/components/custom/Paragraph';
import {
  SectionParagraphType,
  SectionCardType,
  SectionInfoType,
  LeftBorderedSectionType,
} from '@/interfaces';
import AccordionExpandIcon from '@/components/custom/AccordionExpandIcon';
import Button from './Button';

export const SectionParagraph = ({
  section,
}: {
  section: SectionParagraphType;
}) => (
  <div key={section.title} className=''>
    <h2
      className={`${
        section.size ?? 'text-2xl md:text-3xl'
      } md:pt-10 text-[#363f4a] my-6 md:mt-0 pt-2 leading-7 md:leading-10 ${
        metroFont.className
      }`}
    >
      {section.titleIsLink ? (
        <Link
          href={section.titleHref || '/'} // default to home page
          className='cursor-pointer text-[#363f4a]'
          target='_blank'
        >
          {section.title}
        </Link>
      ) : (
        section.title
      )}
    </h2>

    <div>
      {/* paragraphs */}
      <div className='grid gap-5 mb-12 md:mb-6 md:text-lg'>
        {section.paragraphs.map((para, idx) => (
          <Paragraph key={idx} text={para} />
        ))}
      </div>
    </div>
  </div>
);

export const SectionCard = ({ card }: { card: SectionCardType }) =>
  card.dynamicContent ? (
    <>
      {/* for small screens */}
      <div
        key={card.title}
        className='border border-[#d6d8dc] p-6 rounded-xl relative hidden md:block xl:hidden'
      >
        <h6 className='text-[#363f4a]'>{card.title}</h6>
        <p>
          {card.text}
          <span className='text-[#363f4a]'>{card.personName}</span>
        </p>

        <div className='my-5 grid gap-2'>
          {card.links.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className='flex items-center justify-start gap-4'
            >
              <span>
                <Image src={link.icon} alt={link.altText} />
              </span>
              <span className='text-[#1e9091] font-[500]'>
                {link.text}
              </span>
            </Link>
          ))}
        </div>

        <div className={`${card.imgClasses}`}>
          {card.image && card.imgAltText && (
            <Image src={card.image} alt={card.imgAltText} />
          )}
        </div>
      </div>
    </>
  ) : (
    <div
      key={card.title}
      className={`border border-[#d6d8dc] p-[5vw] pb-0 sm:p-6 sm:pb-0 rounded-xl relative mb-6 md:mb-0 ${
        card.unResponsive ? 'flex items-end' : ''
      }`}
    >
      <div className='w-full mb-auto'>
        <h6 className='text-[#363f4a]'>{card.title}</h6>
        <p>
          {card.text}
          <span className='text-[#363f4a]'>{card.personName}</span>
        </p>

        <div className={`my-5 grid gap-2`}>
          {card.links.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className='flex items-center justify-start gap-2 md:gap-4 text-[#1e9091] font-[500]'
            >
              <span>
                <Image src={link.icon} alt={link.altText} />
              </span>
              <span>{link.text}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className={`${card.imgClasses}`}>
        {card.image && card.imgAltText && (
          <Image src={card.image} alt={card.imgAltText} />
        )}
      </div>

      {card.footerTitle && card.footerText && card.footerButtons && (
        <div className='md:mt-5 pb-4'>
          <h6 className='text-[#363f4a]'>{card.footerTitle}</h6>
          <p>{card.footerText}</p>

          <div className='flex flex-wrap gap-4 justify-between items-center h-fit mt-4 mb-4'>
            {card.footerButtons.map((button, index) => (
              <Button
                key={index}
                text={button.text}
                href={button.href}
                bgColor={button.bgColor}
                textColor={button.color}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );

export const SectionInfo = ({ info }: { info: SectionInfoType }) => (
  <div
    key={info.text}
    className={`border ${info.bg} ${info.border} p-4 sm:p-6 rounded-xl flex gap-2 my-8 md:my-0`}
  >
    <span className='w-[20vw] sm:w-10 md:w-10 sm:mt-1'>
      <Image
        src={info.icon}
        alt={info.iconAlt}
        className='w-6 max-w-6 mr-2'
      />
    </span>
    <div>
      <span className={info.titleColor}>{info.title}</span>
      <p className={info.color}>{info.text}</p>
    </div>
  </div>
);

export const AccordionItem = ({
  accordion,
}: {
  accordion: { title: string; content: string };
}) => (
  <div className='border border-[#d6d8dc] rounded-xl'>
    <Accordion
      disableGutters
      className='border-none  text-[#363f4a] shadow-none bg-transparent'
      sx={{
        '&:before': { display: 'none' },
      }}
    >
      <AccordionSummary
        expandIcon={<AccordionExpandIcon />}
        aria-controls={`panel${1 + 1}a-content`}
      >
        <span className='font-[500] text-[1rem] md:text-lg leading-7 pr-4'>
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

export const LeftBorderSection = ({
  section,
}: {
  section: LeftBorderedSectionType;
}) => (
  <div
    key={section.title}
    className='rounded-lg border border-[#d6d8dc] border-l-4 border-l-[#1e9091] mb-6 flex flex-col gap-4 p-5'
  >
    <h2
      className={`text-xl md:text-2xl text-[#363f4a] leading-7 md:leading-10 ${metroFont.className}`}
    >
      {section.title}
    </h2>

    <div>
      <div className='grid gap-3 md:text-lg [&_a]:font-[500]'>
        {section.paragraphs.map((para, idx) => (
          <Paragraph key={idx} text={para} />
        ))}
      </div>
    </div>
  </div>
);
