import Link from 'next/link';

import {
  SectionParagraphType,
  SectionCardType,
  SectionInfoType,
  HomeSectionType,
} from '@/interfaces';

import patientPortalImg from '@/public/images/photos/patient-portal.png';
import phoneIcon from '@/public/images/icons/phone-blue.svg';
import radioTerminalIcon from '@/public/images/icons/radio-terminal.svg';
import aboutIcon from '@/public/images/icons/about-blue.svg';
import firstAidIcon from '@/public/images/icons/first-aid.svg';
import doubleChairImg from '@/public/images/photos/double-chair.png';

export const heroSection: HomeSectionType = {
  title: 'Psychotherapie für Erwachsene',
  text: 'Ambulante psychotherapeutische Behandlung von Erwachsenen mit Systemischer Therapie.',
  links: [],
  image: doubleChairImg,
  bgColor: 'bg-[#F8F9Fa]',
};

export const accordionData = [
  {
    title:
      'Benötige ich eine Überweisung von einer ärztlichen Kolleg:in?',
    content:
      'Nein. Sie benötigen keine Überweisung von einem Arzt oder einer Ärztin, um eine ambulante Psychotherapie beginnen zu können. Dies gilt für alle psychotherapeutischen Verfahren.',
  },
  {
    title:
      'Wozu dient die testdiagnostische Befragung zu Beginn und im Verlauf der psychotherapeutischen Behandlung?',
    content:
      'Die testdiagnostische Befragung ist ein wichtiger Bestandteil der Psychotherapie. Zu Beginn dient sie der Einschätzung Ihrer Problembereiche und Ressourcen und der Vorbereitung der Therapiesitzungen. Im weiteren Verlauf dient die Befragung der weiteren Behandlungsplanung sowie der Evaluation Ihrer therapeutischen Fortschritte.',
  },
  {
    title: 'Wie wird die Qualität Ihrer Behandlung sichergestellt?',
    content:
      'Neben der kontinuierlich durchgeführten standardisierten Testdiagnostik werden unsere Therapeut:innen regelmäßig supervidiert und durch erfahrene Kolleg:innen beaufsichtigt. Zusätzlich haben wir ein Feedback-System implementiert, mit dem Sie während Ihrer Behandlung anonym Erfahrungen und Bedenken mit uns teilen können.',
  },
  {
    title:
      'Übernehmen die Krankenkassen die Kosten einer notwendigen psychotherapeutischen Heilbehandlung?',
    content:
      'Ja. In Deutschland übernehmen die gesetzlichen und privaten Krankenkassen die Kosten für notwendige psychotherapeutische Heilbehandlungen.',
  },
  {
    title: 'Was ist eine psychotherapeutische Behandlung?',
    content:
      'Psychotherapie ist eine besondere Form einer Arbeitsbeziehung, die mithilfe von psychologischen und psychotherapeutischen Verfahren psychische Symptome behandelt. Der Fokus liegt auf dem therapeutischen Gespräch, das Alternativen und neue Möglichkeitsräume schaffen soll.',
  },
];

