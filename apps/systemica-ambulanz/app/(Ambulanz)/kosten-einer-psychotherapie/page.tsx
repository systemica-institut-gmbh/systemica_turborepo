import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { gridSectionsData, heroSection } from './data';
import SectionFooter from '@/components/custom/SectionFooter';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';

export const metadata: Metadata = {
  title: 'Kosten Einer Psychotherapie | Systemica Ambulanz',
  description:
    'Die Kosten einer Psychotherapie wird bei psychischem Krankheitswert durch alle gesetzlichen und privaten Krankenkassen getragen.',
};

const KostenEinerPsychotherapie = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        customClass='md:[&_.image-div]:mt-2 pb-6 md:pb-5 md:mb-2'
      />

      <div className='-mt-4 md:mt-0'>
        <SectionComponentSwitch gridSectionsData={gridSectionsData} />
      </div>

      <div className='mt-10 md:mt-32'>
        <SectionFooter />
      </div>
    </div>
  );
};

export default KostenEinerPsychotherapie;
