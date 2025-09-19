import { Metadata } from 'next';
import Image from 'next/image';

import MainSection from '@/components/custom/MainSection';
import HeaderCarousel from '@/components/header/carousel/HeaderCarousel';
import { checkedGridsData, heroSection } from './data';

import checkMarkIcon from '@/public/images/icons/green-check.svg';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import { formInputGroups, sectionCardData } from '../formData';
import { submissionEmailMap } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Bewerbung',
  description: heroSection.text.toString(),
};

const Bewerbung = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <HeaderCarousel />

      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        ctaType={4}
        ctaTransition={false}
        customClasses='pb-10 md:pb-16'
      />

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-y-8 lg:gap-y-14 px-4 md:px-8 py-10 md:py-16 lg:py-32 max-w-6xl mx-auto'>
        {checkedGridsData.map((item, index) => (
          <div key={index}>
            <div className='w-6 mb-3'>
              <Image src={checkMarkIcon} alt='green chekc mark' />
            </div>

            <div className='md:text-lg'>
              <h5 className='font-bold text-[#363f4a] mb-2'>
                {item.title}
              </h5>
              <p>{item.content}</p>
            </div>
          </div>
        ))}
      </div>

      <CustomFormAndCard
        heading='Psychotherapie gemeinsam gestalten'
        text='Für Ihre Bewerbung senden Sie uns bitte Ihren tabellarischen Lebenslauf und Ihr Diplom- oder Masterzeugnis, beziehungsweise eine aktuelle Leistungsübersicht zu. Ein Motivationsschreiben ist optional.'
        inputs={formInputGroups}
        card={sectionCardData}
        submissionEmail={submissionEmailMap.approbation}
      />
    </div>
  );
};

export default Bewerbung;
