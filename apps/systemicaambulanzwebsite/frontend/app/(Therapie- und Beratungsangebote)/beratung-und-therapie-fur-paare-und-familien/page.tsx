import MainSection from '@/components/custom/MainSection';
import { gridSectionsData, heroSection } from './data';
import SectionFooter from '@/components/custom/SectionFooter';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Therapie Für Paare & Familien | Systemica Ambulanz 2023',
  description:
    'Systemische Beratung und Therapie für Paare und Familien hilft schwierige Kommunikations- und Interaktionsmuster zu beenden.',
};

const BeratungUndTherapieFurPaareUndFamilien = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <MainSection
        section={heroSection}
        wide={2}
        index={0}
        customClass='-mb-4 md:mb-4'
      />

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <div className='mt-20 md:mt-0'>
        <SectionFooter />
      </div>
    </div>
  );
};

export default BeratungUndTherapieFurPaareUndFamilien;
