import { Metadata } from 'next';
import Link from 'next/link';

import MainSection from '@/components/custom/MainSection';
import { heroSection, infoGroup1, infoGroup2 } from './data';
import Heading from '@/components/custom/Heading';
import SectionFooter from '@/components/custom/SectionFooter';
import sabinaHaaseImg from '@/public/images/people/sabina-haase-bigger.png';

export const metadata: Metadata = {
  title: 'Institut - Standorte',
  description: heroSection.text.toString(),
};

const Standorte = () => {
  return (
    <div className='bg-[#fff]'>
      <div className='md:[&_.image-div]:max-w-4xl'>
        <MainSection
          section={heroSection}
          wide={2}
          index={0}
          ctaTransition={false}
          customClasses='pb-10 md:pb-16'
        />
      </div>

      <section className='max-w-6xl mx-auto mt-5'>
        <div className='p-4 md:text-lg mb-10 md:mb-60'>
          <Heading
            text='Allgemeine Informationen'
            size='text-2xl'
            mdSize='md:text-4xl md:-mb-2'
          />

          <div className='grid gap-8 md:grid-cols-3 md:gap-16'>
            {infoGroup1.map((item, index) => (
              <div key={index} className='flex flex-col md:max-w-sm mt-5 md:mt-0'>
                <Heading
                  text={item.title}
                  size='text-xl'
                  mdSize='md:text-2xl'
                />

                <div
                  className={`flex flex-col ${
                    index === 1 ? 'gap-2' : 'gap-4'
                  }`}
                >
                  {item.content.map((content, index) => (
                    <p key={index}>{content}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className='mt-8 grid gap-8 md:grid-cols-3 md:gap-16'>
            {infoGroup2.map((item, index) => (
              <div key={index} className='flex flex-col md:max-w-sm mt-5 md:mt-0'>
                <Heading
                  text={item.title}
                  size='text-xl'
                  mdSize='md:text-2xl'
                />

                <div className={`flex flex-col gap-4`}>
                  {item.content.map((content, index) => (
                    <p key={index}>{content}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionFooter
        content={
          <>
            Bei Fragen können Sie uns jederzeit{' '}
            <Link href={'/kontakt'}>kontaktieren</Link>.
          </>
        }
        image={sabinaHaaseImg}
        imageAltText='SabinaHaase portrait'
      />
    </div>
  );
};

export default Standorte;
