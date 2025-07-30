import MainSection from '@/components/custom/MainSection';
import { homeShadedSection, homeWhiteSections } from './data';

export default function Home() {
  return (
    <div className='bg-[#fff]'>
      <div>
        {homeWhiteSections.map((section, index) => (
          <MainSection
            key={index}
            section={section}
            wide={2}
            index={index}
            customClasses={`${index !== 0 ? 'pt-10 md:pt-5' : ''} mb-2`}
          />
        ))}
      </div>

      <div className='bg-[#fff] grid gap-2 mb-2 md:grid-cols-2 md:[&_section]:pt-10 md:[&_.image-div]:max-w-xl md:[&_.image-div]:mt-16'>
        {homeShadedSection.map((section, index) => (
          <MainSection
            key={index}
            section={section}
            index={index}
            hasCta={false}
            customClasses='mb-0 sm:mb-0 pt-10 md:pt-5'
          />
        ))}
      </div>
    </div>
  );
}
