import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import {
  blueBackgroundSectionCards,
  doorSection,
  formInputGroups,
  heroSection,
} from './data';
import OpenDoorSection from './OpenDoorSection';
import BlueBackgroundSection from './BlueBackgroundSection';
import Heading from '@/components/custom/Heading';
import ContactForm from '@/components/custom/ContactForm';
import CustomCarousel from '@/components/custom/carousel';

export const metadata: Metadata = {
  title: 'Institut - Philosophie und Werte',
  description: heroSection.text.toString(),
};

const PhilosophieUndWerte = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        hasCta={false}
        customClasses='py-10 md:py-16'
      />

      <div className='md:text-lg lg:text-xl lg:leading-8'>
        <OpenDoorSection doorSection={doorSection} />

        <div id='werte'>
          <div className='md:hidden bg-[#eff8f8] px-4 py-8 md:pt-20 md:pb-36'>
            <CustomCarousel
              cards={blueBackgroundSectionCards}
              bg='bg-[#eff8f8]'
              cardsBg='bg-[#fff]'
            />
          </div>

          <div className='hidden md:block'>
            <BlueBackgroundSection
              cards={blueBackgroundSectionCards}
            />
          </div>
        </div>
      </div>

      <div className='bg-[#f8f9fa] pt-10'>
        <div className='text-center mb-4 px-4'>
          <Heading
            text='Sie möchten mit uns Kontakt aufnehmen?'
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

export default PhilosophieUndWerte;
