import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';
import MainSection from '@/components/custom/MainSection';
import { heroSection, workingHours } from './data';
import NavLink from '@/components/custom/NavLink';
import IconLink from '@/app/(Standorte)/psychotherapie-ambulanz-ulm/IconLink';
import SectionFooter from '@/components/custom/SectionFooter';

import phoneIcon from '@/public/images/icons/phone-blue.svg';
import mailIcon from '@/public/images/icons/mail-blue.svg';

export const metadata: Metadata = {
  title: 'Psychotherapieambulanz Stuttgart | Einzel Und Gruppen',
  description:
    'Unsere Psychotherapieambulanz Stuttgart bietet Ihnen durch die Krankenkasse anerkannte systemisch fundierte Einzel- und Gruppentherapie.',
};

const PsychotherapieAmbulanzStuttgart = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        ctaType={2}
        customClass='md:pb-10'
      />

      <section className='mt-5 md:-mt-8 p-4 w-screen max-w-6xl mx-auto flex flex-col md:flex-row gap-8 lg:pr-64 mb-10 md:mb-24'>
        <div className='w-full md:text-lg flex flex-col items-start gap-4'>
          <Heading
            text={'Psychotherapieambulanz Stuttgart'}
            size='text-lg'
            mdSize='md:text-xl'
          />

          <div className='grid md:gap-1 -mt-5'>
            <span>Systemica Ambulanz</span>
            <span>Martin-Luther-Straße 22</span>
            <span>70372 Stuttgart</span>
          </div>

          <NavLink
            href='https://www.google.com/maps/place/Systemica+Institut/@48.8060975,9.2207097,17z/data=!3m2!4b1!5s0x4799c51727f6364b:0x6074bf69e7295c26!4m6!3m5!1s0x4799db8a23e9b907:0xe698f8a9825a2660!8m2!3d48.806094!4d9.2232846!16s%2Fg%2F11t8fgh80m?entry=ttu&g_ep=EgoyMDI1MDExNS4wIKXMDSoASAFQAw%3D%3D'
            inline
          />

          <Heading
            text={'Kontaktdaten'}
            size='text-lg mt-8'
            mdSize='md:text-xl'
          />

          <div className='font-semibold grid gap-2 -mt-6'>
            <IconLink
              href='tel:073171886242'
              text='0731 718 862 42'
              icon={phoneIcon}
              color='text-[#1e9091]'
            />
            <IconLink
              href='mailto:kontakt@systemica-ambulanz.de'
              text='kontakt@systemica-ambulanz.de'
              icon={mailIcon}
              color='text-[#1e9091]'
            />
          </div>
        </div>

        <div className='w-full md:text-lg flex flex-col items-start gap-5'>
          <Heading
            text={'Öffnungszeiten'}
            size='text-lg mt-5 md:mt-0'
            mdSize='md:text-xl'
          />

          <div className='flex flex-col gap-1 w-full -mt-5'>
            {workingHours.map((time, index) => (
              <div
                key={index}
                className='text-left flex items-center justify-between w-full'
              >
                <span>{time.day}</span>
                <span className='w-[60%]'>{time.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className='mt-20 md:mt-10'>
        <SectionFooter />
      </div>
    </div>
  );
};

export default PsychotherapieAmbulanzStuttgart;
