import Image from 'next/image';
import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';
import { heroSectionData } from './data';

import PsychotherapieTeamTabSections from './TabSections';
import MenuCTA from '@/components/header/menuCta';

const currYear = new Date().getFullYear();

export const metadata: Metadata = {
  title: `Best Psychotherapie Team | Systemica Ambulanz ${currYear}`,
  description:
    'Unser Psychotherapie Team für Ihre psychotherapeutische Behandlung umfasst Psychologische Psychotherapeut:innen in Aus- und Weiterbildung.',
};

const PsychotherapieTeam = () => {
  return (
    <div>
      <MenuCTA />

      <section className={`px-4 bg-[#f8f9fa] md:-mt-8 md:pt-6`}>
        <div className='grid gap-4 md:flex md:max-w-6xl md:pl-4 mx-auto md:justify-start'>
          <div className='max-w-4xl mx-auto text-center md:text-left ml-auto md:w-[40%]'>
            <Heading text={heroSectionData.title} />

            <p className='leading-[1.6] mb-4 md:mb-6 md:pb-10 lg:text-lg'>
              {heroSectionData.text}
            </p>
          </div>

          <div className='grid items-end justify-end'>
            <Image
              src={heroSectionData.image}
              alt='systemica trio'
              className='w-full'
            />
          </div>
        </div>
      </section>

      <div className='bg-[#fff]'>
        <PsychotherapieTeamTabSections />
      </div>
    </div>
  );
};

export default PsychotherapieTeam;
