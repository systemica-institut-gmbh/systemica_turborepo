import Link from 'next/link';

import {
  SectionCardType,
  SectionInfoType,
  SectionParagraphType,
} from '@/interfaces';

export const gridSectionsData: (
  | SectionParagraphType
  | SectionCardType
  | SectionInfoType
)[] = [
  {
    type: 'paragraph',
    title: 'Allgemeine Behandlungsbedingungen',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Diese Allgemeinen Behandlungsbedingungen („ABB“) gelten für
        die gesamte Dauer einer ambulanten Therapie/ Beratung
        („Behandlung“) zwischen der Systemica Institut GmbH
        („Systemica“, „wir“, „uns“) und unseren Patient:innen/
        Klient:innen („Sie“, „Ihnen“). Sie gelten für bestehende, als
        auch für künftige Behandlungen gleichermaßen, stets vorrangig
        vor abweichenden Bestimmungen.
      </>,
      <>
        Soweit möglich verwenden wir eine geschlechterneutrale
        Sprache. Falls dies nicht möglich ist oder sinnvoll erscheint,
        verwenden wir die weibliche und männliche Form. Es ist unser
        Anliegen, dass alle Texte verständlich und flüssig lesbar
        sind, daher bleibt eine geschlechterneutrale Sprache ein
        wachsender Prozess.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Zustandekommen eines Behandlungsvertrags',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Ein Vertrag zwischen Ihnen und uns kommt konkludent,
        beispielsweise durch eine Terminvereinbarung oder die Abgabe
        der Krankenversicherungskarte zu Stande. In jedem Fall jedoch
        immer dann, wenn Sie die Allgemeinen Behandlungsbedingungen in
        unserem Portal unter{' '}
        <Link href={'/patientinnenportal'} className='font-[500]'>
          https://www.systemica-ambulanz.de/patientinnenportal
        </Link>{' '}
        akzeptieren.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Behandlungskosten',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>Die Kosten einer Behandlung werden wie folgt abgerechnet:</>,
      <>
        <ul className='list-none pl-5 flex flex-col gap-4'>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(1)</span>
            <span>
              Für Pflichtversicherte/ freiwillig Versicherte in der
              gesetzlichen Krankenversicherung findet, falls nicht
              anderweitig gewünscht, eine Behandlung zu Lasten Ihrer
              Krankenkasse als Sachleistung statt. Die Abrechnung
              erfolgt entweder durch die Kassenärztliche Vereinigung
              oder durch Direktabrechnung mit den Krankenkassen.
            </span>
          </li>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(2)</span>
            <span>
              Für Privatkrankenversicherte erfolgt die
              Rechnungsstellung direkt an Sie. In diesem Fall rechnen
              Sie mit Ihrer Krankenkasse ab. Die Kosten der
              Psychotherapie durch Systemica werden gemäß GOP
              abgerechnet.
            </span>
          </li>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(3)</span>
            <span>
              Für sonstige Versicherungsverhältnis (beispielsweise im
              Rahmen einer Heilfürsorge) erfolgt die Abrechnung an die
              separaten Kostenträger.
            </span>
          </li>
        </ul>
      </>,
      <>
        Für die Kosten von Beratungs- und Therapieleistungen auf
        Selbstzahlerbasis (beispielsweise Paar- und Familientherapie)
        erfolgt die Rechnungsstellung direkt an Sie. Die Kosten werden
        entsprechend unserer Vergütungsvereinbarung abgerechnet.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Kündigung des Behandlungsvertrags',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Laufende Behandlungsverträge können jederzeit beendet werden.
        Insbesondere die Verpflichtung zur Zahlung ausstehender
        Gebühren entfällt hierdurch nicht (bspw. für den
        Anamnesefragebogen über Psyscreen®, offene Behandlungskosten
        und das Ausfallhonorar).
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Ausfallhonorar',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Für Terminversäumnisse und kurzfristige Absagen weniger als 48
        Stunden vor dem vereinbarten Termin stellen wir ein
        Ausfallhonorar in Höhe von 85,00 € für Therapie- und 65,00 €
        für Probatoriksitzungen zzgl. MwSt. (maximal jedoch 80% des
        entgangenen Honorars zzgl. MwSt.) in Rechnung. Das
        Ausfallhonorar wird nicht durch Ihre Krankenversicherung
        erstattet.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Schweigepflicht der Behandler:in/ Verschwiegenheit von Patient:in/Klient:in und Angehörigen',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        <ul className='list-none pl-5 flex flex-col gap-4'>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(1)</span>
            <span>
              Die Behandler:in unterliegt der Schweigepflicht und wird
              nur dann gegenüber Dritten Auskunft erteilen, wenn die
              Sie dies wünschen und die Behandler:in schriftlich von
              ihrer Schweigepflicht entbinden.
            </span>
          </li>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(2)</span>
            <span>
              Sie und ihre Angehörigen verpflichten sich ihrerseits
              zur Verschwiegenheit über patientenbezogene/
              klientenbezogene Informationen, von denen sie zufällig
              Kenntnis erhalten.
            </span>
          </li>
        </ul>
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Datenschutz und elektronische Datenverarbeitung',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Der Schutz Ihrer Daten ist uns wichtig. Alle Einzelheiten zum
        Datenschutz können Sie unserer Datenschutzinformation in
        Verbindung mit unseren Datenschutzerklärungen, beispielsweise
        unter{' '}
        <Link href={'/datenschutz'} className='font-[500]'>
          https://www.systemica-ambulanz.de/datenschutz
        </Link>{' '}
        entnehmen.
      </>,
      <>
        Um die Prozesse effizient zu gestalten, verarbeiten wir Ihre
        personengebundenen Daten entsprechend unserer
        Datenschutzinformation und Datenschutzbestimmungen
        beispielsweise
      </>,
      <>
        <ul className='list-none pl-5 flex flex-col gap-4'>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(1)</span>
            <span>
              im Rahmen unserer Abrechnung, insbesondere in unserem
              Praxisverwaltungssystem;
            </span>
          </li>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(2)</span>
            <span>
              im Rahmen unseres Portals unter{' '}
              <Link
                href={'/patientinnenportal'}
                className='font-[500]'
              >
                https://www.systemica-ambulanz.de/patientinnenportal
              </Link>
              , insbesondere zur Aufnahme einer Behandlung sowie zur
              regelmäßigen Fragebogentestung mit unserer Plattform
              Psyscreen®;
            </span>
          </li>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(3)</span>
            <span>
              sowie in unserer internen Dokumentationsplattform
              SysApp.
            </span>
          </li>
          <li className='flex gap-2'>
            <span className='whitespace-nowrap'>(4)</span>
            <span>
              Weiter können Ihre Daten zu Abrechnungszwecken
              Abrechnungsdienstleistern zur Verfügung gestellt werden.
            </span>
          </li>
        </ul>
      </>,
      <>
        Ihre Einwilligungen zur Datenverarbeitung können Sie jederzeit
        (elektronisch) widerrufen, ohne dass die Rechtmäßigkeit der
        aufgrund der Einwilligung bis zum Widerruf erfolgten
        Verarbeitung berührt wird.
      </>,
      <>
        Ihre Einwilligung zur Datenverarbeitung im Rahmen der
        Fragebogentestung/ Psyscreen® und Diagnostischen Daten, im
        Rahmen des Ausfallhonorars sowie im Rahmen der Lehrambulanz
        und Supervision sind Voraussetzung für Ihre Behandlung. Alle
        Informationen dazu finden Sie in unserer
        Datenschutzinformation.
      </>,
      <>
        Die Datenschutzinformation sowie Ihre jeweiligen
        Einwilligungen zur Datenverarbeitung werden essentieller
        Bestandteil des Behandlungsvertrages.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Forschungsklausel',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Systemica unterstützt die wissenschaftliche
        Psychotherapieforschung. Dies kann sowohl eigene
        Forschungsprojekte als auch die Kooperation mit anderen
        Forschungseinrichtungen umfassen. Hierbei werden die
        Bestimmungen der Datenschutzgrundverordnung, insbesondere
        Artikel 89 Absatz 1 DSGVO berücksichtigt.
      </>,
      <>
        Die weitergegebenen Daten umfassen keine
        personenidentifizierenden Angaben, sondern lediglich naive und
        sinnlose Zahlenreihen (bspw. Alter = 33, Geschlecht =
        männlich, DRAS1 = 3, DRAS2 = 4, …) sowie zugehörige Diagnosen
        (bspw. F33.1), die im Rahmen der Behandlung durch die
        Therapeut:in festgelegt wurden. Ziel ist insbesondere die
        wissenschaftliche Weiterentwicklung, der von uns im Rahmen der
        Behandlung genutzten Fragebögen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title:
      'Sonderregelungen bei der Behandlung von Kindern und Jugendlichen',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Bei Minderjährigen muss regelhaft das Einverständnis beider
        Elternteile vorliegen. Mit Ihrem Einverständnis zum Beginn der
        Behandlung als Sorgeberechtigte akzeptieren Sie diese
        Allgemeinen Behandlungsbedingungen. Es ist grundsätzlich
        Aufgabe der Sorgeberechtigten, die Pflichten der Patient:in/
        Klient:in aus dem Behandlungsvertrag zu erfüllen und dessen
        Rechte, insbesondere nach dem Patientenrechtegesetz (§630a bis
        §630h BGB) wahrzunehmen.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Vertragsbestandteile und Schriftformerfordernis',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Die Anlagen Allgemeine Informationen zur Behandlung, Addendum
        GKV und die Vergütungsvereinbarung sind fester
        Vertragsbestandteil dieser Allgemeinen Behandlungsbedingungen.
        Nebenabreden und Änderungen eines Vertrags bedürfen zu ihrer
        Wirksamkeit der Schriftform. Auf dieses Erfordernis kann nur
        schriftlich verzichtet werden.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Salvatorische Klausel',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Sollten einzelne oder mehrere Bestimmungen dieser Allgemeinen
        Behandlungsbedingungen unwirksam sein oder in Zukunft
        unwirksam werden, so bleibt die Wirksamkeit der übrigen
        Bestimmungen davon unberührt. Beide Parteien verpflichten sich
        für diesen Fall, die unwirksamen Regelungen oder
        Regelungslücken durch zulässige Regelungen zu ersetzen, welche
        im Sinne und Zweck dem wirtschaftlichen Interesse beider
        Vertragsteile möglichst am nächsten kommt.
      </>,
    ],
  },
  {
    type: 'paragraph',
    title: 'Geltung dieser Allgemeinen Behandlungsbedingungen',
    size: 'text-lg md:text-[1.3rem]',
    paragraphs: [
      <>
        Die Parteien sind sich darüber einig, dass für alle
        Behandlungen, jeweils die Regelungen in den vorstehenden
        Allgemeinen Behandlungsbedingungen gelten sollen.
      </>,
      <>Systemica Institut GmbH</>,
      <>Stand Mai 2023</>,
    ],
  },
];
