import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import { gridSectionsData } from './data';

export const metadata: Metadata = {
  title: 'Institut - AGB',
  description:
    'Allgemeine Geschäftsbedingungen der Systemica Institut GmbH',
};

const Agb = () => {
  return (
    <div>
      <div className='px-4 pt-2 w-screen max-w-6xl mx-auto'>
        {/* <div className='max-w-2xl mt-10 md:mt-0'>
          <Heading
            text={
              'Allgemeine Geschäftsbedingungen der Systemica Institut GmbH'
            }
            size='text-2xl leading-7'
            mdSize='md:text-4xl md:leading-[3rem]'
          />
        </div> */}
        <div className='max-w-6xl mt-10 md:mt-6 mb-14'>
          <Heading
            text={
              'Allgemeine Geschäftsbedingungen der Systemica Institut GmbH'
            }
            size='text-3xl'
            mdSize='md:text-5xl md:leading-[3.6rem]'
          />
        </div>
      </div>

      <div className='-mt-5 md:-mt-10 [&_h2]:mb-2 md:[&_h2]:mb-4'>
        <SectionComponentSwitch
          gridSectionsData={gridSectionsData}
          biggerMainColSpan
        />
      </div>
    </div>
  );
};

export default Agb;
