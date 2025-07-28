import { Metadata } from 'next';
import Image from 'next/image';

import MainSection from '@/components/custom/MainSection';
import { alternateGridSection, heroSection } from './data';
import systemicaTrioImg from '@/public/images/people/systemica-trio.png';
import Heading from '@/components/custom/Heading';
import NavLink from '@/components/custom/NavLink';

export const metadata: Metadata = {
  title: 'Institut - Zusatzleistungen und Vorteile bei Systemica',
  description: heroSection.text.toString(),
};

const ZusatzleistungenUndVorteileBeiSystemica = () => {
  return (
    <div className='bg-[#fff]'>
      <div>
        <MainSection
          section={heroSection}
          index={0}
          hasCta
          ctaType={3}
          ctaTransition={false}
          customClasses='mb-0 md:mb-20 [&_.image-div]:mb-6'
        />
      </div>

      <section className='p-4 my-10 md:my-20 font-semibold [&_.dark]:text-[#363f4a] max-w-[100rem] mx-auto'>
        <div className='max-w-2xl mx-auto md:mb-32'>
          <Heading
            text={'Systemica als Partnerin für Ihre Weiterbildung.'}
            size='text-3xl'
            mdSize='md:text-7xl md:leading-[5rem]'
          />
          <p className='font-bold dark md:text-2xl md:mt-5'>
            Wir möchten Weiterbildung zusammen gestalten,
            wechselseitig voneinander lernen und gemeinsam wachsen.
          </p>
        </div>

        <div className='flex flex-col gap-8 my-10 md:text-xl lg:text-2xl'>
          {alternateGridSection.map((section, index) => (
            <div
              key={index}
              className={`flex flex-col gap-6 md:items-center max-w-[85rem] md:even:self-end md:flex-row-reverse even:md:flex-row ${
                section.className || ''
              }`}
            >
              <div
                className={`flex flex-col gap-5 md:w-[42%] ${
                  section.textClasses || ''
                }`}
              >
                {section.text.map((txt, index) => (
                  <div key={index}>{txt}</div>
                ))}
              </div>

              <div
                className={`w-fit ${
                  section.mediaWidth ??
                  'md:max-w-[50%] lg:max-w-[70%]'
                }`}
              >
                {section.media}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className='bg-[#eff8f8] px-4'>
        <div className='flex flex-col gap-5 md:grid md:grid-cols-2 max-w-6xl mx-auto py-10 md:py-20 md:relative'>
          <div className='font-bold md:text-xl md:mb-[10rem]'>
            <Heading
              text={'Psychotherapie gemeinsam gestalten'}
              size='text-2xl'
              mdSize='md:text-6xl lg:text-7xl md:leading-[5rem] lg:leading-[5.5rem]'
            />
            <NavLink
              href='/bewerbung-fachpsychotherapeutin'
              text='Jetzt Bewerben'
              inline
              target='_self'
              color='text-[#005859]'
            />
          </div>

          <div className='-mb-10 md:mb-0 md:absolute right-0 bottom-0'>
            <Image
              src={systemicaTrioImg}
              alt='Systemica-Trio'
              placeholder='blur'
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ZusatzleistungenUndVorteileBeiSystemica;
