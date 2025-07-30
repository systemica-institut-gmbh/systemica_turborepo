import {
  SectionParagraphType,
  SectionCardType,
  SectionInfoType,
  HomeSectionType,
} from '@/interfaces';

import threeInOneMapImg from '@/public/images/photos/map-3-in-1.png';
import patientPortalImg from '@/public/images/photos/patient-portal.png';
import phoneIcon from '@/public/images/icons/phone-blue.svg';
import radioTerminalIcon from '@/public/images/icons/radio-terminal.svg';
import aboutIcon from '@/public/images/icons/about-blue.svg';
import firstAidIcon from '@/public/images/icons/first-aid.svg';
import rightArrow from '@/public/images/icons/right-arrow-blue-obtuse.svg';
import NavLink from '@/components/custom/NavLink'

export const heroSection: HomeSectionType = {
  title: 'Unsere Standorte in Ulm, Karlsruhe und Stuttgart',
  text: 'Unsere Psychotherapie Ambulanz Ulm, Psychotherapie Ambulanz Karlsruhe und Psychotherapie Ambulanz Stuttgart.',
  links: [],
  image: threeInOneMapImg,
  bgColor: 'bg-[#F8F9Fa]',
};

export const gridSectionsData: (
  | SectionParagraphType
  | SectionCardType
  | SectionInfoType
)[] = [
  {
    type: 'paragraph',
    title: 'Generelles',
    paragraphs: [
      <>
        Für Ihren Termin benötigen gesetzlich krankenversicherte
        Patient:innen Ihre elektronische Gesundheitskarte, die einmal
        im Quartal eingelesen werden muss. Sie brauchen keine
        Überweisung einer ärztlich tätigen Kolleg:in.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Ulm',
    paragraphs: [
      <>
        Unsere Ambulanz in Ulm verfügt über mehrere Behandlungsräume
        und befindet sich zentrumsnah in der Einsteinstraße 35 in
        Söflingen. Kostenfreie Parkmöglichkeiten sind in der
        unmittelbaren Umgebung fußläufig gegeben. Die Ambulanz
        befindet sich ebenerdig und kann daher auch von gehmobil
        eingeschränkten Patient:innen und Klient:innen gut erreicht
        werden.
      </>,
      <>
        <NavLink
          href={'/psychotherapie-ambulanz-ulm'}
          text='Zur Psychotherapie Ambulanz Ulm'
          icon={rightArrow}
          color='text-[#005859]'
          inline
          target='_self'
        />
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Stuttgart',
    paragraphs: [
      <>
        Unsere Ambulanz in Stuttgart befindet sich in der
        Martin-Luther-Straße 22, zentral gelegen und gut erreichbar.
        In unseren ruhigen und modern ausgestatteten Behandlungsräumen
        schaffen wir eine vertrauensvolle Atmosphäre für persönliche
        und wertschätzende Gespräche.
        Für Ihre Anreise stehen in der Umgebung einige Parkmöglichkeiten
        zur Verfügung, zudem gibt es nahegelegene Parkhäuser.
        Die Ambulanz befindet sich im Erdgeschoss, jedoch müssen beim
        Zugang ein paar Stufen überwunden werden. Damit ist sie
        weitestgehend barrierefrei, auch wenn der Zugang nicht
        vollständig stufenlos ist.
      </>,
      <>
        <NavLink
          href={'/psychotherapie-ambulanz-stuttgart'}
          text='Zur Psychotherapie Ambulanz Stuttgart'
          icon={rightArrow}
          color='text-[#005859]'
          inline
          target='_self'
        />
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Karlsruhe',
    paragraphs: [
      <>
        Unsere Ambulanz in Karlsruhe befindet sich unweit des
        Karlsruher Hauptbahnhofs in der Ettlingerstraße 59. Von der
        Ambulanz aus haben Sie uneingeschränkten Blick auf den
        Zoologischen Stadtgarten, der nach den Behandlungen zu einem
        Spaziergang einlädt. Die Ambulanz verfügt über mehrere
        hochwertig ausgestattete Behandlungsräume. Parkmöglichkeiten
        sind in den unmittelbar in der Nähe verfügbaren Parkhäusern
        fußläufig gegeben. Die Ambulanz befindet sich im 3. Stock.
        Leider verfügt das Haus nur über einen gegenwärtig außer
        Betrieb genommenen Aufzug, sodass Patient:innen und
        Klient:innen die Ambulanz nur über die Treppe erreichen
        können.
      </>,
      <>
        <NavLink
          href={'/psychotherapie-ambulanz-karlsruhe'}
          text='Zur Psychotherapie Ambulanz Karlsruhe'
          icon={rightArrow}
          color='text-[#005859]'
          inline
          target='_self'
        />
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
