import { FormInputType } from '@/interfaces';

export const personalInfoInputs: FormInputType[] = [
  {
    type: 'select',
    name: 'salutation',
    placeholder: 'Anrede',
    value: '',
    classNames: 'md:col-start-1 md:col-span-1',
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
];

export const nachrichtInputs: FormInputType[] = [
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
];
