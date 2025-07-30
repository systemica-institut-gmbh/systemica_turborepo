import { Metadata } from 'next';

import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import { gridSectionsData } from './data';
import Heading from '@/components/custom/Heading';

export const metadata: Metadata = {
  title: 'Allgemeine Behandlungsbedingungen | Systemica Ambulanz',
  description: 'Allgemeine Behandlungsbedingungen',
};

const AllgemeineBehandlungsbedingungen = () => {
  return (
    <div className='bg-[#fff] md:pt-20 md:-mt-20'>
      <div className='mt-8 md:mt-5 px-4 pt-2 w-screen max-w-6xl mx-auto'>
        <div className='max-w-xl mb-16 md:mb-0'>
          <Heading
            text={'Allgemeine Behandlungsbedingungen'}
            size='text-2xl'
            mdSize='md:text-[2.6rem] md:leading-[3rem]'
          />
        </div>
      </div>

      <div className='-mt-10 [&_h2]:mb-3 md:[&_h2]:leading-[2rem]'>
        <SectionComponentSwitch gridSectionsData={gridSectionsData} />
      </div>
    </div>
  );
};

export default AllgemeineBehandlungsbedingungen;
