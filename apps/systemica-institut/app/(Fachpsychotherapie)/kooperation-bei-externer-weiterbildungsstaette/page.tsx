import { Metadata } from 'next';

import {
  blueSectionData,
  gridSectionsData,
  heroSection,
  sectionCardData,
} from './data';
import MainSection from '@/components/custom/MainSection';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import MainBlueSection from '@/components/custom/MainBlueSection';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import { submissionEmailMap } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Kooperation bei externer Weiterbildungsstätte',
  description: heroSection.text.toString(),
};

const KooperationBeiExternerWeiterbildungsstaette = () => {
  return (
    <div className='bg-[#fff]'>
      <div>
        <MainSection
          section={heroSection}
          wide={3}
          index={0}
          hasCta
          ctaType={3}
          customClasses='pb-10 md:pb-20 md:pt-0'
        />
      </div>

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <MainBlueSection
        section={blueSectionData}
        imageClasses='md:-mt-[20%]'
      />

      <div className='pt-10 md:hidden bg-[#f8f9fa]'></div>
      <CustomFormAndCard
        heading='Wir freuen uns auf Ihre Kontaktaufnahme'
        text=''
        card={sectionCardData}
        submissionEmail={submissionEmailMap.fachpsychotherapie}
      />
    </div>
  );
};

export default KooperationBeiExternerWeiterbildungsstaette;
