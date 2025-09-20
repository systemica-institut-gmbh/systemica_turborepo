import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import {
  blueSectionData,
  gridSectionsData,
  gridSectionsData2,
  heroSection,
  sectionFooterData,
} from './data';
import SectionFooter from '@/components/custom/SectionFooter';
import MainBlueSection from '@/components/custom/MainBlueSection';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';

export const metadata: Metadata = {
  title: 'Psychotherapie Karlsruhe | Systemica Ambulanz',
  description:
    'Psychotherapie Karlsruhe | Wir bieten in unserer Ambulanz in Karlsruhe systemisch fundierte Psychotherapie. Durch alle Krankenkassen anerkannt.',
};

const PsychotherapieKarlsruhe = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        index={0}
        customClass='mb-16 md:mb-10'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <MainBlueSection section={blueSectionData} />

      <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

      <div className='mt-10 md:mt-0'>
        <SectionFooter {...sectionFooterData} />
      </div>
    </div>
  );
};

export default PsychotherapieKarlsruhe;
