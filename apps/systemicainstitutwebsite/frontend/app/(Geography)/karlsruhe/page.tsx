import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

import SectionComponentSwitch from '@/components/custom/SectionComponentSwitch';
import { gridSectionsData } from './data';
import Heading from '@/components/custom/Heading';
import MenuCTA from '@/components/header/menuCta';

import systemicaKarlsruheImg from '@/public/images/photos/systemica-karlsruhe.webp';
import SectionFooter from '@/components/custom/SectionFooter';
import sabinaHaaseImg from '@/public/images/people/sabina-haase-bigger.png';

export const metadata: Metadata = {
  title: 'Institut - Karlsruhe',
  description: 'Systemica Institut in Karlsruhe',
};

const Karlsruhe = () => {
  return (
    <div className='bg-[#fff]'>
      <MenuCTA content={2} />

      <div className='text-center pb-4 md:pb-16 bg-[#f8f9fa] -mt-8 pt-8 md:pt-6 md:-mt-8'>
        <Heading
          text={'Systemica in Karlsruhe'}
          size='text-2xl'
          mdSize='md:text-[2.7rem]'
        />
      </div>

      <div className='h-56 md:h-auto'>
        <Image
          src={systemicaKarlsruheImg}
          alt='Systemica in Karlsruhe'
          className='object-cover h-full w-full'
        />
      </div>

      <SectionComponentSwitch gridSectionsData={gridSectionsData} />

      <SectionFooter
        content={
          <>
            Bei Fragen können Sie uns jederzeit{' '}
            <Link href={'/kontakt'}>kontaktieren</Link>.
          </>
        }
        image={sabinaHaaseImg}
        imageAltText='Sabina Haase portrait'
      />
    </div>
  );
};

export default Karlsruhe;
