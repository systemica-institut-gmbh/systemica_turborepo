import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import HeaderCarousel from '@/components/header/carousel/HeaderCarousel';
import {
  gridSectionsData,
  heroSection,
  heroSubSection,
} from './data';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';

export const metadata: Metadata = {
  title: 'Institut - Approbationsausbildung',
  description: heroSection.text.toString(),
};

const Approbationsausbildung = () => {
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
          customClasses='mb-0 md:mb-0'
        />

        <div className='bg-[#eff8f8] border-y border-[#d0e9e9] px-2 py-10 mb-14 md:mb-0 md:px-0 md:py-5'>
          <div className='max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 items-start md:items-center justify-between gap-5'>
            {heroSubSection.map((item, index) => (
              <div key={index} className='text-center md:text-lg'>
                <h5 className='font-semibold text-[#363f4a] mb-2'>
                  {item.title}
                </h5>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />
    </div>
  );
};

export default Approbationsausbildung;
