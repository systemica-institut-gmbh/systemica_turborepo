import Link from 'next/link';
import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { formInputGroups, heroSection } from './data';
import ContactForm from '@/components/custom/ContactForm';
import Heading from '@/components/custom/Heading';

export const metadata: Metadata = {
  title: 'Kontaktaufnahme Für Überweiser:innen | Systemica Ambulanz',
  description:
    'Kontaktaufnahme für Überweiser:innen | Als ärztliche oder psychotherapeutische Kolleg:in können Sie an uns verweisen.',
};

const KontaktaufnahmeFurUberweiserinnen = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <MainSection
        section={heroSection}
        wide={1}
        index={0}
        ctaType={2}
      />

      <section className='mt-5 md:-mt-9 w-full max-w-6xl mx-auto md:grid md:grid-cols-5 gap-x-10 lg:gap-x-16'>
        <div className='md:col-span-3'>
          <ContactForm
            btnText='Nachricht absenden'
            inputs={formInputGroups}
            bgColor='bg-[#fff]'
          />
        </div>

        <div className='md:col-span-2 p-4 -mt-6 md:mt-0'>
          <Heading
            text={'Wichtiger Hinweis'}
            size='text-lg'
            mdSize='md:text-2xl'
          />

          <div className='border border-[#d6d8dc] rounded-xl bg-[#f2f4f5] text-[#6f7680] p-4 [&_a]:text-[#1e9091] [&_a]:font-[500] md:mt-6 mb-14'>
            Um einen Termin für eine Therapie oder Beratung zu
            vereinbaren, können Sie unser{' '}
            <Link href={'/patientinnenportal'}>
              digitales Patient:innenportal
            </Link>{' '}
            benutzen oder uns{' '}
            <Link href={'tel:073171886242'}>telefonisch</Link>{' '}
            kontaktieren.
          </div>
        </div>
      </section>
    </div>
  );
};

export default KontaktaufnahmeFurUberweiserinnen;
