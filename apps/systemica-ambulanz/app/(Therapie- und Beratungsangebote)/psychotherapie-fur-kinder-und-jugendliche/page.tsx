import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { gridSectionsData, heroSection } from './data';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';

export const metadata: Metadata = {
  title: 'Systemische Psychotherapie Für Kinder und Jugendliche',
  description:
    'Systemische Psychotherapie für Kinder und Jugendliche bei herausfordernden Krisen und Problemen. Gemeinsam in die Psychotherapie.',
};

const PsychotherapieFurKinderUndJugendliche = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        customClass='mb-20 md:mb-10'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />
    </div>
  );
};

export default PsychotherapieFurKinderUndJugendliche;
