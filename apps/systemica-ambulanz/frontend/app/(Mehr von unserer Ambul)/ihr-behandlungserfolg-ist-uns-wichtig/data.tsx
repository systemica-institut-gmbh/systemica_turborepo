import {
  FormInputGroupType,
  HomeSectionType,
  QuestionnaireQuestionType,
  RatingScaleType,
  SectionInfoType,
} from '@/interfaces';
import Link from 'next/link';

import aboutIcon from '@/public/images/icons/about-blue.svg';

export const heroSection: HomeSectionType = {
  title: 'Ihr Behandlungserfolg ist uns wichtig',
  text: (
    <>
      Wir freuen uns über Ihre{' '}
      <Link href={'/ihr-behandlungserfolg-ist-uns-wichtig#fdfmsect'}>
        Rückmeldung
      </Link>{' '}
      zu Ihrer psychotherapeutischen Behandlung oder Beratung in
      unserer Ambulanz, egal ob anonym oder unter Ihrem Namen.
    </>
  ),
  links: [],
  bgColor: 'bg-[#F8F9Fa]',
};

export const pageInfo: SectionInfoType = {
  type: 'info',
  icon: aboutIcon,
  iconAlt: 'about icon',
  text: 'Die Angabe Ihrer Persönlichen Angaben ist nicht notwendig. Sie können Ihre Rückmeldung komplett anonym abgeben.',
  color: 'text-[#1e9091]',
  bg: 'bg-[#eff8f8]',
  border: 'border-[#d0e9e9]',
};

export const formInputGroups: FormInputGroupType[] = [
  {
    title: 'Persönliche Angaben',
    badge: 'FREIWILLIG',
    fields: [
      {
        type: 'text',
        name: 'ihr-name',
        placeholder: 'Ihr Name',
        value: '',
        classNames: 'md:col-start-1 md:col-span-2',
      },
      {
        type: 'text',
        name: 'kontaktmöglichkeit',
        placeholder: 'Kontaktmöglichkeit',
        value: '',
        classNames: 'md:col-start-3 md:col-span-2',
      },
    ],
    classNames: 'grid gap-8 mb-4 md:grid-cols-4',
  },
  {
    title: 'Angaben zur Behandler:in',
    fields: [
      {
        type: 'text',
        name: 'name-unserer-behandler:in',
        placeholder: 'Name unserer Behandler:in',
        value: '',
        classNames: 'md:col-start-1 md:col-span-1',
      },
    ],
    classNames: '',
  },
  {
    title: 'Ihre Nachricht an uns*',
    fields: [
      {
        type: 'textarea',
        name: 'ihre-nachricht-an-uns',
        placeholder: 'Ihre Nachricht an uns',
        value: '',
        classNames: 'md:col-start-1 md:col-span-1',
        required: true,
      },
    ],
    classNames: '',
  },
];

export const questionnaireQuestions: QuestionnaireQuestionType[] = [
  {
    text: 'Ich fühle mich in der Beziehung zu meiner Behandler:in wohl und gut aufgehoben.',
    responseVal: null,
    reponseText: null,
  },
  {
    text: 'Ich werde mir im Rahmen der Sitzungen meiner Stärken und positiven Seiten bewusst.',
    responseVal: null,
    reponseText: null,
  },
  {
    text: 'Ich kann an den Sitzungen aktiv an meiner Problematik arbeiten und mich einbringen.',
    responseVal: null,
    reponseText: null,
  },
  {
    text: 'Ich werde von der Behandler:in positiv und aktiv bei der Bewältigung meiner Probleme unterstützt.',
    responseVal: null,
    reponseText: null,
  },
  {
    text: 'Ich habe durch die Behandler:in mehr Klarheit darüber gewonnen, was ich erreichen möchte.',
    responseVal: null,
    reponseText: null,
  },
  {
    text: 'Ich habe den Eindruck, dass sich der Umgang mit meiner Problematik gebessert hat.',
    responseVal: null,
    reponseText: null,
  },
];

export const questionnaireRatingScales: RatingScaleType[] = [
  {
    value: 1,
    text: 'trifft nicht zu',
  },
  {
    value: 2,
    text: 'trifft eher nicht zu',
  },
  {
    value: 3,
    text: 'neutral',
  },
  {
    value: 4,
    text: 'trifft eher zu',
  },
  {
    value: 5,
    text: 'trifft zu',
  },
];
