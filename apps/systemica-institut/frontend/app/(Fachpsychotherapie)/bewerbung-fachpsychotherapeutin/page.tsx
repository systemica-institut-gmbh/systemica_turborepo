import { Metadata } from 'next';
import Image from 'next/image';

import MainSection from '@/components/custom/MainSection';
import { checkedText, formInputGroups, heroSection } from './data';
import checkmarkIcon from '@/public/images/icons/checkmark.svg';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';
import { submissionEmailMap } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Bewerbung Systemica',
  description: heroSection.text.toString(),
};

const BewerbungSystemica = () => {
  return (
    <div className='bg-[#fff]'>
      <div>
        <MainSection
          section={heroSection}
          wide={2}
          index={0}
          ctaType={4}
          customClasses='[&_.image-div]:-mt-40 [&_.image-div]:translate-y-[30%] [&_.image-div]:-mt-48 [&_.image-div]:translate-y-[30%] mb-20 md:mb-36'
        />
      </div>

      {/* checked section */}
      <section className='py-5 pb-10 md:pb-20'>
        <div className='max-w-6xl mx-auto p-4'>
          <div className='grid gap-4 md:gap-y-20 md:grid-cols-3 mt-5 md:mt-20'>
            {checkedText.map((item, index) => (
              <div key={index} className='grid gap-2 md:gap-3'>
                <Image
                  src={checkmarkIcon}
                  alt='checkmark icon'
                  className='w-5 md:w-7'
                />

                <h3 className='font-bold text-[#363f4a] text-lg'>
                  {item.title}
                </h3>

                <p className='md:text-lg'>{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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

export default BewerbungSystemica;
