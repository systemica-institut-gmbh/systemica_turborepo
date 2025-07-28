import { FormInputGroupType, SectionCardType } from '@/interfaces';
import ContactForm from '../ContactForm';
import Heading from '../Heading';
import { SectionCard } from '../dataComponentMapper';
import { formInputGroups, sectionCardData } from './data';
import { submissionEmailMap } from '@/utils/lib';

interface CustomFormAndCardProps {
  heading?: string;
  text?: string;
  inputs?: FormInputGroupType[];
  hasUpload?: boolean;
  sendBtnText?: string;
  cardHeading?: string;
  card?: SectionCardType;
  submissionEmail?: string;
}

const CustomFormAndCard = ({
  heading = 'Ihre Bewerbung',
  text = 'Für Ihre Bewerbung senden Sie uns bitte Ihren tabellarischen Lebenslauf und Ihr Diplom- oder Masterzeugnis. Ein Motivationsschreiben ist optional.',
  inputs = formInputGroups,
  hasUpload = true,
  sendBtnText = 'Bewerbung absenden',
  cardHeading = 'Ihre Ansprechpartnerin',
  card = sectionCardData,
  submissionEmail = submissionEmailMap.default
}: CustomFormAndCardProps) => {
  return (
    <div className='bg-[#f8f9fa] pt-5 pb-10 md:pb-0'>
      <section className='w-full max-w-6xl mx-auto md:grid md:grid-cols-5 gap-x-10 lg:gap-x-16'>
        <div className='px-4 pt-4 mb-4 md:col-span-5 max-w-3xl'>
          <Heading
            text={heading}
            size='text-2xl'
            mdSize='md:text-4xl'
          />
          <p className='md:text-lg'>{text}</p>
        </div>
      </section>

      <section className='w-full max-w-6xl mx-auto md:grid md:grid-cols-6 gap-x-10 lg:gap-x-16'>
        <div className='md:col-span-4'>
          <ContactForm
            btnText={sendBtnText}
            inputs={inputs}
            upload={hasUpload}
            submissionEmail={submissionEmail}
          />
        </div>

        <div className='md:col-span-2 px-4 mb-8'>
          <Heading
            text={cardHeading}
            size='text-xl'
            mdSize='md:text-xl'
          />
          <SectionCard
            card={card}
            bottomImage={true}
            customClasses='bg-white'
          />
        </div>
      </section>
    </div>
  );
};

export default CustomFormAndCard;
