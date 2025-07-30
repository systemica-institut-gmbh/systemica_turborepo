import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { homeShadedSection, homeWhiteSections } from './data';

export const metadata: Metadata = {
  title: 'Institut - Fachpsychotherapie',
  description: homeWhiteSections[0].text.toString(),
};

const Fachpsychotherapie = () => {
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
              index !== 0 ? 'pt-8 md:pt-1' : ''
            } mb-2`}
          />
        ))}
      </div>

      <div className='bg-[#fff] grid gap-2 mb-2 md:grid-cols-2 md:[&_section]:pt-4 md:[&_.image-div]:max-w-lg md:[&_.image-div]:mt-0 md:[&_.image-div]:h-full'>
        {homeShadedSection.map((section, index) => (
          <MainSection
            key={index}
            section={section}
            index={index}
            hasCta={false}
            wide={index > 1 ? 2 : 1}
            customClasses='pt-8 md:mb-0'
          />
        ))}
      </div>
    </div>
  );
};

export default Fachpsychotherapie;
