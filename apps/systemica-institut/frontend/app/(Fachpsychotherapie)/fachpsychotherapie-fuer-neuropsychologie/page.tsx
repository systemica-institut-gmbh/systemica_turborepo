import { Metadata } from 'next';
import Image from 'next/image';

import HeaderCarousel from '@/components/header/carousel/HeaderCarousel';
import {
  carouselCards,
  formInputGroups,
  gridSectionsData,
  heroSection,
} from './data';
import MainSection from '@/components/custom/MainSection';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import MenuCTA from '@/components/header/menuCta';
import Heading from '@/components/custom/Heading';
import { submissionEmailMap } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Fachpsychotherapie für Neuropsychologie',
  description: heroSection.text.toString(),
};

const FachpsychotherapieFuerNeuropsychologie = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <HeaderCarousel cards={carouselCards} />

      <div>
        <div className='md:hidden'>
          <MainSection
            section={heroSection}
            wide={1}
            index={0}
            hasCta
            ctaTransition={false}
            customClasses='mb-0'
          />
        </div>

        <section
          className={`hidden md:block text-center ${heroSection.bgColor} mb-0`}
        >
          <MenuCTA content={3} transform={false} />
          <div className='h-full flex flex-col justify-between main-section relative max-w-6xl mx-auto'>
            <div
              className={`mx-auto px-4 max-w-xl absolute top-0 right-0 text-right`}
            >
              <Heading text={heroSection.title} tag={'h1'} />
              <p
                className={`leading-[1.5] mb-4 md:mb-6 md:mt-6 text-[1rem] md:text-lg mx-auto w-full md:max-w-2xl lg:max-w-3xl`}
              >
                {heroSection.text}
              </p>
            </div>

            {heroSection.image && (
              <div
                className={`image-div mt-8 md:mt-4 grid items-center justify-center mx-auto max-w-4xl lg:mt-8`}
              >
                <Image
                  src={heroSection.image}
                  alt={`${heroSection.title} image`}
                  className='md:hidden'
                />
                <Image
                  src={heroSection.image}
                  alt={`${heroSection.title} image`}
                  className='hidden md:block'
                />
              </div>
            )}
          </div>
        </section>
      </div>

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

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

export default FachpsychotherapieFuerNeuropsychologie;
