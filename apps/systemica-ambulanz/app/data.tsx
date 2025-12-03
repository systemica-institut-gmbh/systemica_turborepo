import chessImg from '@/public/images/photos/protter-piece-highest.png';
import doubleChairImg from '@/public/images/photos/double-chair.png';
import handPuppetsImg from '@/public/images/photos/hand-puppets.png';
import systemicaTrioImg from '@/public/images/people/systemica-trio.png';
import threeInOneMapImg from '@/public/images/photos/map-3-in-1.png';
import cubicleBondImg from '@/public/images/photos/cubicle.png';
import homePhoneImg from '@/public/images/photos/phone-2.png';

import { HomeSectionType } from '@/interfaces';

export const homeWhiteSections: HomeSectionType[] = [
  {
    title: 'Ambulante Psychotherapie',
    text: 'Systemische Therapie als Einzel- oder Gruppentherapie. Anerkannt durch alle gesetzlichen und privaten Krankenkassen.',
    links: [
      {
        text: 'Ambulante Psychotherapie',
        href: '/ambulante-psychotherapie',
      },
      {
        text: 'Zur Aufnahme',
        href: '/patientinnenportal',
      },
    ],
    image: chessImg,
    bgColor: 'bg-[#F8F9Fa]',
  },
  {
    title: 'Psychotherapie für Erwachsene',
    text: 'Ambulante psychotherapeutische Behandlung von Erwachsenen mit Systemischer Therapie.',
    links: [
      {
        text: 'Psychotherapie für Erwachsene',
        href: '/psychotherapie-fur-erwachsene',
      },
      {
        text: 'Zur Aufnahme',
        href: '/patientinnenportal',
      },
    ],
    image: doubleChairImg,
    bgColor: 'bg-[#FFF]',
  },
  {
    title: (
      <>
        Psychotherapie
        <br />
        für Kinder und Jugendliche
      </>
    ),
    text: 'Ambulante psychotherapeutische Behandlung von Kindern und Jugendlichen mit Systemischer Therapie.',
    links: [
      {
        text: 'Psychotherapie für Kinder und Jugendliche',
        href: '/psychotherapie-fur-kinder-und-jugendliche/',
      },
      {
        text: 'Zur Aufnahme',
        href: '/patientinnenportal',
      },
    ],
    image: handPuppetsImg,
    bgColor: 'bg-[#F8F9Fa]',
  },
];

export const homeShadedSection: HomeSectionType[] = [
  {
    title: 'Kontaktaufnahme für Überweiser:innen',
    text: 'Wenn Sie an uns überweisen möchten oder an einer Zusammenarbeit interessiert sind, freuen wir uns über Ihre Kontaktaufnahme',
    links: [
      {
        text: 'Kontaktaufnahme für Überweiser:innen',
        href: '/kontaktaufnahme-fur-uberweiserinnen',
      },
    ],
    image: homePhoneImg,
    bgColor: 'bg-[#F8F9Fa]',
  },
  {
    title: 'Team',
    text: 'Unser Team aus Behandler:innen und weiteren Mitarbeiter:innen.',
    links: [
      {
        text: 'Team',
        href: '/psychotherapie-team',
      },
    ],
    image: systemicaTrioImg,
    bgColor: 'bg-[#F8F9Fa]',
  },
  {
    title: 'Unsere Ambulanzen in Ulm, Karlsruhe und Stuttgart',
    text: 'Unsere Ambulanzen für Psychotherapie in Ulm, Karlsruhe und Stuttgart.',
    links: [
      {
        text: 'Unsere Ambulanzen',
        href: '/ambulanz-ulm-karlsruhe-stuttgart',
        // href: '/unsere-standorte-in-ulm-und-karlsruhe',
      },
    ],
    image: threeInOneMapImg,
    bgColor: 'bg-[#F8F9Fa]',
  },
  {
    title: 'Weitere Therapie- und Beratungsangebote',
    text: 'Beratung und Therapie für Paare und Familien auf Selbstzahlerbasis.',
    links: [
      {
        text: 'Therapie und Beratung für Paare und Familien',
        href: '/beratung-und-therapie-fur-paare-und-familien',
      },
      {
        text: 'Zur Aufnahme',
        href: '/patientinnenportal',
      },
    ],
    image: cubicleBondImg,
    bgColor: 'bg-[#F8F9Fa]',
  },
];
