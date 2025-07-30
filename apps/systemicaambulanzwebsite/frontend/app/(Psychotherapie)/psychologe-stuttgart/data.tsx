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
  title: 'Psychologe Stuttgart',
  text: 'Psychologe Stuttgart',
  textTag: 'h3',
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
    title: 'Psychologe Stuttgart',
    paragraphs: [
      <>
        Ihre Suche für Psychologe Stuttgart war erfolgreich. In unserer kassenärztlich
        anerkannten Ambulanz für Systemtherapie in Stuttgart, bieten wir gesetzlich
        versicherten Systemische Therapie als Kassenleistung an. Privat versicherte
        Patient:innen können ebenfalls behandelt werden. Eine Kostenübernahme 
        sollte dabei vor Beginn mit der gewählten Versicherung geprüft werden. Unser
        systemisches Behandlungsangebot umfasst neben einzel- und 
        gruppenpsychotherapeutischen Angeboten auch Selbstzahlerleistungen, wie Familien-
        und Paarberatung. 
        Die Behandlung in unserer Ambulanz erfolgt dabei durch Psycholog:innen, die sich
        nach einem abgeschlossenen Studium in weit fortgeschrittener Ausbildung zur
        Psychologischen Psychotherapeut:in befinden. Alle unsere Behandler:innen verfügen
        bereits über Erfahrungen und Kenntnisse im klinischen Bereich und werden durch
        erfahrene Psychotherapeut:innen angeleitet und unterstützt.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Psychologe Stuttgart: Bei welchen Beschwerden?',
    paragraphs: [
      <>
        Psychotherapie kann bei allen psychischen Symptomen und Störungen helfen. 
        In unserer Ambulanz für Psychologe Stuttgart können wir Ihnen bei allen 
        psychischen Störungen mit Krankheitswert weiterhelfen:
      </>,
      <>
        <ul className='p-4 list-disc'>
          <li>depressive und manische Störungen</li>
          <li>Trauerbewältigungsstörungen, Anpassungsstörungen</li>
          <li>Angst- und Panikstörungen</li>
          <li>Chronisches Erschöpfungssyndrom</li>
          <li>Anorexie und Bulimie</li>
          <li>Abhängigkeitsstörungen</li>
          <li>Traumastörungen, Traumareaktionen, Posttraumatische Belastungsstörung</li>
          <li>Zwangsstörungen</li>
          <li>Schlafstörungen</li>
          <li>sexuelle Funktionsstörungen</li>
          <li>Persönlichkeitsstörungen und Interaktionsstörungen</li>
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
    title: 'Psychologe Stuttgart: Systemisch-integrative Therapie',
    paragraphs: [
      <>
        Systemische Therapie ist ein ressourcen- und lösungsorientiertes 
        Psychotherapieverfahren, das andere Sichtweisen auf Schwierigkeiten
        und Herausforderungen erlaubt. Systemische Therapeut:innen verfolgen
        dabei das Ziel Erlebens- und Handlungsspielräume von Patient:innen
        zu erweitern und fokussieren dazu neben Nachteilen einer als 
        belastend empfundenen Symptomatik auch positive Aspekte, die sich
        durch eine Störung ergeben können. So kann depressive Verstimmung 
        beispielsweise als ein Versuch sich vor weiterer Überlastung zu 
        schützen, betrachtet werden. Psychische Symptome sind daher nicht
        immer als verrückt, krank oder abweichend einzustufen, sondern 
        können auch als ein Bewältigungs- und Lösungsversuch neu betrachtet
        werden. 
        Im Rahmen des Mehrpersonensetting der systemisch fundierten Ambulanz
        für Psychologe Stuttgart können Angehörige oder andere wichtige 
        Bezugspersonen in die Behandlung miteinbezogen werden, um zu einer 
        positiven Veränderung anzuregen und bedeutungsvolle Unterschiede 
        zu erzielen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Psychologe Stuttgart: Patient:innenaufnahme',
    paragraphs: [
      <>
        Wenn Sie eine ambulante systemtherapeutische Behandlung bei 
        Systemica wünschen, können Sie sowohl{' '}
        <Link href={'/patientinnenportal'}>online</Link> als auch{' '}
        <Link href={'tel:073171886242'}>telefonisch</Link> die
        Patient:innenaufnahme beantragen. Nach einer ausführlichen etwa 
        zweistündigen Eingangsdiagnostik, die von zuhause aus absolviert
        werden kann, würden wir Sie auf unsere Warteliste aufnehmen. 
        Sowie Kapazitäten bei unseren Therapeut:innen frei werden, 
        vermitteln wir Ihnen zeitnah einen Termin. Nach erfolgreicher 
        Terminvereinbarung für die Ambulanz für Psychologe Stuttgart 
        finden Sitzungen im Rahmen der probatorischen Phase statt. 
        Das Ziel dieser Sitzungen ist die Durchführung einer weiteren 
        ausführlichen Diagnostik aufgrund derer die Therapeut:in eine 
        Empfehlung für oder gegen eine Psychotherapie gibt. Im Rahmen 
        der ersten Sitzungen haben Sie und die Therapeut:in zusätzlich 
        die Möglichkeit zu prüfen, ob Sie eine vertrauensvolle Beziehung 
        zueinander aufbauen konnten und sie gemeinsam zusammenarbeiten 
        möchten. 
        Nach beidseitiger Zustimmung und der Entscheidung für eine Therapie
        in der Ambulanz für Psychologe Stuttgart, stellen wir bei Ihrer 
        Krankenversicherung einen Antrag auf Kostenübernahme. Die etwa 
        50-minütigen Sitzungen finden anschließend in ca. einwöchigem
        Abstand statt.
      </>,
    ],
  },
];

export const sectionFooterData = {
  content: (
    <>
      Sie haben Fragen? Nutzen Sie unser{' '}
      <Link href={'ihr-behandlungserfolg-ist-uns-wichtig'}>
        Kontaktformular{' '}
      </Link>
      oder <Link href={'tel:073171886242'}>rufen </Link>Sie uns an.
    </>
  ),
  image: homePhoneImg,
  imageAltText: 'Telefon',
};
