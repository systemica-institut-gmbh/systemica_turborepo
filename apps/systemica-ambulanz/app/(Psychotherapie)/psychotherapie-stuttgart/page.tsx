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
  title: 'Psychotherapie Stuttgart | Systemica Ambulanz',
  description:
    'Psychotherapie Stuttgart | Wir bieten eine evidenzbasierte und effiziente Psychotherapie in Ulm, um Veränderungen gezielt und schnell zu erzielen.',
};

const PsychotherapieUlm = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        customClass='mb-16 md:mb-10'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <MainBlueSection
        section={blueSectionData}
        customClass='md:-mt-20'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

      <div className='mt-10 md:mt-0'>
        <SectionFooter {...sectionFooterData} />
      </div>
    </div>
  );
};

export default PsychotherapieUlm;
