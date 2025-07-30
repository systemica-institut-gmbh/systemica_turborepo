import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { gridSectionsData, heroSection } from './data';
import SectionFooter from '@/components/custom/SectionFooter';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';

export const metadata: Metadata = {
  title: 'Psychotherapieambulanz Karlsruhe | Einzel Und Gruppen',
  description:
    'Unsere Psychotherapieambulanz Karlsruhe bietet Ihnen durch die Krankenkasse anerkannte systemisch fundierte Einzel- und Gruppentherapie.',
};

const AmbulanzUlmKarlsruhe = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        customClass='md:[&_.image-div]:mt-2 md:mb-3'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <div className='mt-10 md:mt-32'>
        <SectionFooter />
      </div>
    </div>
  );
};

export default AmbulanzUlmKarlsruhe;
