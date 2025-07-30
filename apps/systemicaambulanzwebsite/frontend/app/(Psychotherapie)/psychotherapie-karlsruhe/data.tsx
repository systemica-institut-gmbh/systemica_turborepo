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
  title: 'Psychotherapie Karlsruhe',
  text: 'Psychotherapie Karlsruhe',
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
    title: 'Ambulanz für Psychotherapie Karlsruhe',
    paragraphs: [
      <>
        Sie möchten in Karlsruhe eine Psychotherapie beginnen und
        aufnehmen? Unsere systemisch fundierte Institutsambulanz in
        Karlsruhe ist durch die kassenärztliche Vereinigung gemäß SGB
        V § 117 zur Abrechnung mit allen gesetzlichen Krankenkassen
        ermächtigt. Privat versicherte Patient:innen können unsere
        Leistungen ebenfalls in Anspruch nehmen. Die Kostenübernahme
        sollte jedoch im Vornherein mit der gewählten Versicherung
        geprüft werden. Unser Behandlungsangebot umfasst neben
        systemisch fundierten Einzel- und Gruppenpsychotherapien auch
        Angebote auf Selbstzahlerbasis in Form von Beratung und
        Therapie für Paare und Familien. Die Behandlung in unserer
        Ambulanz für Psychotherapie Karlsruhe erfolgt dabei durch
        Psycholog:innen, die sich nach Ihrem abgeschlossenem Studium
        dazu entschlossen haben eine weitere postgraduale Ausbildung
        zur Psychotherapeut:in zu absolvieren. Alle unsere
        Therapeut:innen verfügen daher über therapeutische
        Berufserfahrung im ambulanten und stationären Bereich und
        werden durch erfahrene Therapeut:innen und Supervisor:innen im
        Hintergrund betreut.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Bei welchen Beschwerden in die Ambulanz für Psychotherapie Karlsruhe?',
    paragraphs: [
      <>
        Psychotherapie kann bei allen psychisch motivierten
        Schwierigkeiten, Herausforderungen und Problemen helfen. In
        unserer Ambulanz für Psychotherapie Karlsruhe können wir Ihnen
        daher bei den folgenden Beschwerden, Symptomen und
        Störungsbildern weiterhelfen:
      </>,
      <>
        <ul className='p-4 list-disc'>
          <li>depressive und gedrückte Stimmung</li>
          <li>Umgang mit Trauer und Trauerbewältigung</li>
          <li>
            schwer bewältigbare Ängste, Panikattacken oder
            wiederkehrende Sorgen
          </li>
          <li>Gefühle von Erschöpfung und Burnout</li>
          <li>bulimisches oder anorektisches Essverhalten</li>
          <li>
            abhängiges Erleben und Verhalten, einschließlich
            Suchtbewältigung
          </li>
          <li>
            Umgang und Integration erlebter Traumata in Gegenwart und
            Vergangenheit
          </li>
          <li>Zwangserleben, in Form von Gedanken und Verhalten</li>
          <li>schlafassoziierte Probleme und Schwierigkeiten</li>
          <li>sexuelle Probleme, Appetenzschwierigkeiten</li>
          <li>
            wiederkehrende Probleme mit dem sozialen Umfeld,
            Interaktionsschwierigkeiten
          </li>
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
    title:
      'Systemisch fundierte Ambulanz für Psychotherapie Karlsruhe',
    paragraphs: [
      <>
        Systemische Psychotherapie ist ein ressourcen- und
        lösungsorientiertes psychotherapeutisches Verfahren, das es
        erlaubt andere Sichtweisen auf Schwierigkeiten, Probleme und
        Herausforderungen zu gewinnen. Systemische
        Psychotherapeut:innen verfolgen dabei das Ziel Erlebens- und
        Handlungsspielräume von Patient:innen zu erweitern und zu
        flexibilisieren und fokussieren neben Nachteilen einer
        problematisch empfundenen psychischen Symptomatik auch
        positive Aspekte und mögliche Vorteile, die sich dadurch
        ergeben. So können psychische Symptome in einem Kontext als
        verrückt, krank und abweichend gelten, in einem anderen jedoch
        als ein funktionaler Bewältigungs- und Lösungsversuch
        neuinterpretiert werden. Im Rahmen des Mehrpersonensetting der
        systemisch fundierten Ambulanz für Psychotherapie Karlsruhe
        können bedeutungsvolle andere in die Therapie miteinbezogen
        werden, um bisher als negativ empfundene wiederkehrende und
        sich selbst stabilisierende Interaktions- und
        Kommunikationsmuster zwischen Patient:in und Umfeld zu einer
        positiven Veränderung anzuregen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Wie werde ich in der Ambulanz für Psychotherapie Karlsruhe aufgenommen?',
    paragraphs: [
      <>
        Falls Sie eine ambulante systemische Behandlung bei Systemica
        aufnehmen möchten, können Sie sowohl{' '}
        <Link href={'/patientinnenportal'}>online</Link> als auch{' '}
        <Link href={'tel:073171886242'}>telefonisch</Link> die
        Aufnahme als Neupatient:in beantragen. Nach einer
        ausführlichen Testung, die etwa 2h dauert, aber bequem am PC
        oder Smartphone von Zuhause absolviert werden kann, würden wir
        Sie auf die Warteliste aufnehmen. Sowie Kapazitäten frei
        werden, vermitteln wir Ihnen zeitnah einen Termin bei einer
        unserer Therapeut:innen. Nach erfolgreicher Terminvereinbarung
        für die Ambulanz für Psychotherapie Karlsruhe finden
        sogenannte probatorische Sitzungen statt. Das Ziel dieser
        Sitzungen ist die Durchführung einer diagnostisch fundierten
        Anamnese aufgrund derer die Therapeut:in eine Empfehlung für
        oder gegen eine Psychotherapie gibt. Im Rahmen der ersten
        Sitzungen haben Sie auch die Möglichkeit zu prüfen, ob Sie
        eine vertrauensvolle Beziehung zu Ihrer Therapeut:in aufbauen
        konnten und Sie sich vorstellen können mit Ihrer Therapeut:in
        an Ihrer Problematik zu arbeiten. Nach beidseitiger Zustimmung
        und der Entscheidung eine Therapie in der Ambulanz für
        Psychotherapie Karlsruhe, wird die Therapeut:in gemeinsam mit
        Ihnen bei Ihrer Krankenkasse einen Antrag auf Kostenübernahme
        stellen. Psychotherapeutische Sitzungen dauern dabei in der
        Regel ca. 50 Minuten und finden mit ca. einwöchigem Abstand
        statt.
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
