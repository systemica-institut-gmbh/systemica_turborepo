import { Metadata } from 'next';
import Image from 'next/image';

import Heading from '@/components/custom/Heading';
import {
  checkedText,
  conferenceRoopPros,
  seminarDetails,
} from './data';
import PageTable from './PageTable';
import seminarRoomImg from '@/public/images/photos/seminar-room.png';
import checkmarkIcon from '@/public/images/icons/checkmark.svg';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';

export const metadata: Metadata = {
  title: 'Institut - Seminarraum',
  description: 'Seminarraum Ulm',
};

const Seminarraum = () => {
  return (
    <div className='bg-[#fff]'>
      <Image
        src={seminarRoomImg}
        alt='seminar room with chairs'
        className='mt-1 md:-mt-3 lg:w-screen'
      />

      <section className='bg-[#f8f9fa] py-10 px-4 md:pb-20'>
        <div className='max-w-2xl mx-auto text-center'>
          <Heading
            text='Seminarraum Ulm'
            size='text-3xl'
            mdSize='md:text-4xl'
            tag='h1'
          />

          <h3 className='text-lg md:text-2xl font-[500]'>
            Seminarraum Ulm
          </h3>

          <p className='mt-4 md:text-lg'>
            Zur Buchung des Seminarraum Ulm können Sie unser
            Kontaktformular nutzen oder uns anrufen. Wir freuen uns
            darauf Sie bei uns begrüßen zu dürfen.
          </p>
        </div>
      </section>

      <section className='py-10 px-4 md:pb-20 max-w-6xl mx-auto md:text-lg'>
        <Heading
          text='Was für uns spricht'
          size='text-2xl text-center'
          mdSize='md:text-3xl hidden md:block'
        />

        <div className='grid gap-8 md:grid-cols-3 md:mt-10'>
          {seminarDetails.map((detail, index) => (
            <div key={index}>
              <h3 className='font-bold text-[#363f4a] text-xl md:text-2xl'>
                {detail.title}
              </h3>

              <div className='mt-4'>{detail.description}</div>
            </div>
          ))}

          <div className='flex flex-col gap-5'>
            <h3 className='font-bold text-[#363f4a] text-xl md:text-2xl'>
              Preise{' '}
              <span className='text-[0.8rem] text-[#6f7680] font-normal'>
                zzgl. MwSt.
              </span>
            </h3>

            <PageTable />

            <p>
              Der Seminarraum kann von Montag bis Freitag (9-22 Uhr)
              und am Wochenende (9-18 Uhr) flexibel angemietet werden.
            </p>
          </div>
        </div>
      </section>

      <section className='bg-[#eff8f8] py-8 md:pb-20'>
        <div className='max-w-6xl mx-auto p-4'>
          <Heading
            text='Was für unseren Seminarraum Ulm spricht'
            size='text-2xl text-center'
            mdSize='md:text-4xl'
          />

          <div className='grid gap-4 md:gap-y-20 md:grid-cols-3 mt-5 md:mt-20'>
            {checkedText.map((text, index) => (
              <div key={index} className='grid gap-2'>
                <Image
                  src={checkmarkIcon}
                  alt='checkmark icon'
                  className='w-5 md:w-8'
                />

                <p className='md:text-lg'>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='py-10 px-4 md:pb-20'>
        <div className='max-w-4xl mx-auto text-center'>
          <Heading
            text='Der Tagungsraum Ulm - verschiedene Konzepte'
            size='text-2xl'
            mdSize='md:text-3xl'
          />

          <p className='mt-4 md:text-lg'>
            Sie selbst bestimmen das Raumkonzept und die Funktion. Der
            Tagungsraum Ulm passt sich individuell und flexibel Ihren
            Gegebenheiten an.
          </p>

          <div className='flex flex-wrap gap-5 md:gap-10 justify-between px-5 mt-10 max-w-fit mx-auto'>
            {conferenceRoopPros.map((pro, index) => (
              <div
                key={index}
                className='flex flex-col items-center gap-4 mt-4'
              >
                <Image src={pro.image} alt='conference room pro' />

                <p>{pro.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='bg-[#f8f9fa] py-10 px-4 md:pb-20'>
        <div className='max-w-2xl mx-auto md:text-center'>
          <Heading
            text='Über uns und den Tagungsraum Ulm'
            size='text-2xl'
            mdSize='md:text-3xl'
          />

          <p className='mt-4 md:text-lg'>
            Wir sind ein innovatives und junges
            Weiterbildungsinstitut, das systemisch fundierte Aus-,
            Fort- und Weiterbildungen für Psychotherapeut:innen,
            Ärzt:innen und andere therapienahe Berufe anbietet. In
            unserem Tagungsraum in Ulm finden unsere praxisnahen
            Lehrveranstaltungen statt. Wir nutzen den Raum
            üblicherweise nur am Wochenende und können Ihnen somit ein
            unschlagbares Angebot für den hochwertigen Tagungsraum Ulm
            machen.
          </p>
        </div>
      </section>

      <CustomFormAndCard
        heading='Wir freuen uns auf Ihre Anfrage'
        text='Sehr gerne beantworten wir Ihre Fragen. Schreiben Sie
              uns eine kurze Nachricht oder rufen Sie uns an. Wir
              werden uns umgehend bei Ihnen melden.'
        sendBtnText='Nachricht absenden'
      />
    </div>
  );
};

export default Seminarraum;
