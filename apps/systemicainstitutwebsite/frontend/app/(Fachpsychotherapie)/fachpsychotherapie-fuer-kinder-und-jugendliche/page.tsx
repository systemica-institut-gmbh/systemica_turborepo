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
import MisalignedGridBlueSection from '../fachpsychotherapie-fuer-erwachsene/MisalignedGridBlueSection';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import PagePopup from './PagePopup';
import { submissionEmailMap } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Fachpsychotherapie für Kinder und Jugendliche',
  description: heroSection.text.toString(),
};

const FachpsychotherapieFuerKinderUndJugendliche = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <HeaderCarousel cards={carouselCards} />
      <PagePopup />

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

      <div className='md:-mt-10' id='bewerbung'>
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

export default FachpsychotherapieFuerKinderUndJugendliche;
