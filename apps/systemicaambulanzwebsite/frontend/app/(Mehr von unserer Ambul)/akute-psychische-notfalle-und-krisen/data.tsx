import Image from 'next/image';

import phoneIcon from '@/public/images/icons/phone.svg';
import externalLinkIcon from '@/public/images/icons/external-link.svg';
import NavLink from '@/components/custom/NavLink';

const PhoneNumber = ({ num }: { num: string }) => (
  <span className='flex gap-2 items-start'>
    <span className='mt-[0.2rem] md:mt-[0.3rem]'>
      <Image src={phoneIcon} alt='phone icon' className='w-4 max-w-4' />
    </span>
    <span>{num}</span>
  </span>
);

export const tablesData = [
  {
    name: 'Akute psychische Notfälle: Allgemeine Notrufnummern und Kontaktmöglichkeiten',
    rows: [
      {
        title: 'Einrichtung',
        values: ['Kontaktmöglichkeiten'],
      },
      {
        title: 'Telefonseelsorge',
        values: [
          <>
            <PhoneNumber num='0800 111 0 111 (evangelisch)' />
          </>,
          <>
            <PhoneNumber num='0800 111 0 222 (katholisch)' />
          </>,
          <>
            <PhoneNumber num='116 12' />
          </>,
          <>
            <NavLink
              href='https://seelenchaos.de/selbsthilfe-und-psyche/notfallnummern-psyche/'
              text='https://seelenchaos.de/selbsthilfe-und-psyche/notfallnummern-psyche/'
              icon={externalLinkIcon}
              color='text-[#1e9091]'
              inline
              target='_blank'
            />
          </>,
          'Die Angebote der TelefonSeelsorge® sind für Betroffene kostenfrei und in der Regel rund um die Uhr erreichbar.',
        ],
      },
      {
        title: 'Notarzt/ Rettungsdienst',
        values: [
          <>
            <PhoneNumber num='112' />
          </>,
        ],
      },
    ],
  },
  {
    name: 'Notfallnummern für Ulm',
    rows: [
      {
        title: 'Einrichtung',
        values: ['Kontaktmöglichkeiten'],
      },
      {
        title: 'Psychiatrie für Erwachsene, Universitätsklinikum Ulm',
        values: [
          <>
            <PhoneNumber num='0731 500 614 60' />
          </>,
        ],
      },
      {
        title:
          'Psychiatrie für Kinder und Jugendliche, Universitätsklinikum Ulm',
        values: [
          <>
            <PhoneNumber num='0731 500 616 36' />
          </>,
        ],
      },
    ],
  },
  {
    name: 'Notfallnummern für Stuttgart',
    rows: [
      {
        title: 'Einrichtung',
        values: ['Kontaktmöglichkeiten'],
      },
      {
        title: 'Krankenhaus Bad Canstatt',
        values: [
          <>
            <PhoneNumber num='0711 278 02' />
          </>,
        ],
      },
    ],
  },
  {
    name: 'Notfallnummern für Karlsruhe',
    rows: [
      {
        title: 'Einrichtung',
        values: ['Kontaktmöglichkeiten'],
      },
      {
        title: 'Krisenambulanz des Städtisches Klinikums Karlsruhe',
        values: [
          <>
            <PhoneNumber num='0721 974 3701' />
          </>,
        ],
      },
      {
        title:
          'Psychiatrie für Kinder und Jugendliche, Städtisches Klinikum Karlsruhe',
        values: [
          'Mo - Fr von 08.30 - 17.00 Uhr',
          <>
            <PhoneNumber num='0721 974 3901 oder -3906' />
          </>,
          'Mo - Fr von 17.00 - 08.30 Uhr sowie an Samstagen und Sonntagen:',
          <>
            <PhoneNumber num='0721 974 3310' />
          </>,
        ],
      },
    ],
  },
  {
    name: 'Krisendienste in Baden-Württemberg',
    rows: [
      {
        title: 'Einrichtung',
        values: ['Kontaktmöglichkeiten'],
      },
      {
        title:
          'Arbeitskreis Leben e.V. Freiburg Oberau 23 79102 Freiburg',
        values: [
          <>
            <PhoneNumber num='0761 333 88' />
          </>,
        ],
      },
      {
        title:
          'Fachklinik für Psychiatrie und Neurologie Faurndauer Straße 6-28 73035 Göppingen',
        values: [
          <>
            <PhoneNumber num='0716 160 10' />
          </>,
        ],
      },
    ],
  },
];