export const gridSectionsData: (
  | SectionParagraphType
  | SectionCardType
  | SectionInfoType
)[] = [
  {
    type: 'paragraph',
    title: 'Psychotherapie für Erwachsene',
    paragraphs: [
      <>
        Psychotherapie ist eine besondere Form einer
        zwischenmenschlichen Arbeitsbeziehung, die der Behandlung
        psychischer Probleme, Herausforderungen und Schwierigkeiten
        mithilfe therapeutischer Gespräche dient. Als systemische
        Therapeut:innen arbeiten wir ressourcen- und lösungsorientiert
        und versuchen mit Ihnen bisher schwieriges Erleben zu
        verändern, neue Perspektiven zu gewinnen und konstruktive
        Handlungsansätze zu verfolgen. Wir orientieren uns dabei
        vornehmlich an Ihren Anliegen, Aufträgen und Zielen und widmen
        Ihnen hierzu viel Zeit.
      </>,
      <>
        Üblich ist dabei, dass eine Psychotherapie für Erwachsene
        zunächst im Einzelsetting startet und im weiteren Verlauf
        eventuell durch das Gruppensetting ergänzt wird. In der Regel
        finden die therapeutischen Sitzungen in Präsenz statt, können
        jedoch nach einer ersten diagnostischen Phase auch durch
        digitale Sitzungen ergänzt werden. Zusätzlich wird im Rahmen
        von systemischen Therapien häufig mit dem Mehrpersonensetting
        gearbeitet. Das heißt, dass gegebenenfalls, und nach
        Rücksprache der Therapeut:in mit Ihnen, auch wichtige
        Bezugspersonen in die therapeutische Behandlung miteinbezogen
        werden können.
      </>,
      <>
        Im Regelfall dauert eine psychotherapeutische Sitzung ca.
        50min. Es können jedoch auch Doppelsitzungen gemacht werden.
        Unser <Link href='/psychotherapie-team'>Behandlungsteam</Link> unterliegt
        selbstverständlich der therapeutischen Schweigepflicht.
      </>,
      <>
        Die gesetzlichen und privaten Krankenkassen übernehmen in der
        Regel die{' '}
        <Link href='/kosten-einer-psychotherapie'>Kosten</Link> einer
        notwendigen psychotherapeutischen Behandlung bei Vorliegen
        einer psychischen Störung mit Krankheitswert.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Behandlungsschwerpunkte im Rahmen einer Psychotherapie für Erwachsene',
    paragraphs: [
      <>
        Durch unseren Behandlungsansatz können wir in unseren
        Ambulanzen, unter anderem die folgenden verschiedenen
        psychischen herausfordernden Erlebens- und Verhaltensbereiche
        bzw. Probleme behandeln:
      </>,
      <>
        <ul className='p-4 list-disc'>
          <li>Depressives Erleben und Verhalten, Depressionen</li>
          <li>
            Erschöpfungssyndrom, Anpassungsschwierigkeiten,
            Belastungsreaktionen, Burnout-Symptomatik
          </li>
          <li>Ängstliches Erleben und Verhalten, Panik, Sorgen</li>
          <li>Manisches oder bipolares Erleben und Verhalten</li>
          <li>Anorektisches und bulimisches Erleben und Verhalten</li>
          <li>Zwanghaftes Erleben und Verhalten</li>
          <li>
            Somatoformes Erleben und Verhalten, Schmerzstörungen
          </li>
          <li>
            Traumatabewältigung, Posttraumatische Belastungsstörungen
          </li>
          <li>
            Suchtbezogenes Erleben und Verhalten, sofern Abstinenz
            angestrebt wird
          </li>
          <li>
            Schlafbezogenes problematisches Erleben und Verhalten
          </li>
          <li>Sexuelle Funktionsstörungen</li>
          <li>
            Interaktionelle Probleme und schwierige Erlebens- und
            Verhaltensmuster, Persönlichkeitsstörungen
          </li>
        </ul>
      </>,
      <>
        Aufgrund dessen, dass wir eine Aus- und Weiterbildungsambulanz
        sind, empfehlen wir Ihnen für stark ausgeprägtes
        psychotisches, suizidales oder dissoziatives Erleben und
        Verhalten spezifischere Fachambulanzen im Rahmen einer
        Psychotherapie für Erwachsene.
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
    type: 'paragraph',
    title: 'Ablauf einer Psychotherapie für Erwachsene',
    paragraphs: [
      <>
        Zu Beginn einer Psychotherapie für Erwachsene gibt es die
        sogenannte probatorische Phase, diese setzt sich aus der
        psychotherapeutische Sprechstunde und den sich häufig
        anschließenden probatorischen Sitzungen zusammen. In diesen
        ersten fünf bis sieben Sitzungen führt die Therapeut:in mit
        Ihnen eine ausführliche Diagnostik und Anamnese durch und
        kommt zu einer generellen Empfehlung, ob eine
        psychotherapeutische Behandlung Ihnen weiterhelfen kann.
        Zusätzlich prüfen Sie und Ihre Therapeut:in, ob eine
        vertrauensvolle Beziehung besteht und sie zusammen den
        psychischen Problemen und Herausforderungen arbeiten möchten.
        Nach beidseitiger Zustimmung und der Entscheidung von Ihnen
        für eine Psychotherapie wird die Therapeut:in für sie bei
        Ihrer Krankenkasse einen Antrag auf Kostenübernahme stellen.
        Die Dauer einer Psychotherapie ist dabei sehr individuell und
        unterschiedlich. Ihre Therapeut:in wird Ihnen jedoch nach der
        probatorischen Phase eine Einschätzung dazu geben. Die von den
        Krankenkassen genehmigten Kurz- oder Langzeittherapien
        umfassen nach der probatorischen Phase in der Regel zwischen
        weiteren 12 und 48 Sitzungen.
      </>,
    ],
  },
  {
    type: 'info',
    icon: firstAidIcon,
    iconAlt: 'first aid icon',
    title: 'Akute Notfälle und Krisen ',
    text: 'In akuten psychischen Notfällen oder Krisen wenden Sie sich bitte an die Krisendienste oder die Telefonseelsorge unter der 0800 111 0 111 oder der -222. Zusätzlich können Sie über die 112 unmittelbar Hilfe erhalten.',
    color: 'text-[#f25d75]',
    titleColor: 'text-[#ef3a57]',
    bg: 'bg-[#fdebee]',
    border: 'border-[#edc6cd]',
  },
  {
    type: 'paragraph',
    title: 'Patient:innenaufnahme und Terminvereinbarung',
    paragraphs: [
      <>
        Falls Sie sich für eine ambulante systemisch fundierte
        psychotherapeutische Behandlung bei Systemica interessieren,
        möchten wir Sie bitten{' '}
        <Link href='/patientinnenportal'>digital</Link> oder{' '}
        <Link href='tel:073171886242'>telefonisch</Link> die Aufnahme
        als Neupatient:in zu beantragen. In unserem
        Patient:innenportal haben Sie die Möglichkeit Ihre
        Kontaktdaten sowie Wünsche für eine mögliche Behandlung
        anzugeben. Zustätzlich bitten wir Sie psychodiagnostische
        Fragen zu beantworten, die der Vorbereitung der Therapie
        dienen. Sie können die Fragen dabei jederzeit unterbrechen und
        später fortfahren. Insgesamt wird die Bearbeitung der
        testdiagnostischen Fragen etwa 2h dauern.
      </>,
      <>
        Sowie wir Kapazitäten frei haben, vermitteln wir Ihnen zeitnah
        einen Termin bei unseren Therapeut:innen. Andernfalls würden
        wir Sie auf eine Warteliste aufnehmen. Sie werden dann zu
        einem späteren Zeitpunkt von unserem{' '}
        <Link href='/psychotherapie-team'>Behandlungsteam</Link> kontaktiert, um
        einen Termin für das erste Kennenlernen zu vereinbaren.
      </>,
    ],
  },
];
