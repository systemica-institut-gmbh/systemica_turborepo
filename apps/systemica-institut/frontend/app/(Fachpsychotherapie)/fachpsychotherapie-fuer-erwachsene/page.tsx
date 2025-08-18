import { Metadata } from 'next';

import HeaderCarousel from '@/components/header/carousel/HeaderCarousel';
import {
  carouselCards,
  formInputGroups,
  gridSectionsData,
  gridSectionsData2,
  heroSection,
  misalignedGridSectionCards,
} from './data';
import MainSection from '@/components/custom/MainSection';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import MisalignedGridBlueSection from './MisalignedGridBlueSection';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import { submissionEmailMap } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Fachpsychotherapie für Erwachsene',
  description: heroSection.text.toString(),
};

const FachpsychotherapieFuerErwachsene = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <HeaderCarousel cards={carouselCards} />

      <div>
        <MainSection
          section={heroSection}
          wide={1}
          index={0}
          hasCta
          ctaType={3}
          ctaTransition={false}
          customClasses='mb-0'
        />
      </div>

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <MisalignedGridBlueSection cards={misalignedGridSectionCards} />

      <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

      <div id='bewerbung'>
        <CustomFormAndCard
          inputs={formInputGroups}
          text='Für Ihre Bewerbung senden Sie uns bitte Ihren
        tabellarischen Lebenslauf und eine aktuelle
        Leistungsübersicht zu. Falls Sie Ihre
        Approbationsurkunde als Psychotherapeut:in bereits
        haben, senden Sie diese bitte ebenfalls mit.'
          submissionEmail={submissionEmailMap.fachpsychotherapie}
        />
      </div>
    </div>
  );
};

export default FachpsychotherapieFuerErwachsene;
