import { Metadata } from 'next';
import Link from 'next/link';

import MainSection from '@/components/custom/MainSection';
import HeaderCarousel from '@/components/header/carousel/HeaderCarousel';
import {
  accordionData,
  cardsOnBlueBg,
  carouselCards,
  formInputGroups,
  gridSectionsData,
  gridSectionsData2,
  heroSection,
  heroSubSection,
  therapyClassifications,
  therapyTypes,
} from './data';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import Heading from '@/components/custom/Heading';
import CustomCarousel from '@/components/custom/carousel';
import CarouselCustomCard from '@/components/custom/carousel/CarouselCustomCard';
import CarouselTherapyCard from '@/components/custom/carousel/CarouselTherapyCard';
import CustomAccordion from '@/components/custom/accordion/CustomAccordion';
import SectionFooter from '@/components/custom/SectionFooter';
import robotOpenDoorMediumImg from '@/public/images/photos/robot-open-door-medium.png';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import NavLink from '@/components/custom/NavLink';
import { submissionEmailMap } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Fachpsychotherapeutische Weiterbildung',
  description: heroSection.text.toString(),
};

const FachpsychotherapeutischeWeiterbildung = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <HeaderCarousel cards={carouselCards} />

      <div>
        <MainSection
          section={heroSection}
          wide={2}
          index={0}
          hasCta
          ctaType={3}
          ctaTransition={false}
          customClasses='mb-0 md:mb-0'
        />

        <div className='bg-[#eff8f8] border-y border-[#d0e9e9] px-2 py-10 mb-14 md:mb-0 md:px-0 md:py-5'>
          <div className='max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 items-start md:items-center justify-between gap-5'>
            {heroSubSection.map((item, index) => (
              <div
                key={index}
                className='text-center md:text-lg mt-auto'
              >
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

      {/* carousel section */}
      <section className='py-4 md:py-10 bg-[#eff8f8]'>
        <div className='max-w-[90rem] mx-auto'>
          <Heading
            text={'Bei uns haben Sie die Wahl'}
            size='text-2xl pt-5'
            mdSize='md:text-4xl px-4 text-center'
          />

          <p className='p-4 text-center max-w-2xl mx-auto'>
            Systemisch-integrative Weiterbildung zur
            Fachpsychotherapeut:in für Erwachsene oder für Kinder und
            Jugendliche
          </p>

          <NavLink
            href='/veranstaltungen'
            text='Zu unseren Veranstaltungen'
            target='_self'
            inline
            color='text-[#005859] mx-auto w-fit my-4'
          />

          <div className='md:hidden'>
            <CustomCarousel
              cards={cardsOnBlueBg}
              bg='bg-[#eff8f8]'
              cardsBg='bg-[#fff]'
            />
          </div>

          <div className='hidden md:grid md:py-10 md:mb-5 md:mx-10 lg:mx-0 md:grid-cols-3'>
            {cardsOnBlueBg.map((card, index) => (
              <CarouselCustomCard
                key={index}
                card={card}
                cardsBg='bg-[#fff]'
              />
            ))}
          </div>
        </div>
      </section>

      <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

      {/* carousel therapy types section */}
      <section className='py-4 pt-0 md:py-10 md:pt-10'>
        <div className='max-w-[90rem] mx-auto'>
          <Heading
            text={
              'Wahl des Verfahrens für die fachpsychotherapeutische Weiterbildung'
            }
            size='text-2xl'
            mdSize='md:text-4xl px-4 md:text-center'
          />

          <div className='md:hidden'>
            <CustomCarousel
              cards={therapyTypes}
              bg='bg-[#fff]'
              cardsBg='bg-[#eff8f8]'
            />
          </div>

          <div className='hidden md:grid md:py-10 md:mb-5 md:mx-10 lg:mx-0 md:grid-cols-4'>
            <div className='mt-80'>
              {therapyClassifications.map((item, index) => (
                <div
                  key={index}
                  className='h-36 mt-1 grid items-center text-[#363f4a] font-bold text-xl'
                >
                  {item}
                </div>
              ))}
            </div>
            {therapyTypes.map((card, index) => (
              <CarouselTherapyCard key={index} card={card} />
            ))}
          </div>
        </div>
      </section>

      <section className='p-4 max-w-2xl mx-auto [&_h2]:text-center pb-4'>
        <CustomAccordion data={accordionData} />
      </section>

      <section className='p-4 md:w-[40rem] md:bg-[#f8f9fa] mx-auto md:rounded-xl mb-10 md:mb-24 md:mt-5'>
        <div className='bg-[#f8f9fa] rounded-xl p-4 md:p-0'>
          <h2 className='text-[#363f4a] font-bold md:text-lg mb-4'>
            Wurden nicht alle Fragen beantwortet?
          </h2>
          <span>
            Schreiben Sie uns gerne eine{' '}
            <Link
              href={'mailto:kontakt@systemica-institut.de'}
              className='text-[#1e9091] font-[500]'
            >
              E-Mail
            </Link>{' '}
            oder rufen Sie an unter
            <Link
              href={'tel:0731 7188 6240'}
              className='text-[#1e9091] font-[500]'
            >
              {' '}
              0731 7188 6240
            </Link>
            .
          </span>
        </div>
      </section>

      <div className='md:mt-52 -mb-2'>
        <SectionFooter
          content={
            <>
              Psychotherapie gemeinsam gestalten.{' '}
              <Link href={'/bewerbung-fachpsychotherapeutin'}>
                Bewerbung Fachpsychotherapeut:in
              </Link>{' '}
              jetzt ausfüllen .
            </>
          }
          image={robotOpenDoorMediumImg}
          imageAltText='robot open door'
          imageClasses='-mb-10 -mr-20'
        />
      </div>

      {/* contact form */}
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
  );
};

export default FachpsychotherapeutischeWeiterbildung;
