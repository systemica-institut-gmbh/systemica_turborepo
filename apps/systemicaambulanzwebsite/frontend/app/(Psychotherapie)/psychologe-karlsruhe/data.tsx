import Link from 'next/link';

import {
  SectionParagraphType,
  SectionCardType,
  SectionInfoType,
  HomeSectionType,
  MainBlueSectionType,
} from '@/interfaces';

import rocksImg from '@/public/images/photos/rocks.png';
import phoneIcon from '@/public/images/icons/phone-blue.svg';
import homePhoneImg from '@/public/images/photos/phone-2.png';
import externalLinkIcon from '@/public/images/icons/external-link.svg';
import systemicaTrioImg from '@/public/images/people/systemica-trio.png';

export const heroSection: HomeSectionType = {
  title: 'Psychologe Karlsruhe',
  text: 'Psychologe Karlsruhe',
  textTag: 'h3',
  textIsBold: true,
  primaryButtonText: 'Zum Institut',
  buttonHref: 'https://systemica-institut.de/',
  links: [],
  image: rocksImg,
  bgColor: 'bg-[#F8F9Fa]',
};

export const gridSectionsData: (
  | SectionParagraphType
  | SectionCardType
  | SectionInfoType
)[] = [
  {
    type: 'paragraph',
    title: 'Psychologe Karlsruhe',
    paragraphs: [
      <>
        Ihre Suche für Psychologe Karlsruhe war erfolgreich. In
        unserer psychotherapeutischen Ambulanz für systemische
        Therapie in Karlsruhe, bieten wir gesetzlich und privat
        krankenversicherten Patient:innen hochwirksame Psychotherapie
        an. Unser Behandlungsangebot umfasst neben
        systemtherapeutischen Einzel- und Gruppentherapien auch
        Selbstzahlerleistungen für Paare und Familien mit psychischer
        Belastung. Die Behandlung in unserer Ambulanz erfolgt durch
        Psycholog:innen, die sich nach dem abgeschlossenem Studium für
        eine Ausbildung zur Psychologischen Psychotherapeut:in
        entschlossen haben und bereits in Kliniken Erfahrungen sammeln
        konnten. Zusätzlich werden alle unsere Behandler:innen durch
        erfahrene psychotherapeutische Kolleg:innen im Hintergrund
        angeleitet und unterstützt.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Psychologe Karlsruhe: Bei welchen Beschwerden?',
    paragraphs: [
      <>
        Psychotherapie kann bei allen psychischen Störungen mit
        Krankheitswert helfen. In unserer Ambulanz für Psychologe
        Karlsruhe können wir Ihnen daher bei folgenden psychischen
        Problemen und Herausforderungen weiterhelfen:
      </>,
      <>
        <ul className='p-4 list-disc'>
          <li>depressive und manische Verstimmung</li>
          <li>Bewältigung von Trauer, Anpassungsschwierigkeiten</li>
          <li>Behandlung von Ängsten, Sorgen und Panik</li>
          <li>Umgang mit chronischer Erschöpfung</li>
          <li>Essstörungen, wie Anorexie und Bulimie</li>
          <li>Abhängigkeitserkrankungen, Sucht</li>
          <li>
            PTBS, Umgang und Bewältigung von erlittenen Traumata
          </li>
          <li>Zwangsgedanken und Zwangshandlungen</li>
          <li>Schlafstörungen und -schwierigkeiten</li>
          <li>sexuell motivierte Störungen, Funktionsstörungen</li>
          <li>Interaktionsprobleme, Persönlichkeitsstörungen</li>
        </ul>
      </>,
    ],
  },
  {
    type: 'card',
    title: 'Lernen Sie uns kennen',
    text: 'Systemica ist eine Aus-, Fort- und Weiterbildungsstätte mit systemisch- integrativem Fokus.',
    links: [
      {
        icon: externalLinkIcon,
        text: 'www.systemica-institut.de',
        href: 'www.systemica-institut.de',
        altText: 'Systemica Institut external link',
      },
      {
        icon: phoneIcon,
        text: '0731 718 862 42',
        href: 'tel:073171886242',
        altText: 'Phone icon',
      },
    ],
    footerTitle: 'Systemica Institut',
    footerText: 'Systemisch Erleben in Ulm, Stuttgart und Karlsruhe',
    footerButtons: [
      {
        text: 'Zum Institut',
        href: 'https://systemica-institut.de/',
        color: 'text-[#fff]',
        bgColor: 'bg-[#005859]',
      },
      {
        text: 'Zur Ambulanz',
        href: '/',
        color: 'text-[#005859]',
        bgColor: 'bg-[#e2f2f2]',
      },
    ],
  },
];

export const blueSectionData: MainBlueSectionType = {
  title: 'Systemisch-integrative Aus-, Fort- und Weiterbildung',
  link: {
    text: 'Systemica Institut & Ambulanz',
    href: 'https://systemica-institut.de/',
  },
  text: 'Systemisches Denken in beraterischen und therapeutischen Kontexten wissenschaftlich fundiert und praxisnah erleben.',
  buttons: [
    {
      text: 'Zum Institut',
      href: 'https://systemica-institut.de/',
      color: 'text-[#fff]',
      bgColor: 'bg-[#005859]',
    },
    {
      text: 'Zur Ambulanz',
      href: '/',
      color: 'color-[#005859]',
      bgColor: 'bg-[#fff]',
    },
  ],
  img: systemicaTrioImg,
};

export const gridSectionsData2: (
  | SectionParagraphType
  | SectionCardType
  | SectionInfoType
)[] = [
  {
    type: 'paragraph',
    title: 'Psychologe Karlsruhe: Systemisch-integrative Therapie',
    paragraphs: [
      <>
        Systemische Psychotherapie ist ein ressourcen- und
        lösungsorientiertes Verfahren, das andere Sichtweisen auf
        Schwierigkeiten und Probleme erlaubt. Systemische
        Therapeut:innen verfolgen das Ziel Erlebens- und
        Verhaltensmuster von Patient:innen zu erweitern und zu
        flexibiliseren. Dazu fokussieren Sie neben Nachteilen einer
        psychischen Symptomatik auch positive Aspekte, die sich durch
        dieselbe ergeben können. So kann depressive Verstimmung
        beispielsweise ein Versuch sich vor weiterer Überlastung zu
        schützen, betrachtet werden. Psychische Störungen sind daher
        nicht immer verrückt, krank oder abweichend, sondern können
        auch als ein Bewältigungs- und Lösungsversuch neu betrachtet
        werden. Im Rahmen des Mehrpersonensetting der systemisch
        fundierten Ambulanz für Psychologe Karlsruhe können wichtige
        soziale Bezugspartner:innen in die Behandlung miteinbezogen
        werden, um zu einer positiven Veränderung anzuregen und
        schnelle therapeutische Veränderungen zu erzielen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Psychologe Karlsruhe: Patient:innenaufnahme',
    paragraphs: [
      <>
        Wenn Sie eine ambulante systemisch fundierte
        Psychotherapiebehandlung bei Systemica wünschen, können Sie
        sowohl <Link href={'/patientinnenportal'}>online</Link> als
        auch{' '}
        <Link href={'tel:073171886242'}>telefonisch</Link> die
        Patient:innenaufnahme beantragen. Nach einer ausführlichen
        Übergangsdiagnostik, die von zuhause aus absolviert werden
        kann, würden wir Sie auf unsere Warteliste aufnehmen. Sobald
        unsere Therapeut:innen Kapazitäten aufweisen, vermitteln wir
        Ihnen zeitnah einen Termin. Nach erfolgreicher
        Terminvereinbarung für die Ambulanz für Psychologe Karlsruhe
        finden probatorische Sitzungen statt. Diese Sitzungen haben
        neben einer weiterführenden Diagnostik und Anamnese das Ziel,
        zu prüfen ob Sie und Ihre Therapeut:in eine vertrauensvolle
        Beziehung zueinander aufbauen konnten und sie gemeinsam
        zusammen weiter arbeiten möchten. Nach beidseitiger Zustimmung
        und der Entscheidung für eine Therapie in der Ambulanz für
        Psychologe Karlsruhe, stellen wir bei Ihrer Krankenkasse einen
        Antrag auf Übernahme der Kosten. Die psychotherapeutischen
        Sitzungen dauern etwa 50 Minuten und im Abstand von ca. einer
        Woche statt.
      </>,
    ],
  },
];

export const sectionFooterData = {
  content: (
    <>
      Sie haben Fragen? Nutzen Sie unser{' '}
      <Link href={'/'}>Kontaktformular </Link>
      oder <Link href={'tel:073171886242'}>rufen </Link>Sie uns an.
    </>
  ),
  image: homePhoneImg,
  imageAltText: 'Telefon',
};
