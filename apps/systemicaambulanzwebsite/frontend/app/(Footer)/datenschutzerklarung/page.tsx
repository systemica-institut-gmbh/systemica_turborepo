import { Metadata } from 'next';

import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import { gridSectionsData } from './data';
import Heading from '@/components/custom/Heading';

const currYear = new Date().getFullYear();

export const metadata: Metadata = {
  title: `Datenschutzerklärung | Systemica Ambulanz ${currYear}`,
  description:
    'Anbei finden Sie Erklärungen, wie wir Ihre Daten bei Systemica schützen und verarbeiten. In unserer Datenschutzerklärung finden Sie auch Hinweise zu Cookies.',
};

const Datenschutzerklarung = () => {
  return (
    <div className='bg-[#fff] md:pt-20 md:-mt-20'>
      <div className='mt-5 px-4 pt-2 w-screen max-w-6xl mx-auto'>
        <div className='max-w-xl mt-4 md:mt-0 mb-6 md:-mb-2'>
          <Heading
            text={'Datenschutzerklärung'}
            size='text-3xl'
            mdSize='md:text-5xl md:leading-[4rem]'
          />
        </div>
      </div>

      <div className='[&_h2]:mb-1 md:[&_h2]:mb-3 lg:[&_h2]:mb-3 md:[&_h2]:pt-3 md:[&_h2]:leading-7'>
        <SectionComponentSwitch gridSectionsData={gridSectionsData} />
      </div>
    </div>
  );
};

export default Datenschutzerklarung;
