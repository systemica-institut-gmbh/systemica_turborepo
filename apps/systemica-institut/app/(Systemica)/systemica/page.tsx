import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { heroSection, homeShadedSection } from './data';

export const metadata: Metadata = {
  title: 'Institut - Systemica',
  description: heroSection.text.toString(),
};

const Systemica = () => {
  return (
    <div className='bg-[#fff]'>
      <MainSection
        section={heroSection}
        index={0}
        hasCta={true}
        customClasses='mb-0 md:mb-2'
      />

      <div className='bg-[#fff] grid gap-2 mb-2 mt-5 md:mt-0 md:grid-cols-2 [&_section]:pt-12 md:[&_section]:pt-10 md:[&_.image-div]:max-w-3xl md:[&_.image-div]:mt-16 md:[&_.image-div]:h-full '>
        {homeShadedSection.map((section, index) => (
          <MainSection
            key={index}
            section={section}
            index={index}
            hasCta={false}
            customClasses='md:mb-0 py-t md:pt-0'
          />
        ))}
      </div>
    </div>
  );
};

export default Systemica;
