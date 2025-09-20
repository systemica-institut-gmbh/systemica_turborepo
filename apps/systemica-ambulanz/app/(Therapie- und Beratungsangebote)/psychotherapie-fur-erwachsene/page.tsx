import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

import { accordionData, gridSectionsData, heroSection } from './data';
import MainSection from '@/components/custom/MainSection';
import { AccordionItem } from '@/components/custom/dataComponentMapper';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import PdfDownloadButton from './PdfDownloadButton';

export const metadata: Metadata = {
  title: 'Psychotherapie Für Erwachsene | Systemica Ambulanz',
  description:
    'Psychotherapie für Erwachsene ist eine Form der zwischenmenschlichen Arbeitsbeziehung, die der Behandlung psychischer Probleme dient.',
};

const PsychotherapieFurErwachsene = () => {
  return (
    <div className='bg-[#fff] mb-10 md:mb-0'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        customClass='mb-20 md:mb-10'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <section className='p-4 max-w-6xl mx-auto'>
        <div className='grid gap-10 md:gap-14  -mt-10 mb-10 md:grid-cols-5'>
          {/* dokumente */}
          <div className='md:col-start-1 col-span-3 -mt-10 md:-mt-20'>
            <h2 className='text-[#363f4a] font-bold text-2xl md:text-3xl mb-6'>
              Dokumente
            </h2>
            <PdfDownloadButton />
          </div>

          <div className='grid gap-5 md:col-start-1 col-span-3'>
            <h2 className='text-[#363f4a] font-bold text-2xl md:text-3xl mb-2'>
              Häufig gestellte Fragen
            </h2>
            {accordionData.map((accordion, index) => (
              <AccordionItem key={index} accordion={accordion} />
            ))}
          </div>

          {/* contact - visible only on desktop */}
          <div className='hidden md:grid gap-2 bg-[#f8f9fa] md:col-start-1 col-span-3 p-4 rounded-xl md:mb-20'>
            <h2 className='text-[#363f4a] font-bold text-lg'>
              Wurden nicht alle Fragen beantwortet?
            </h2>
            <span className='text-[#363f4a]'>
              Schreiben Sie uns gerne eine{' '}
              <Link
                href={'mailto:kontakt@systemica-ambulanz.de'}
                className='text-[#1e9091] font-[500]'
              >
                E-Mail
              </Link>{' '}
              oder rufen Sie an unter
              <Link
                href={'tel:0731 7188 6242'}
                className='text-[#1e9091] font-[500]'
              >
                {' '}
                0731 7188 6242
              </Link>
              .
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PsychotherapieFurErwachsene;
