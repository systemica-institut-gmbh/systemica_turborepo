import { Metadata } from 'next';
import Image from 'next/image';

import MainSection from '@/components/custom/MainSection';
import { alternatingGridSection, homeShadedSection } from './data';
import Heading from '@/components/custom/Heading';

import therapyDuoChairsImg from '@/public/images/photos/therapy-duo-chairs.png';
import MenuCTA from '@/components/header/menuCta';

export const metadata: Metadata = {
  title: 'Institut - Systemische Psychotherapie',
  description: 'Systemica Institut Systemische Psychotherapie',
};

const SystemischePsychotherapie = () => {
  return (
    <div className='bg-[#fff]'>
      <MenuCTA />

      <section>
        {alternatingGridSection.map((section, index) => (
          <div key={index} className={`py-4 md:py-8`}>
            <div
              className={`max-w-6xl mx-auto md:flex md:gap-5 ${
                index % 2 === 0 ? '' : 'md:flex-row-reverse'
              }`}
            >
              <div className='px-4 mt-5 md:mt-0 md:px-5 text-left md:w-2/3'>
                <Heading
                  text={section.title}
                  size='text-2xl'
                  mdSize={
                    index === 0
                      ? 'text-3xl md:text-5xl md:leading-10 lg:text-7xl lg:leading-[5rem]'
                      : 'md:text-4xl md:leading-10 lg:leading-10'
                  }
                />

                <p
                  className={
                    index === 0
                      ? 'md:text-2xl font-bold text-[#363f4a] md:leading-8'
                      : 'md:text-xl font-semibold md:leading-8'
                  }
                >
                  {section.text}
                </p>
              </div>

              <div className='mt-8 mb-5 md:my-auto max-w-fit'>
                <Image
                  src={section.image}
                  alt={`${section.title} photo`}
                  className='md:max-w-lg'
                />
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className='mb-10 mt-10 md:mb-20 max-w-5xl mx-auto'>
        <div className='md:w-[50vw] lg:max-w-5xl mx-auto'>
          <Image src={therapyDuoChairsImg} alt='therapy duo chairs' />
        </div>

        <div className='px-4 text-center lg:max-w-3xl mx-auto'>
          <Heading
            text='Systemische Psychotherapie Grundhaltungen und Menschenbild'
            size='text-2xl'
            mdSize='md:text-4xl'
          />

          <p className='md:text-xl'>
            Systemisch arbeitende Therapeut:innen sehen sich selbst
            nicht als unabhängige Beobachter:in des
            Klient:innensystems, sondern als prozessuale
            Begleiter:innen, die bereits über Fragen intervenieren und
            alternative Konstruktionen anbieten. Sie handeln gegenüber
            Systemmitglieder:innen oder gewählten Problem- und
            Lösungskonstruktionen neutral und autonom. Rigide und
            stigmatisierende Krankheitsbegriffe werden abgelehnt,
            verflüssigt und kontextualisiert. Klient:innen wird
            Selbstexpertenwissen und das Streben für sich selbst eine
            gute Lösung zu finden zugesprochen. Durch den Einbezug
            relevanter Bezugspersonen können Systeme zur positiven
            Veränderung angeregt werden.
          </p>
        </div>
      </section>

      <div className='bg-[#fff] mt-16 md:mt-20 grid gap-2 mb-2 md:grid-cols-2 [&_h2]:text-2xl md:[&_h2]:text-4xl md:[&_section]:pt-10 md:[&_.image-div]:max-w-xl md:[&_.image-div]:mt-16'>
        {homeShadedSection.map((section, index) => (
          <MainSection
            key={index}
            section={section}
            index={index}
            hasCta={false}
            customClasses='pt-8 md:mb-0'
          />
        ))}
      </div>
    </div>
  );
};

export default SystemischePsychotherapie;
