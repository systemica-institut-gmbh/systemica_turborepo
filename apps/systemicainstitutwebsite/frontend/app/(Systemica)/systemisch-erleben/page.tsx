import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { cardsOnBlueBg, heroSection, videoCards } from './data';
import SystemicaLogoVideo from '@/components/custom/LogoVideo';
import Heading from '@/components/custom/Heading';
import CustomCarousel from '@/components/custom/carousel';

import VideoCard from './VideoCard';
import SectionFooter from '@/components/custom/SectionFooter';
import CarouselCustomCard from '@/components/custom/carousel/CarouselCustomCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Institut - Systemisch erleben',
  description: heroSection.text.toString(),
};

const SystemischErleben = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <div>
        <MainSection
          section={heroSection}
          wide={2}
          index={0}
          hasCta={false}
          customClasses='py-10 mr-8 md:mr-0'
        />
      </div>

      <section className='max-w-5xl mx-auto'>
        <div className='mx-auto mr-8 md:mr-0'>
          <SystemicaLogoVideo loop={false} />
        </div>

        <div className='mr-8 md:mr-0 mx-auto md:text-center p-4 pb-10 md:pb-20'>
          <Heading
            text={'Systemisch erleben und lernen'}
            size='text-2xl'
            mdSize='md:text-4xl max-w-4xl mx-auto'
          />

          <p className='md:text-xl md:leading-9 md:px-6 max-w-4xl mx-auto'>
            Die systemische Sichtweise ist häufig völlig überraschend
            und konträr zum traditionellen defizitorientierten
            medizinischen Krankheitsverständnis, das schwieriges und
            problematisches Erleben und Verhalten immer auf eine
            Störung zurückführt. In unseren kostenfreien
            Videobeiträgen möchten wir Ihnen zeigen, wie aus
            psychischen Symptomen Phänomene werden, die in einem
            Kontext verrückt, dysfunktional oder maladaptiv wirken und
            in einem anderen Kontext als funktionaler Bewältigungs-
            und Lösungsversuch gesehen werden können. Wir möchten Sie
            mitnehmen und Ihnen demonstrieren wie die moderne{' '}
            <Link
              href={'/systemische-psychotherapie'}
              className='text-[#1e9091] font-[500]'
            >
              systemische Psychotherapie
            </Link>{' '}
            den Spannungskonflikt von stigmatisierenden psychischen
            Diagnosen in einer Sowohl-als-auch Haltung löst, wie
            andere Sichtweisen neue Möglichkeitsräume eröffnen und
            Psychotherapie als ein ressourcen- und lösungsorientierter
            Prozess neu gedacht werden kann.
          </p>
        </div>
      </section>

      {/* carousel section */}
      <section className='py-10 bg-[#eff8f8]'>
        <div className='max-w-[90rem] mx-auto'>
          <Heading
            text={'Was wir Ihnen anbieten können'}
            size='text-2xl'
            mdSize='md:text-4xl px-4 md:text-center mr-8 md:mr-0'
          />

          <div className='md:hidden'>
            <CustomCarousel
              cards={cardsOnBlueBg}
              bg='bg-[#eff8f8]'
              cardsBg='bg-[#fff]'
            />
          </div>

          <div className='hidden md:grid md:py-10 md:mb-5 md:mx-10 lg:mx-0 md:grid-cols-3'>
            {cardsOnBlueBg.map((card, index) => (
              <CarouselCustomCard
                key={index}
                card={card}
                cardsBg='bg-[#fff]'
              />
            ))}
          </div>
        </div>
      </section>

      {/* video section */}
      <section className='max-w-6xl mx-auto p-4 py-10'>
        <div className='max-w-xl mr-8 md:mr-0'>
          <Heading
            text={'Unsere Videobeiträge'}
            size='text-2xl'
            mdSize='md:text-4xl'
          />

          <p className='md:text-lg'>
            Bitte beachten Sie, dass unsere kostenfreien Videobeiträge
            zum Teil sich überschneidende Inhalte haben, da diese
            jeweils für sich selbst als Angebot abgeschlossen und
            erfahrbar sein sollen.
          </p>
        </div>

        <div className='md:hidden'>
          <CustomCarousel
            cards={videoCards}
            bg='bg-[#fff]'
            cardsBg='bg-[#fff]'
          />
        </div>

        <div className='hidden md:grid md:grid-cols-2 md:justify-between md:gap-16 mb-10 md:py-20 md:mb-20'>
          {videoCards.map((video, index) => (
            <VideoCard key={index} video={video} />
          ))}
        </div>
      </section>

      <div className='md:mt-20'>
        <SectionFooter />
      </div>
    </div>
  );
};

export default SystemischErleben;
