import { Metadata } from 'next';
import Image from 'next/image';

import Heading from '@/components/custom/Heading';
import TeamTabSections from './TabSections';

import { formInputGroups, heroSectionData } from './data';
import MenuCTA from '@/components/header/menuCta';
import ContactForm from '@/components/custom/ContactForm';

export const metadata: Metadata = {
  title: 'Institut - Team',
  description: 'Systemica Institut Team',
};

const Team = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <MenuCTA />
      <section className={`py-8 -mt-10 pb-0 px-4 bg-[#f8f9fa]`}>
        <div className='grid gap-4 md:flex md:max-w-6xl md:pl-4 mx-auto md:justify-start'>
          <div className='max-w-4xl mr-auto text-left md:w-[45%]'>
            <Heading text={heroSectionData.title} />

            <p className='leading-[1.6] mb-4 md:mb-6 text-[1rem] md:text-lg lg:text-lg'>
              {heroSectionData.text}
            </p>
          </div>

          <div className='grid items-center justify-center lg:mb-auto max-w-lg'>
            <Image
              src={heroSectionData.image}
              alt='systemica trio'
              className='w-full'
            />
          </div>
        </div>
      </section>

      <TeamTabSections />

      <div className='bg-[#f8f9fa] pt-8 mt-8 md:pt-4'>
        <div className='text-center mb-4 px-4'>
          <Heading
            text='Sie möchten unser Team verstärken?'
            size='text-2xl'
            mdSize='md:text-4xl'
          />
          <p className='max-w-2xl mx-auto md:text-lg'>
            Wir freuen uns darauf Sie kennenzulernen und gemeinsam unser integratives Aus-, Fort- und Weiterbildungsangebot zu gestalten.
          </p>
        </div>

        <div className='md:mx-auto w-full md:w-fit'>
          <ContactForm
            btnText='Nachricht absenden'
            inputs={formInputGroups}
          />
        </div>
      </div>
    </div>
  );
};

export default Team;
