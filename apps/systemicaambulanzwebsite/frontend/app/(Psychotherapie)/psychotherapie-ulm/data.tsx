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
  title: 'Psychotherapie Ulm',
  text: 'Psychotherapie Ulm',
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
    title: 'Ambulanz für Psychotherapie Ulm',
    paragraphs: [
      <>
        Sie möchten in Ulm eine Psychotherapie beginnen und aufnehmen?
        Unsere Ambulanz für Systemische Psychotherapie in Ulm ist
        durch die kassenärztliche Vereinigung zur Abrechnung mit allen
        gesetzlichen Krankenkassen anerkannt. Privat versicherte
        Patient:innen können unsere Leistungen ebenfalls in Anspruch
        nehmen. Die Kostenübernahme kann dabei je nach gewählten
        Versicherungstarif für Privatversicherte variieren. Unser
        Behandlungsangebot umfasst neben systemischer Einzel- und
        Gruppenpsychotherapie auch Angebote auf Selbstzahlerbasis in
        Form von Beratung und Therapie für Paare und Familien. Die
        Behandlung in unserer Ambulanz für Psychotherapie Ulm erfolgt
        dabei durch Psycholog:innen, die sich abgeschlossenem Studium
        in weit fortgeschrittener Ausbildung zur Psychotherapeut:in
        befinden. Alle unsere Therapeut:innen verfügen bereits über
        Erfahrungen und Kenntnisse im stationären Bereich und werden
        durch erfahrene Therapeut:innen und Supervisor:innen im
        Hintergrund betreut und angeleitet.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Bei welchen Beschwerden in die Ambulanz für Psychotherapie Ulm?',
    paragraphs: [
      <>
        Psychotherapie kann bei allen psychisch motivierten
        Schwierigkeiten, Herausforderungen und Problemen helfen. In
        unserer Ambulanz für Psychotherapie Ulm können wir Ihnen bei
        zahlreichen psychischen Beschwerden weiterhelfen:
      </>,
      <>
        <ul className='p-4 list-disc'>
          <li>Depressionen </li>
          <li>Trauer und verzögerte Trauerbewältigung</li>
          <li>Ängste, Sorgen und wiederkehrende Panikattacken</li>
          <li>Erschöfpungs- oder Burnoutsyndrom</li>
          <li>Anorektisches oder bulimisches Essverhalten</li>
          <li>Sucht- und Abhängigkeitserkrankungen</li>
          <li>Trauma und Traumabewältigung, PTBS</li>
          <li>
            Zwangsstörungen, Zwangsgedanken und Zwangshandlungen
          </li>
          <li>Schlafstörungen und -probleme</li>
          <li>sexuelle Funktionsstörungen</li>
          <li>Persönlichkeitsproblematiken und -störungen</li>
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
    title: 'Systemisch fundierte Ambulanz für Psychotherapie Ulm',
    paragraphs: [
      <>
        Systemische Psychotherapie ist ein ressourcen- und
        lösungsorientiertes psychotherapeutisches Verfahren, das es
        erlaubt andere Sichtweisen auf Schwierigkeiten, Probleme und
        Herausforderungen zu gewinnen. Systemische
        Psychotherapeut:innen verfolgen dabei das Ziel Erlebens- und
        Handlungsspielräume von Klient:innen zu erweitern und zu
        dynamisieren und fokussieren neben Nachteilen einer
        psychischen und belastbaren Symptomatik auch positive Aspekte
        und mögliche Vorteile, die sich durch die Störung ergeben.
        Psychische Symptome können häufig in einem Kontext als
        verrückt, krank und abweichend gelten, in einem anderen jedoch
        als ein funktionaler Bewältigungs- und Lösungsversuch gesehen
        werden. Im Rahmen des Mehrpersonensetting der systemisch
        fundierten Ambulanz für Psychotherapie Ulm können Angehörige
        oder andere Sozialpartner:innen miteinbezogen werden, um
        bisher als negativ empfundene Interaktions- und
        Kommunikationsmuster zwischen Klient:innen und Ihrem Umfeld zu
        einer positiven Veränderung anzuregen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Wie werde ich in der Ambulanz für Psychotherapie Ulm aufgenommen?',
    paragraphs: [
      <>
        Falls Sie eine ambulante systemische Behandlung bei Systemica
        aufnehmen möchten, können Sie sowohl{' '}
        <Link href={'/patientinnenportal'}>online</Link> als auch{' '}
        <Link href={'tel:073171886242'}>telefonisch</Link> die
        Aufnahme als Neupatient:in beantragen. Nach einer
        ausführlichen Eingangsdiagnostik, die etwa 2h dauert, aber
        bequem und digital von Zuhause absolviert werden kann, würden
        wir Sie auf die Warteliste aufnehmen. Sowie Kapazitäten frei
        werden, vermitteln wir Ihnen zeitnah einen Termin bei unseren
        Therapeut:innen. Nach erfolgreicher Terminvereinbarung für die
        Ambulanz für Psychotherapie Ulm finden erste probatorische
        Sitzungen statt. Das Ziel dieser Sitzungen ist die
        Durchführung einer weiterführenden Diagnostik aufgrund derer
        die Therapeut:in eine Empfehlung für oder gegen eine
        Psychotherapie gibt. Im Rahmen der ersten Sitzungen haben Sie
        auch die Möglichkeit zu prüfen, ob Sie eine vertrauensvolle
        Beziehung zu Ihrer Therapeut:in aufbauen konnten und Sie beide
        sich eine Zusammenarbeit vorstellen können. Nach beidseitiger
        Zustimmung und der Entscheidung für eine Therapie in der
        Ambulanz für Psychotherapie Ulm, stellen wir bei Ihrer
        Krankenkasse einen Antrag auf Kostenübernahme.
        Psychotherapeutische Sitzungen dauern dabei in der Regel ca.
        50 Minuten und finden ca. einmal pro Woche statt.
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
