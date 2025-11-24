import { FormInputGroupType, HomeSectionType } from '@/interfaces';
import rocksImg from '@/public/images/photos/rocks.png';

export const heroSection: HomeSectionType = {
  title: 'Kontaktaufnahme für Überweiser:innen ',
  text: 'Als ärztliche und psychotherapeutische Kolleg:in können Sie das unten verfügbare Kontaktformular nutzen. Wir freuen uns auf Ihr Anliegen und die gemeinsame Kooperation.',
  links: [],
  image: rocksImg,
  bgColor: 'bg-[#F8F9Fa]',
};

export const formInputGroups: FormInputGroupType[] = [
  {
    title: 'Persönliche Angaben',
    fields: [
      {
        type: 'select',
        name: 'salutation',
        placeholder: 'Anrede*',
        value: '',
        classNames: 'md:col-start-1 md:col-span-1',
        required: true,
      },
      {
        type: 'text',
        name: 'title',
        placeholder: 'Titel',
        value: '',
        classNames: 'md:col-start-2 md:col-span-1',
      },
      {
        type: 'text',
        name: 'fname',
        placeholder: 'Vorname*',
        value: '',
        classNames: 'md:row-start-2 md:col-span-2',
        required: true,
      },
      {
        type: 'text',
        name: 'lname',
        placeholder: 'Nachname*',
        value: '',
        classNames: 'md:row-start-2 md:col-span-2',
        required: true,
      },
      {
        type: 'text',
        name: 'phone',
        placeholder: 'Telefon',
        value: '',
        classNames: 'md:row-start-3 md:col-span-2',
      },
      {
        type: 'email',
        name: 'email',
        placeholder: 'E-Mail Adresse*',
        value: '',
        classNames: 'md:row-start-3 md:col-span-2',
        required: true,
      },
    ],
    classNames: 'grid gap-8 mb-4 md:grid-cols-4',
  },
  {
    title: 'Nachricht',
    fields: [
      {
        type: 'text',
        name: 'message',
        placeholder: 'Betreff*',
        value: '',
        classNames: '',
        required: true,
      },
      {
        type: 'textarea',
        name: 'message',
        placeholder: 'Nachricht*',
        value: '',
        classNames: '',
        required: true,
      },
    ],
    classNames: 'grid gap-8 mb-4',
  },
];
