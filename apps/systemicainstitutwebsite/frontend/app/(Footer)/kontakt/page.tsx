import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { heroSection } from './data';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';

export const metadata: Metadata = {
  title: 'Institut - Kontakt',
  description: heroSection.text.toString(),
};

const Kontakt = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        hasCta={false}
        customClasses='py-10 md:pb-20'
      />

      <CustomFormAndCard
        heading='Sie möchten mit uns Kontakt aufnehmen?'
        text='Wir freuen uns auf Ihre Anfrage.'
        sendBtnText='Nachricht absenden'
      />
    </div>
  );
};

export default Kontakt;
