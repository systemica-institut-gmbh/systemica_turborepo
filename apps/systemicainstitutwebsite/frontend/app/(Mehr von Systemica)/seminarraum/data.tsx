import seminarAreaImg from '@/public/images/photos/seminar-area.png';
import seminarCircularImg from '@/public/images/photos/seminar-circular.png';
import seminarUshapeImg from '@/public/images/photos/seminar-ushape.png';
import seminarParliamentImg from '@/public/images/photos/seminar-parliament.png';

export const seminarDetails = [
  {
    title: 'Unser Seminarraum Ulm',
    description: (
      <>
        Im schönen Stadtteil Söflingen in Ulm bieten wir Ihnen, nur
        unweit des Flusses Blau, den außergewöhnlichen Seminarraum Ulm
        für Ihre Seminare, Workshops oder kleine Tagungen. Die
        Raumfläche bietet ca. 95 qm und teilt sich auf einen großen
        weitläufigen Lehrraum mit ca. 65 qm, sowie einen Nebenraum mit
        hochwertig ausgestatteter Küche sowie verschiedenen
        Sitzgelegenheiten zum Entspannen und Verweilen auf. Im
        Lehrraum steht Ihnen die Tagungstechnik, in Form von einem
        Beamer und einem Flipchart zur Verfügung.
      </>
    ),
  },
  {
    title: 'Immer inklusive',
    description: (
      <>
        <ul className='px-4 list-disc'>
          <li>
            Hochkontrastleinwand mit 1.65m in der Diagonale mit
            festinstalliertem Ultranahdistanzbeamer
          </li>
          <li>Magnetische Flipchart, inklusive Moderatorenkoffer</li>
          <li>
            Flexible Bestuhlung sowie höhenverstellbares
            Referentenpult
          </li>
          <li>High-Speed-WLAN für alle Teilnehmer:innen</li>
        </ul>
      </>
    ),
  },
];

export const tableData = {
  headers: ['Personen', 'bis 5 Std.', '5-10 Std.'],
  rows: [
    ['bis 8', '100 €', '200 €'],
    ['8-20', '250 €', '200 €'],
  ],
};

export const checkedText = [
  'Kostenfreie Versorgung mit Heißgetränken (Tee oder Kaffee) sowie Wasser',
  'Drahtlose Verbindung zum Beamer via Miracast, alternativ kabelgebunden über HDMI oder USB-C',
  'Modernste Tagungstechnik, inklusive weiteren Arbeitsmitteln, wie Flipchart, Moderatorenkoffer',
  'Bequeme Stühle für den Außenbereich bei sonnigem Wetter',
  'Komfortable Sitzkissen für die Pausen oder alternative Sitzformen während des Seminars',
  'Ausgezeichnete Anbindung an den öffentlichen Personennahverkehr',
];

export const conferenceRoopPros = [
  {
    text: 'Großraum',
    image: seminarAreaImg,
  },
  {
    text: 'Stuhlkreis (bis zu 24)',
    image: seminarCircularImg,
  },
  {
    text: 'U-Form',
    image: seminarUshapeImg,
  },
  {
    text: 'Parlament (bis zu 16)',
    image: seminarParliamentImg,
  },
];
