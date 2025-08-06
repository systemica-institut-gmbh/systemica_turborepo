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
  title: 'Psychotherapie Stuttgart',
  text: 'Psychotherapie Stuttgart',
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
    title: 'Ambulanz für Psychotherapie Stuttgart',
    paragraphs: [
      <>
        Sie suchen in Stuttgart eine psychotherapeutische Unterstützung und
        möchten eine Behandlung beginnen? Unsere Ambulanz für Systemische
        Psychotherapie in Stuttgart ist von der Kassenärztlichen Vereinigung
        zugelassen, sodass alle gesetzlichen Krankenkassen die Kosten übernehmen.
        Auch privat versicherte Patient:innen können unser Angebot nutzen –
        die Erstattung hängt hier von Ihrem individuellen Tarif ab. Fragen Sie
        hierzu bitte im Vornherein Ihre Versicherung an. Unser Leistungsspektrum
        umfasst sowohl systemische Einzel- und Gruppenpsychotherapie als auch 
        Beratung und Therapie für Paare und Familien auf Selbstzahlerbasis. 
        Die Behandlung in unserer Psychotherapieambulanz Stuttgart erfolgt durch
        qualifizierte Psycholog:innen, die sich in der fortgeschrittenen 
        Ausbildung zur Psychologischen Psychotherapeut:in befinden. Alle unsere
        Therapeut:innen bringen bereits klinische Erfahrungen aus stationären 
        Einrichtungen mit und werden kontinuierlich von erfahrenen 
        Supervisor:innen und Therapeut:innen begleitet.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Bei welchen Beschwerden in die Ambulanz für Psychotherapie Stuttgart?',
    paragraphs: [
      <>
        Psychische Belastungen können vielfältige Ursachen und Gründe
        haben. In unserer Ambulanz für Psychotherapie Stuttgart unterstützen
        wir Sie bei Vorliegen folgender psychischer Beschwerden:
      </>,
      <>
        <ul className='p-4 list-disc'>
          <li>Depressive Verstimmungen und Depressionen</li>
          <li>Schwierigkeiten in der Trauerbewältigung</li>
          <li>Angststörungen, wiederkehrende Sorgen und Panikattacken</li>
          <li>Erschöpfungssyndrom und Burnout</li>
          <li>Essstörungen, darunter Anorexie oder Bulimie</li>
          <li>Suchterkrankungen und Abhängigkeiten</li>
          <li>Posttraumatische Belastungsstörung (PTBS) und Traumaverarbeitung</li>
          <li>Zwangsstörungen, wie Zwangsgedanken und Zwangshandlungen</li>
          <li>Schlafprobleme und Schlafstörungen</li>
          <li>Sexuelle Funktionsstörungen</li>
          <li>Persönlichkeitsproblematiken und Persönlichkeitsstörungen</li>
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
    title: 'Systemisch fundierte Ambulanz für Psychotherapie Stuttgart',
    paragraphs: [
      <>
        Die systemische Psychotherapie ist ein anerkanntes Psychotherapieverfahren,
        das dabei hilft, neue Perspektiven und Lösungen für Herausforderungen
        und Belastungen zu entwickeln und zu verfolgen. In unserer Ambulanz
        für Psychotherapie Stuttgart setzen wir auf einen ressourcen- und
        lösungsorientierten Ansatz um, der nicht nur Schwierigkeiten und
        Herausforderndes betrachtet, sondern auch die positiven Aspekte einer
        psychischen Symptomatik beleuchtet. Unsere systemischen Therapeut:innen
        unterstützen Sie dabei, Ihre Handlungs- und Erlebensmöglichkeiten für Sie
        nutzstiftend zu erweitern und zu dynamisieren. Psychische Symptome werden 
        nicht nur als belastend, sondern auch als mögliche Bewältigungsstrategien 
        im jeweiligen Kontext der Symptomatik verstanden. In unserer systemisch 
        fundierten Ambulanz für Psychotherapie Stuttgart kann zudem ein 
        Mehrpersonensetting erfolgen – das bedeutet, dass Angehörige oder wichtige 
        Bezugspersonen mit in die Behandlung einbezogen werden können, um förderliche
        Kommunikations- und Interaktionsmuster zu stärken und nachhaltige
        Veränderungen anzustoßen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Wie werde ich in der Ambulanz für Psychotherapie Stuttgart aufgenommen?',
    paragraphs: [
      <>
        Wenn Sie eine ambulante systemische Behandlung in Psychotherapie
        Stuttgart beginnen möchten, können Sie sich sowohl{' '}
        <Link href={'/patientinnenportal'}>online</Link> als auch{' '}
        <Link href={'tel:073171886242'}>telefonisch</Link> als
        Neupatient:in registrieren.
        Der Aufnahmeprozess umfasst eine ausführliche Eingangsdiagnostik, 
        die etwa zwei Stunden dauert, aber bequem und digital von zu Hause 
        aus durchgeführt werden kann. Nach der erfolgreichen Aufnahme setzen 
        wir Sie auf unsere Warteliste und vergeben freie Therapieplätze,
        sobald Kapazitäten verfügbar sind. Anschließend vereinbaren wir mit
        Ihnen einen Termin für die ersten probatorischen Sitzungen, die eine
        weiterführende Diagnostik ermöglichen. Diese dient dazu, gemeinsam
        mit Ihrer Therapeut:in zu entscheiden, ob eine systemische
        Psychotherapie für Sie die richtige Wahl ist. 
        Neben der diagnostischen Abklärung erhalten Sie in den ersten
        Sitzungen die Möglichkeit zu prüfen, ob Sie eine vertrauensvolle
        therapeutische Beziehung aufbauen können und eine Zusammenarbeit mit
        Ihrer Therapeut:in für Sie passend erscheint. Nach der beiderseitigen
        Entscheidung für die Therapie in unserer Psychotherapie-Ambulanz in
        Stuttgart stellen wir einen Antrag auf Kostenübernahme bei Ihrer
        Krankenkasse. 
        Psychotherapeutische Sitzungen dauern in der Regel ca. 50 Minuten 
        und finden meist einmal pro Woche statt.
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
