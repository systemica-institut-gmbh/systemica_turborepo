'use client';

import { useState } from 'react';

import { facilitiesData } from './data';
import FacilityCard from './FacilityCard';

const FacilityTabSections = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const tabs: string[] = Object.keys(facilitiesData);

  const activeFacilities =
    facilitiesData[
      tabs[activeTabIndex] as keyof typeof facilitiesData
    ];

  return (
    <>
      <div className='w-screen border border-transparent border-b-[#d6d8dc]'>
        <div className='md:max-w-6xl mx-auto flex gap-6 sm:gap-12 px-4 overflow-x-scroll no-scrollbar -mb-[0.06rem]'>
          {tabs.map((tab, index) => (
            <span
              key={index}
              className={`py-[4vw] sm:py-3 text-nowrap md:py-4 text-sm border border-transparent cursor-pointer hover:text-[#005859] ${
                activeTabIndex === index
                  ? 'border-b-[#005859] text-[#005859]'
                  : ''
              }`}
              onClick={() => setActiveTabIndex(index)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </span>
          ))}
        </div>
      </div>

      <section className='p-4 pb-0 px-4 my-5 md:my-5 md:pb-5'>
        <div className='md:max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 px-0 md:px-5 md:py-10'>
          {activeFacilities.map((facility, index) => (
            <FacilityCard key={index} facility={facility} />
          ))}
        </div>
      </section>
    </>
  );
};

export default FacilityTabSections;
