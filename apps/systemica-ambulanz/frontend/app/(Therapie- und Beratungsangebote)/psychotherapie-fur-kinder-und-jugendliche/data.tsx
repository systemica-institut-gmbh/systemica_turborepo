import {
  SectionParagraphType,
  SectionCardType,
  SectionInfoType,
  HomeSectionType,
} from '@/interfaces';

import handPuppetsImg from '@/public/images/photos/hand-puppets.png';
import patientPortalImg from '@/public/images/photos/patient-portal.png';
import phoneIcon from '@/public/images/icons/phone-blue.svg';
import radioTerminalIcon from '@/public/images/icons/radio-terminal.svg';
import aboutIcon from '@/public/images/icons/about-blue.svg';
import firstAidIcon from '@/public/images/icons/first-aid.svg';

export const heroSection: HomeSectionType = {
  title: 'Psychotherapie für Kinder und Jugendliche',
  text: 'Ambulante psychotherapeutische Behandlung von Kindern und Jugendlichen mit Systemischer Therapie.',
  links: [],
  image: handPuppetsImg,
  bgColor: 'bg-[#F8F9Fa]',
};

export const gridSectionsData: (
  | SectionParagraphType
  | SectionCardType
  | SectionInfoType
)[] = [
  {
    type: 'paragraph',
    title: 'Psychotherapie für Kinder und Jugendliche',
    paragraphs: [
      <>
        Bevor ein Verfahren in Deutschland gesetzlich
        Bevor ein Verfahren in Deutschland gesetzlich
        krankenversicherten Patient:innen zur Verfügung steht, muss
        es zwei Hürden überwinden. Die erste Hürde ist die
        wissenschaftliche Anerkennung, also der Nachweis, dass das
        Verfahren in wissenschaftlichen Studien seine Wirksamkeit über
        verschiedene Störungsbereiche belegen kann. Diesen Nachweis hat
        die Systemische Therapie bereits 2008 erbracht und wurde daher
        wissenschaftlich anerkannt. Die zweite Hürde ist die sozialrechtliche
        Anerkennung durch den Gemeinsamen Bundesausschuss (G-BA), der durch
        die Bundespsychotherapeutenkammer und die Bundesärztekammer
        gebildet wird.
      </>,
      <>
        Mittlerweile wurde die sozialrechtliche Anerkennung auch für den
        Bereich Kinder und Jugendliche erteilt. Wir befinden uns aktuell
        im Bewilligungsprozess und freuen uns, im Verlauf von 2025 weitere
        Informationen bereitstellen zu können.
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
    title: 'Akute Notfälle',
    text: 'In akuten psychischen Notfällen oder Krisen wenden Sie sich bitte an die Krisendienste oder die Telefonseelsorge unter der 0800 111 0 111 oder der -222. Zusätzlich können Sie über die 112 unmittelbar Hilfe erhalten. ',
    color: 'text-[#f25d75]',
    titleColor: 'text-[#ef3a57]',
    bg: 'bg-[#fdebee]',
    border: 'border-[#edc6cd]',
  },
];
