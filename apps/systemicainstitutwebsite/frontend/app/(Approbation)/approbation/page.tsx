import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { homeWhiteSections } from './data';
import { homeShadedSections } from './data';

export const metadata: Metadata = {
  title: 'Institut - Approbation',
  description: homeWhiteSections[0].text.toString(),
};

const Approbation = () => {
  return (
    <div className='bg-[#fff]'>
      <div>
        {homeWhiteSections.map((section, index) => (
          <MainSection
            key={index}
            section={section}
            wide={2}
            index={index}
            customClasses={`${
              index !== 0 ? 'pt-12 md:pt-5' : ''
            } mb-2 [&_h1]:text-[1.65rem] [&_h2]:text-[1.65rem] md:[&_h1]:text-[2.8rem] md:[&_h2]:text-[2.8rem]`}
          />
        ))}
      </div>

      <div className='bg-[#fff] mt-0 grid gap-2 md:grid-cols-2 md:[&_.image-div]:max-w-lg'>
        {homeShadedSections.map((section, index) => (
          <MainSection
            key={index}
            section={section}
            index={index}
            hasCta={false}
            customClasses='mb-2 pt-12 md:pt-5 [&_h2]:text-[1.65rem] md:[&_h2]:text-[2.8rem]'
          />
        ))}
      </div>
    </div>
  );
};

export default Approbation;
