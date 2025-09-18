import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import HeaderCarousel from '@/components/header/carousel/HeaderCarousel';
import { gridSectionsData, heroSection } from './data';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import { formInputGroups, sectionCardData } from '../formData';
import { submissionEmailMap } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Kinder- und Jugendlichenpsychotherapie',
  description: heroSection.text.toString(),
};

const KinderUndJugendlichenpsychotherapie = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <HeaderCarousel />

      <div>
        <MainSection
          section={heroSection}
          wide={2}
          index={0}
          hasCta
          ctaTransition={false}
          customClasses='mb-0'
        />
      </div>

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <div id='bewerbung'>
        <CustomFormAndCard
          inputs={formInputGroups}
          card={sectionCardData}
          submissionEmail={submissionEmailMap.approbation}
        />
      </div>
    </div>
  );
};

export default KinderUndJugendlichenpsychotherapie;
