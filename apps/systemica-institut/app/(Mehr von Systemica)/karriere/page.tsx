import { Metadata } from 'next';
import Image from 'next/image';

import MainSection from '@/components/custom/MainSection';
import {
  checkedText,
  heroSection,
  iconData,
  interviewProcessData,
  openPositions,
  sectionCardData,
} from './data';
import Heading from '@/components/custom/Heading';

import chessBoardImg from '@/public/images/photos/chess-board.png';
import checkmarkIcon from '@/public/images/icons/checkmark.svg';
import PositionCard from './PositionCard';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import CustomCarousel from '@/components/custom/carousel';

export const metadata: Metadata = {
  title: 'Institut - Karriere',
  description: heroSection.text.toString(),
};

const Karriere = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        index={0}
        hasCta={false}
        customClasses='py-10 md:pb-16 md:pt-10'
      />

      <section className='max-w-6xl mx-auto md:px-4 lg:px-0 md:grid md:grid-cols-2 md:gap-10 md:text-lg md:py-14'>
        <div className='py-5 md:py-0'>
          <Heading
            text='Systemica ist jung, innovativ und dynamisch.'
            size='text-2xl p-4'
            mdSize='md:text-3xl lg:text-4xl md:leading-6'
          />

          <div>
            <Image src={chessBoardImg} alt='chess board' />
          </div>

          <p className='p-4 md:max-w-lg'>
            Systemica ist ein Familienunternehmen, das nachhaltig
            agiert und neuste Ansätze im systemischen Denken und
            Handeln praxisnah vermittelt und zur Anwendung bringt.
            Durch digitale Prozesse gelingt es uns klimaneutral und
            emissionssparend zu agieren. Wir verwenden wo immer
            möglich gendersensitive Sprache und motivieren andere es
            uns gleichzutun. Wir stehen für Pluralität und
            Gleichberechtigung, unabhängig von Ethnie,
            Geschlechtsidentität, Religion, Hautfarbe,
            Staatsangehörigkeit, sexueller Orientierung, sozialer
            Herkunft oder politischer Einstellung.
          </p>
        </div>

        <div className='p-4 flex flex-col gap-10 mb-10 md:pt-10'>
          {iconData.map((item, index) => (
            <div key={index} className='flex flex-col gap-3'>
              <div>
                <Image src={item.icon} alt={`${item.title} icon`} />
              </div>

              <Heading
                text={item.title}
                size='text-lg'
                mdSize='md:text-xl md:-mt-11'
              />

              <p className='-mt-4'>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className='bg-[#eff8f8] py-10 md:pb-20'>
        <div className='max-w-6xl mx-auto p-4'>
          <Heading
            text='Was wir unseren Mitarbeiter:innen bieten'
            size='text-2xl text-center'
            mdSize='md:text-4xl'
          />

          <div className='grid gap-4 md:gap-y-20 md:grid-cols-3 mt-5 md:mt-20'>
            {checkedText.map((text, index) => (
              <div key={index} className='grid gap-2'>
                <Image
                  src={checkmarkIcon}
                  alt='checkmark icon'
                  className='w-5 md:w-8'
                />

                <p className='md:text-lg'>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='bg-[#f8f9fa] py-5 md:pb-20'>
        <div className='max-w-6xl mx-auto p-4 text-center'>
          <Heading
            text='Unser Bewerbungsverfahren'
            size='text-2xl text-center'
            mdSize='md:text-4xl'
          />

          <div className='grid gap-14 md:gap-5 md:grid-cols-3 md:items-start mt-10'>
            {interviewProcessData.map((stage, index) => (
              <div key={index}>
                <div className='w-24 mx-auto mb-8 md:mb-0 md:h-44 md:grid md:items-center'>
                  <Image
                    src={stage.icon}
                    alt={`${stage.title} icon`}
                  />
                </div>

                <h3 className='font-bold text-[#363f4a] mb-2 md:text-xl'>
                  {stage.title}
                </h3>
                <p className='md:text-lg'>{stage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className='bg-[#eff8f8] py-8 my-8 md:my-0 md:pb-20'
        id='stellen'
      >
        <div className='max-w-6xl mx-auto p-4'>
          <Heading
            text='Unsere offenen Stellen'
            size='text-2xl text-center'
            mdSize='md:text-4xl'
          />

          <div className='md:hidden'>
            <CustomCarousel
              cards={openPositions}
              bg='bg-[#eff8f8]'
              cardsBg='bg-[#fff]'
            />
          </div>

          <div className='hidden md:grid gap-10 md:grid-cols-2 mt-10'>
            {openPositions.map((position, index) => (
              <PositionCard key={index} position={position} />
            ))}
          </div>
        </div>
      </section>

      <CustomFormAndCard
        text='Bitte fügen Sie Ihrer Bewerbung Ihren Lebenslauf sowie weitere relevante Anlagen bei. Ein Motivationsschreiben ist nicht zwingend erforderlich.'
        card={sectionCardData}
      />
    </div>
  );
};

export default Karriere;
