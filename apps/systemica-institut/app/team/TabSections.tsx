'use client';

import { useState } from 'react';

import Heading from '@/components/custom/Heading';
import { departmentList, formInputGroups, teamData } from './data';

import TeamMemberCard from './TeamMemberCard';
import ContactForm from '@/components/custom/ContactForm';

const TeamTabSections = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const tabs = [
    'Leitung und Aus-/Weiterbildungsbeirat',
    'Lehrkörper',
    'Wissenschaftlicher Beirat',
  ];

  let filteredMembers = teamData.filter((member) =>
    member.department
      .toLowerCase()
      .includes(departmentList[activeTabIndex].toLowerCase())
  );

  if (activeTabIndex === 0)
    filteredMembers = filteredMembers.concat(
      teamData.filter(
        (member) => member.department === 'Ausbildungsleitung'
      )
    );

  return (
    <>
      <div className='w-screen border border-transparent border-b-[#d6d8dc]'>
        <div className='tabs-container md:max-w-6xl mx-auto flex gap-6 sm:gap-12 px-4 overflow-x-scroll no-scrollbar -mb-[0.06rem]'>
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
              {tab}
            </span>
          ))}
        </div>
      </div>

      <section className='p-4 pb-0 px-4 my-5 md:my-5'>
        <div className='md:max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-10 px-2 md:py-10'>
          {filteredMembers.map((member, index) => (
            <TeamMemberCard key={index} member={member} />
          ))}
        </div>
      </section>
    </>
  );
};

export default TeamTabSections;
