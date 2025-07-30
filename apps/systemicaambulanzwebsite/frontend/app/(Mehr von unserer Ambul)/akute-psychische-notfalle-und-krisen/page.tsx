import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';
import Tables from './Tables';
import externalLinkIcon from '@/public/images/icons/external-link.svg';

export const metadata: Metadata = {
  title: 'Akute Psychische Notfälle Und Krisen | Systemica Ambulanz',
  description:
    'Psychische Notfälle | Falls Sie dringend Hilfe benötigen, haben wir Ihnen Nummern zusammengestellt. In Notfällen können Sie auch 112 wählen.',
};

const AkutePsychischeNotfalleUndKrisen = () => {
  return (
    <div className='bg-[#fff] pt-10 -mt-10 md:-mt-16 md:pt-10 mb-14 md:mb-20'>
      <section className='mt-5 p-4 w-screen max-w-6xl mx-auto flex flex-col gap-8 md:grid grid-cols-9 md:text-lg'>
        <Heading
          text={'Akute psychische Notfälle und Krisen'}
          size='text-3xl col-start-1 col-span-6'
          mdSize='md:text-[2.6rem] md:w-[130%]'
        />

        <p className='row-start-2 col-span-5 -mt-6 mb-6 sm:mt-0 sm:mb-1'>
          Im Folgenden haben wir für Sie verschiedene
          Kontaktmöglichkeiten für akute psychische Notfälle und
          Krisen zusammengestellt. Alle Telefonnummern und
          Chatangebote sind in der Regel kostenfrei für Sie verfügbar.
        </p>

        <Tables />

        <div className='md:mt-10 md:mb-10 row-start-4 col-span-5'>
          <p>Weitere Möglichkeiten zur Hilfe finden Sie unter:</p>
          <Link
            href={
              'https://seelenchaos.de/selbsthilfe-und-psyche/notfallnummern-psyche/'
            }
            className='text-[#1e9091]'
          >
            https://seelenchaos.de/selbsthilfe-und-psyche/notfallnummern-psyche/
            <span>
              <Image
                src={externalLinkIcon}
                alt='external link icon'
                className='inline-block'
              />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AkutePsychischeNotfalleUndKrisen;
