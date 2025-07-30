import { Metadata } from 'next';
import Image from 'next/image';

import Heading from '@/components/custom/Heading';
import MenuCTA from '@/components/header/menuCta';
import { formInputGroups, heroSectionData } from './data';
import ContactForm from '@/components/custom/ContactForm';
import FacilityTabSections from './TabSections';

export const metadata: Metadata = {
  title: 'Kooperationspartner',
  description: 'Systemica Institut Kooperationspartner',
};

const Kooperationspartner = () => {
  return (
    <div className='bg-[#fff]'>
      <MenuCTA />
      <section className={`py-8 -mt-10 pb-10 px-4 bg-[#f8f9fa]`}>
        <div className='grid gap-4 md:flex md:max-w-6xl md:pl-4 mx-auto md:justify-start'>
          <div className='max-w-4xl mr-auto text-left md:w-[45%]'>
            <Heading
              text={heroSectionData.title}
              size='text-2xl sm:text-3xl md:whitespace-nowrap'
              tag='h1'
            />

            <p className='leading-[1.6] mb-4 md:mb-6 text-sm lg:text-lg'>
              {heroSectionData.text}
            </p>
          </div>

          <div className='grid items-center justify-center max-w-lg'>
            <Image
              src={heroSectionData.image}
              alt='systemica trio'
              className='w-full'
            />
          </div>
        </div>
      </section>

      <FacilityTabSections />

      <div className='bg-[#f8f9fa] mt-14 md:mt-0 pt-6 md:pt-0'>
        <div className='text-center mb-4 px-4'>
          <Heading
            text='Sie möchten Kooperationspartner:in werden?'
            size='text-2xl'
            mdSize='md:text-4xl'
          />
          <p className='max-w-2xl mx-auto md:text-lg'>
            Wir freuen uns auf Ihre Anfrage.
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

export default Kooperationspartner;
