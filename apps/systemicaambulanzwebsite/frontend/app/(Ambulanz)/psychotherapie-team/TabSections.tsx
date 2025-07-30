'use client';

import { useState } from 'react';

import Heading from '@/components/custom/Heading';
import {
  formInputGroups,
  gridSectionsData,
  therapistsData,
} from './data';

import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import TherapistCard from './TherapistCard';
import ContactForm from '@/components/custom/ContactForm';

const PsychotherapieTeamTabSections = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  // const tabs = ['Übersicht', 'Therapeut:innen']; // - the second tab is unused for now - just commented out

  return (
    <>
      {/* border-b-[#d6d8dc] md:mb-10 */}
      <div className='w-screen border border-transparent'>
        <div className='md:max-w-6xl mx-auto flex flex-wrap gap-4 sm:gap-12 px-4 -mb-[0.06rem]'>
          {/* {tabs.map((tab, index) => (
            <span
              key={index}
              className={`py-[4vw] sm:py-3 md:py-4 text-sm border border-transparent cursor-pointer hover:text-[#005859] ${
                activeTabIndex === index
                  ? 'border-b-[#005859] text-[#005859]'
                  : ''
              }`}
              onClick={() => setActiveTabIndex(index)}
            >
              {tab}
            </span>
          ))} */}
        </div>
      </div>

      {activeTabIndex === 0 ? (
        <SectionComponentSwitch gridSectionsData={gridSectionsData} />
      ) : (
        <>
          <section className='p-4 pb-0 px-4 my-5 mb-16 md:my-16 md:mb-24'>
            <div className='md:max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-center lg:grid lg:grid-cols-3'>
              {therapistsData.map((therapist, index) => (
                <TherapistCard key={index} therapist={therapist} />
              ))}
            </div>
          </section>

          <div className='bg-[#f8f9fa] pt-8 md:pt-0'>
            <div className='text-center mb-2'>
              <Heading
                text='Sie möchten unser Team verstärken?'
                mdSize='md:text-4xl'
              />
              <p className='md:text-lg'>
                Wir freuen uns darauf Sie kennen zu lernen.
              </p>
            </div>

            <ContactForm
              btnText='Nachricht absenden'
              inputs={formInputGroups}
            />
          </div>
        </>
      )}
    </>
  );
};

export default PsychotherapieTeamTabSections;
