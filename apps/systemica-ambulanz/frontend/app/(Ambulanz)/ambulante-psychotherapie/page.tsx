import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { gridSectionsData, heroSection } from './data';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';

export const metadata: Metadata = {
  title: 'Ambulante Psychotherapie | Psychischen Problemen Begegnen',
  description:
    'Ambulante Psychotherapie ist eine besondere Form der zwischenmenschlichen Arbeitsbeziehung zur Behandlung psychischer Probleme.',
};

const AmbulantePsychotherapie = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        ctaType={2}
        customClass='md:mb-3'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />
    </div>
  );
};

export default AmbulantePsychotherapie;
