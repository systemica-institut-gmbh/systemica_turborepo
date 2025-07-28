import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { gridSectionsData, heroSection } from './data';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import Patientinnenportal from '@/app/veranstaltungen/page';

export const metadata: Metadata = {
  title: 'Institut - Fachpsychotherapeutische Einzelseminare',
  description: heroSection.text.toString(),
};

const FachpsychotherapeutischeEinzelseminare = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        index={0}
        hasCta={false}
        customClasses='py-10 md:pb-16 md:pt-10'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <div className='-mt-10 md:-mt-20'>
        <Patientinnenportal />
      </div>
    </div>
  );
};

export default FachpsychotherapeutischeEinzelseminare;
