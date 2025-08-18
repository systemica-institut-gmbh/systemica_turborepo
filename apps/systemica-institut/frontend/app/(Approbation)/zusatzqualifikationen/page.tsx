import { Metadata } from 'next';
import Image from 'next/image';

import MainSection from '@/components/custom/MainSection';
import { heroSection, alternatingGridSection } from './data';
import Heading from '@/components/custom/Heading';

import trioChairsImg from '@/public/images/photos/trio-chairs.png';
import roboFamilyImg from '@/public/images/photos/robo-family.png';
import pentaRobotDiceImg from '@/public/images/photos/penta-robot-dice-discussion.png';
import NavLink from '@/components/custom/NavLink';
import HeaderCarousel from '@/components/header/carousel/HeaderCarousel';

const metadata: Metadata = {
  title: 'Institut - Zusatzqualifikationen',
  description: heroSection.text.toString(),
};

const Zusatzqualifikationen = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <HeaderCarousel />

      <div>
        <MainSection
          section={heroSection}
          wide={2}
          index={0}
          hasCta
          ctaTransition={false}
          customClasses='md:pb-96'
        />

        <section className='bg-[#fff]'>
          <div className='flex flex-col items-center'>
            <div className='max-w-4xl mx-auto text-center p-4 md:-mt-96'>
              <Heading
                text={
                  'Wir möchten die Psychotherapieausbildung gemeinsam mit Ihnen gestalten.'
                }
                size='text-2xl'
                mdSize='md:text-4xl max-w-3xl'
              />
            </div>

            <div className='w-screen md:w-[40vw] lg:max-w-4xl my-10'>
              <Image
                src={trioChairsImg}
                alt='3 green chairs'
                className='w-full'
              />
            </div>

            <section className='w-screen px-4 py-8 md:py-24 md:pt-16 text-center'>
              <div className='max-w-4xl mx-auto'>
                <Heading
                  text={'Gruppenpsychotherapie'}
                  size='text-2xl'
                  mdSize='md:text-4xl'
                />

                <p className='md:text-xl md:leading-9 md:px-6'>
                  Gruppentherapeutische Interventionen in der
                  Psychotherapie sind sehr effektiv und
                  erfolgsversprechend. Patient:innen können gemeinsam
                  gewählte Problemkonstruktionen in Frage stellen,
                  sich wechselseitig alternative Lösungsangebote
                  machen und allgemein gegenseitig Hilfe anbieten. Es
                  erwachsen nicht nur soziale Kompetenzen in der
                  Gruppe, sondern auch das Selbstbewusstsein wird
                  gestärkt und der Therapieprozess jedes Einzelnen
                  unterstützt. Zusätzlich sind in der Gruppe neben
                  gängigen systemischen Interventionen, wie
                  Aufstellungs- oder Skulpturarbeiten, auch
                  Rollenspiele und Enactments möglich.
                </p>
              </div>
            </section>

            <div className='px-4 mt-5 md:mt-0 md:px-0 z-10'>
              <Image src={roboFamilyImg} alt='robot family of 5' />
            </div>

            <section className='bg-[#eff8f8] w-screen px-4 py-8 md:py-24 text-left md:text-center pt-32 -mt-20 md:pt-80 md:-mt-60'>
              <div className='max-w-4xl mx-auto'>
                <Heading
                  text={'Kinder- und Jugendlichenpsychotherapie'}
                  size='text-2xl'
                  mdSize='md:text-4xl'
                />

                <p className='md:text-xl md:leading-9 md:px-6'>
                  Schwieriges psychisches Erleben und Verhalten kann
                  häufig bereits im Kinder- und Jugendalter auftreten
                  und zahlreiche Spuren bis ins Erwachsenenalter
                  hinterlassen. Dabei gibt es in der Behandlung junger
                  Patient:innen zahlreiche Besonderheiten hinsichtlich
                  therapeutischer Techniken und Methoden.
                  Therapeutische Ansätze umfassen die umfassende
                  Familiendiagnostik und -therapie, als auch
                  einzelpsychotherapeutische Sitzungen und
                  psychoedukative Ansätze zur Gestaltung eines
                  wohlwollenden Familienklimas. Die
                  Zusatzqualifikation Kinder- und
                  Jugendlichenpsychotherapie für Psychologische
                  Psychotherapeut:innen stellt zusätzlich den Erwerb
                  der kassenärztlichen Abrechnungsgenehmigung dar.
                </p>
              </div>
            </section>
          </div>
        </section>

        <section>
          {alternatingGridSection.map((section, index) => (
            <div
              key={index}
              className={`${section.bg ?? ''} py-8 md:py-24`}
            >
              <div
                className={`max-w-6xl mx-auto md:flex md:gap-5 ${section.customClasses}`}
              >
                <div className='px-4 md:px-5 text-left md:w-2/3'>
                  <Heading
                    text={section.title}
                    size='text-2xl'
                    mdSize='md:text-4xl '
                  />

                  <p className='md:text-xl md:leading-8'>
                    {section.text}
                  </p>
                </div>

                <div className='mt-10 md:my-auto max-w-fit'>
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

        <section className='px-4 py-8 max-w-6xl mx-auto md:flex md:flex-row-reverse md:py-20'>
          <div className='md:grid gap-5 md:gap-14 md:text-xl'>
            <Heading
              text={'Psychotherapie gemeinsam gestalten'}
              size='text-2xl'
              mdSize='md:text-5xl md:leading-10'
            />

            <NavLink
              href='/bewerbung'
              target='_self'
              color='text-[#005859]'
              text='Jetzt Bewerben'
            />
          </div>

          <div>
            <Image src={pentaRobotDiceImg} alt='5 robot discussion' />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Zusatzqualifikationen;
