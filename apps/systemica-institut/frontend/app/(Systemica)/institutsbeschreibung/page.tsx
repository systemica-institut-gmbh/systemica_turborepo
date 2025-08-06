import { Metadata } from 'next';
import Image from 'next/image';

import {
  alternatingGridSection,
  formInputGroups,
  heroSection,
} from './data';
import Heading from '@/components/custom/Heading';
import MainSection from '@/components/custom/MainSection';

import glassFlowerPotsImg from '@/public/images/photos/glass-flower-pots.png';
import circularWoodMazeImg from '@/public/images/photos/circular-wood-maze.png';
import NavLink from '@/components/custom/NavLink';
import ContactForm from '@/components/custom/ContactForm';

export const metadata: Metadata = {
  title: 'Institut - Systemica',
  description: heroSection.text.toString(),
};

const Institutsbeschreibung = () => {
  return (
    <div className='bg-[#f8f9fa]'>
      <div>
        <MainSection
          section={heroSection}
          wide={2}
          index={0}
          hasCta
          customClasses='pb-10 md:pb-96'
        />

        <section className='bg-[#fff]'>
          <div className='flex flex-col items-center'>
            <div className='bg-[#f8f9fa] w-screen mx-auto text-center p-4 pb-40 md:pb-72 md:-mt-96'>
              <Heading
                text={
                  'Unsere Curricula gestalten sich lebendig und passen sich unseren Teilnehmer:innen an, um deren persönliche Kompetenzen weiterzuentwickeln und zu verstärken.'
                }
                size='text-2xl'
                mdSize='md:text-4xl max-w-3xl mx-auto'
              />
            </div>

            <div className='w-fit pl-4 md:pl-10 -mt-36 md:-mt-[22rem] lg:max-w-4xl my-6'>
              <Image
                src={glassFlowerPotsImg}
                alt='3 glass flower pots'
                className='w-full'
              />
            </div>

            <section className='w-screen px-4 py-8 md:py-24 md:pt-8 text-center'>
              <div className='max-w-4xl mx-auto'>
                <Heading
                  text={'Entstehungsgeschichte von Systemica'}
                  size='text-2xl'
                  mdSize='md:text-4xl'
                />

                <p className='md:text-xl md:leading-9 md:px-6 mb-6'>
                  Die Idee zu Systemica, als systemische Aus-, Fort-
                  und Weiterbildungsstätte für Psychologische
                  Psychotherapeut:innen entstand 2018 im Anschluss an
                  die sozialrechtliche Anerkennung durch den GBA.
                  Zunächst wurden Dozent:innen, Supervisor:innen und
                  klinische Kooperationspartner für den Antrag zur
                  staatlichen Anerkennung als Ausbildungsstätte
                  gesucht. Die uns entgegengebrachte Bereitschaft zur
                  Kooperation und die damit verbundene Unterstützung,
                  eine systemische Approbationsausbildung in Ulm zu
                  ermöglichen, war überwältigend.
                </p>
                <p className='md:text-xl md:leading-9 md:px-6'>
                  Aufgrund des großen Interesses an einer systemischen Approbationsausbildung entschlossen wir uns Anfang des Jahres 2020 für einen zusätzlichen Ausbildungsstandort in Karlsruhe. Im Oktober 2021 starteten wir parallel mit zwei Ausbildungskursen in Ulm und Karlsruhe zum ersten Mal in die Psychotherapieausbildung. Im Oktober 2022 wurde mit Stuttgart ein neuer Standort erschlossen.
                </p>
              </div>
            </section>

            <div className='px-4 mt-5 md:mt-0 md:px-0 z-10'>
              <Image
                src={circularWoodMazeImg}
                alt='circular wood maze with a ball'
              />
            </div>

            <section className='bg-[#eff8f8] w-screen px-4 py-8 md:py-24 pt-32 -mt-20 md:pt-80 md:-mt-60'>
              <div className='max-w-6xl mx-auto md:flex md:gap-10'>
                <div className='max-w-4xl mx-auto mb-10'>
                  <Heading
                    text={'Integratives Selbstverständnis'}
                    size='text-2xl'
                    mdSize='md:text-4xl'
                  />

                  <p className='md:text-xl md:leading-9 mb-6'>
                    Systemica ist ein innovatives, junges und
                    dynamisches Aus-, Fort- und Weiterbildungsinstitut
                    mit systemisch-integrativem Fokus.
                    Schulenübergreifend stellen wir Ansätze anderer
                    therapeutischer Grundorientierungen utilisierend
                    in den systemischen Kontext. Die Systemische
                    Therapie sehen wir als Philosophie und
                    Grundhaltung, die wir eklektisch vermitteln,
                    wodurch Teilnehmer:innen unterschiedliche Methoden
                    und Techniken kennen lernen, um Ihre eigene
                    systemisch-integrative Haltung und Arbeitsweise zu
                    entwickeln.
                  </p>

                  <NavLink
                    text='Systemisch erleben und erfahren'
                    href='/systemisch-erleben'
                    target='_self'
                    color='text-[#005859] md:text-lg'
                  />
                </div>

                <div className='max-w-4xl mx-auto mb-8'>
                  <Heading
                    text={'Systemischer Fokus'}
                    size='text-2xl'
                    mdSize='md:text-4xl'
                  />

                  <p className='md:text-xl md:leading-9 mb-6'>
                    Es werden alle systemischen Strömungen und
                    Richtungen in Praxis und Lehre berücksichtigt. Zu
                    neueren Ansätzen systemischen Denkens und Handelns
                    stellen wir immer wieder Bezüge her. Durch unseren
                    starken kontextsensitiven Ansatz können wir bei
                    Teilnehmer:innen und Klient:innen gleichermaßen
                    Möglichkeitsräume fokussieren und systemeigene
                    Ressourcen mobilisieren. Der Entwicklung und
                    Integration von digitalen Angeboten stehen wir
                    offen gegenüber, auch wenn wir Präsenzangebote in
                    der Lehre bevorzugen.
                  </p>

                  <NavLink
                    text='Systemische Psychotherapie'
                    href='/systemische-psychotherapie'
                    target='_self'
                    color='text-[#005859] md:text-lg'
                  />
                </div>
              </div>
            </section>
          </div>
        </section>

        <section>
          <div className='py-10 max-w-3xl mx-auto md:pb-40'>
            <Heading
              text={'Wissenschaftlicher Beitrag'}
              size='text-2xl text-center'
              mdSize='md:text-4xl max-w-3xl'
            />

            <p className='px-4 text-center md:text-xl md:leading-8 md:mt-5'>
              Systemica unterstützt ihre Teilnehmer:innen bei eigenen
              kreativen Forschungsprojekten, um neuste Ansätze in der
              Psychotherapieforschung zu integrieren, praxisnah zu
              vermitteln und zur Anwendung zu bringen. In Kooperation
              mit Universitäten kann Fort- und Weiterentwicklung
              geschehen und Wissenschaft und Praxis vereint werden.
            </p>
          </div>
        </section>

        <section>
          {alternatingGridSection.map((section, index) => (
            <div
              key={index}
              className={`${section.bg ?? ''} py-8 md:py-16`}
            >
              <div
                className={`max-w-6xl mx-auto md:flex md:gap-5 ${section.customClasses}`}
              >
                <div className='md:my-auto max-w-fit'>
                  <Image
                    src={section.image}
                    alt={`${section.title} photo`}
                    className='md:max-w-lg'
                  />
                </div>

                <div className='px-4 mt-10 md:px-5 text-left md:w-2/3'>
                  <Heading
                    text={section.title}
                    size='text-2xl'
                    mdSize='md:text-4xl '
                  />

                  <p className='md:text-xl md:leading-8'>
                    {section.text}
                  </p>

                  <span className='md:text-lg'>
                    {section.link && (
                      <NavLink
                        text={section.link.text}
                        href={section.link.href}
                        target='_self'
                        inline
                        color='text-[#005859] my-5'
                      />
                    )}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section>
          <div className='text-center px-6 py-10 md:py-0'>
            <Heading
              text='Sie möchten mit uns Kontakt aufnehmen?'
              size='text-2xl'
              mdSize='md:text-4xl'
            />

            <p className='md:text-lg'>Wir freuen uns auf Ihre Anfrage.</p>
          </div>

          <div className='md:mx-auto md:w-fit'>
            <ContactForm
              inputs={formInputGroups}
              btnText='Nachricht absenden'
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Institutsbeschreibung;
