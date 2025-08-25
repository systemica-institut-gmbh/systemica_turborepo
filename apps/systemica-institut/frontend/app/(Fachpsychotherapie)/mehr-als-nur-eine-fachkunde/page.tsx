import { Metadata } from 'next';

import HeaderCarousel from '@/components/header/carousel/HeaderCarousel';
import { carouselCards, gridSectionsData, heroSection } from './data';
import MainSection from '@/components/custom/MainSection';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';

export const metadata: Metadata = {
  title: 'Institut - Mehr als nur eine Fachkunde',
  description: heroSection.text.toString(),
};

const MehrAlsNurEineFachkunde = () => {
  return (
    <div className='bg-[#fff]'>
      <HeaderCarousel cards={carouselCards} />

      <div>
        <MainSection
          section={heroSection}
          wide={2}
          index={0}
          hasCta
          ctaType={3}
          ctaTransition={false}
          customClasses='mb-0 [&_.image-div]:-mt-[4rem] md:[&_.image-div]:-mt-[5rem] lg:[&_.image-div]:-mt-[7rem]'
        />
      </div>

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />
    </div>
  );
};

export default MehrAlsNurEineFachkunde;
