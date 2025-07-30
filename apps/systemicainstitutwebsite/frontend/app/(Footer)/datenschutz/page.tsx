import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';
import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import { gridSectionsData } from './data';

export const metadata: Metadata = {
  title: 'Institut - Datenschutzerklärung',
  description: 'Datenschutzerklärung der Systemica Institut GmbH',
};

const Datenschutz = () => {
  return (
    <div>
      <div className='mt-10 md:mt-5 px-4 pt-2 w-screen max-w-6xl mx-auto'>
        <div className='max-w-xl mb-14'>
          <Heading
            text={'Datenschutzerklärung'}
            size='text-3xl'
            mdSize='md:text-5xl md:leading-[4rem]'
          />
        </div>
      </div>

      <div className='-mt-10 [&_h2]:mb-1 [&_h2]:-mt-4 md:[&_h2]:mb-3 lg:[&_h2]:mb-1 md:[&_h2]:pt-6 md:[&_h2]:leading-7'>
        <SectionComponentSwitch gridSectionsData={gridSectionsData} />
      </div>
    </div>
  );
};

export default Datenschutz;
