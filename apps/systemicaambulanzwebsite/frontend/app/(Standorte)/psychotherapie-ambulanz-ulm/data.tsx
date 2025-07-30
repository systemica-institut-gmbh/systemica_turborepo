import Link from 'next/link';

import { HomeSectionType } from '@/interfaces';

export const heroSection: HomeSectionType = {
  title: 'Psychotherapieambulanz Ulm',
  text: 'Unsere Psychotherapieambulanz in Ulm bietet Ihnen Systemische Therapie im Einzel- und Gruppenformat anerkannt durch alle gesetzlichen und privaten Krankenkassen. Zusätzlich können Paare und Familien eine Beratung oder Therapie auf Selbstzahlerbasis anfragen.',
  links: [],
  bgColor: 'bg-[#F8F9Fa]',
};

export const workingHours = [
  {
    day: 'Montag',
    hours: '07:00 - 20:00 Uhr',
  },
  {
    day: 'Dienstag',
    hours: '07:00 - 20:00 Uhr',
  },
  {
    day: 'Mittwoch',
    hours: '07:00 - 20:00 Uhr',
  },
  {
    day: 'Donnerstag',
    hours: '07:00 - 20:00 Uhr',
  },
  {
    day: 'Freitag',
    hours: '07:00 - 20:00 Uhr',
  },
  {
    day: 'Samstag',
    hours: 'nach Absprache',
  },
  {
    day: 'Sonntag',
    hours: 'nach Absprache',
  },
];