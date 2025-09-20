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
  title: 'Psychologe Ulm | Systemica Ambulanz',
  description:
    'Ihre Suche für Psychologe Ulm war erfolgreich. Wir bieten Ihnen kassengetragene systemische Therapie durch Psychotherapeuten in Ulm.',
};

const PsychologeUlm = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        index={0}
        customClass='mb-16 md:mb-10'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <div className='-mt-6 md:-mt-14'>
        <MainBlueSection section={blueSectionData} />
      </div>

      <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

      <div className='mt-10 md:mt-0'>
        <SectionFooter {...sectionFooterData} />
      </div>
    </div>
  );
};

export default PsychologeUlm;
