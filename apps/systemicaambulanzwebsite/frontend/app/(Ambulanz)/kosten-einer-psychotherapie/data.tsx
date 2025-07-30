import Link from 'next/link';

import {
  SectionParagraphType,
  SectionCardType,
  SectionInfoType,
  HomeSectionType,
} from '@/interfaces';

import abacusImg from '@/public/images/photos/abacus.png';
import patientPortalImg from '@/public/images/photos/patient-portal.png';
import phoneIcon from '@/public/images/icons/phone-blue.svg';
import radioTerminalIcon from '@/public/images/icons/radio-terminal.svg';
import aboutIcon from '@/public/images/icons/about-blue.svg';
import firstAidIcon from '@/public/images/icons/first-aid.svg';

export const heroSection: HomeSectionType = {
  title: 'Kosten einer Psychotherapie',
  text: 'Systemische Therapie im Einzel- und Gruppenkontext Wird von allen gesetzlichen und privaten Krankenkassen anerkannt. Weitergehende Angebote, wie Beratung Oder Therapie für Paare und Familien erfolgen auf Selbstzahlerbasis.',
  links: [],
  image: abacusImg,
  bgColor: 'bg-[#F8F9Fa]',
};

export const gridSectionsData: (
  | SectionParagraphType
  | SectionCardType
  | SectionInfoType
)[] = [
  {
    type: 'paragraph',
    title: 'Gesetzlich krankenversicherte Patient:innen',
    paragraphs: [
      <>
        Die Kosten für eine Psychotherapie für gesetzlich
        krankenversicherte Patient:innen werden von allen gesetzlichen
        Krankenkassen übernommen. Gesetzlich Versicherte können unsere
        psychotherapeutischen Leistungen ohne ärztliche Überweisung in
        Anspruch nehmen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Privat versicherte Patient:innen',
    paragraphs: [
      <>
        Die Kosten für eine Psychotherapie für privatversicherte
        Patient:innen oder Beihilfeberechtigte können je nach
        vereinbartem Tarif und Vertrag mit der privaten Krankenkasse
        variieren. In der Regel wird jedoch der Großteil der
        Aufwendungen übernommen. Es empfiehlt sich die Nachfrage bei
        der privaten Krankenversicherung vor Aufnahme einer ambulanten
        psychotherapeutischen Behandlung. Unsere Honorarrechnungen
        erfolgen nach der{' '}
        <Link
          href={
            'https://www.bptk.de/wp-content/uploads/2020/04/GOP-Infotabelle_Stand-2020.pdf'
          }
          target='_blank'
        >
          Gebührenordnung für Psychotherapeuten (GOP)
        </Link>
        . Privatversicherte können unsere psychotherapeutischen
        Leistungen ohne ärztliche Überweisung in Anspruch nehmen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Heilfürsorgeberechtigte Patient:innen und Soldat:innen',
    paragraphs: [
      <>
        Die Heilfürsorge übernimmt in der Regel die Kosten für eine
        notwendige psychotherapeutische Behandlung in vollem Umfang.
        Je nach Personengruppe kann eine besondere Überweisung
        notwendig sein. Soldat:innen der Bundeswehr können sich hierzu
        an ihre Truppenärztin oder ihren Truppenarzt wenden. Sofern
        die unentgeltliche truppenärztliche Versorgung die Behandlung
        nicht gewährleisten kann, können Sie eine ambulante
        Psychotherapie in unserer Ambulanz aufnehmen.
      </>,
    ],
  },
  {
    type: 'card',
    title: 'Terminvereinbarung',
    text: 'Um als Neupatient:in aufgenommen werden zu werden, können Sie uns telefonisch kontaktieren oder eine Anfrage über unser digitales Patient:innenportal stellen.',
    links: [
      {
        icon: radioTerminalIcon,
        text: 'Termin online vereinbaren',
        href: '/patientinnenportal',
        altText: 'Terminal icon',
      },
      {
        icon: phoneIcon,
        text: '0731 718 862 42',
        href: 'tel:073171886242',
        altText: 'Phone icon',
      },
    ],
    image: patientPortalImg,
    imgAltText: 'Patient portal',
    imgClasses: 'my-5',
  },
  {
    type: 'info',
    icon: aboutIcon,
    iconAlt: 'info about',
    text: 'Sie dürfen ohne Überweisung in unsere psychotherapeutische Ambulanz kommen. Die Kosten einer ambulanten Psychotherapie werden in der Regel von allen gesetzlichen und privaten Krankenkassen übernommen.',
    color: 'text-[#1e9091]',
    bg: 'bg-[#eff8f8]',
    border: 'border-[#d0e9e9]',
  },
  {
    type: 'info',
    icon: firstAidIcon,
    iconAlt: 'first aid icon',
    title: 'Akute Notfälle und Krisen',
    text: 'In akuten psychischen Notfällen oder Krisen wenden Sie sich bitte an die Krisendienste oder die Telefonseelsorge unter der 0800 111 0 111 oder der -222. Zusätzlich können Sie über die 112 unmittelbar Hilfe erhalten. ',
    color: 'text-[#f25d75]',
    titleColor: 'text-[#ef3a57]',
    bg: 'bg-[#fdebee]',
    border: 'border-[#edc6cd]',
  },
];
